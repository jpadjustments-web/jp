'use server'

import { createClient } from 'redis';
import { revalidatePath } from 'next/cache';

export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

// Strip accidental quotes from Vercel environment variables
const redisUrl = process.env.REDIS_URL?.replace(/^"|"$/g, '');

// Vercel serverless functions handle top-level clients well
const client = createClient({
  url: redisUrl,
  socket: {
    connectTimeout: 3000, 
    reconnectStrategy: (retries) => {
      // If we can't connect after 3 tries, give up so the page can actually render the fallback instead of hanging forever
      if (retries > 3) return new Error('Redis connection timeout'); 
      return Math.min(retries * 100, 1000); 
    }
  }
});

let lastErrorTime = 0;
client.on('error', (err: any) => {
  // Suppress terminal spam for expected DNS/offline scenarios
  if (err?.code === 'ENOTFOUND' || err?.code === 'ECONNREFUSED' || err?.message?.includes('ENOTFOUND')) {
    const now = Date.now();
    if (now - lastErrorTime > 10000) { // Only log once every 10 seconds
      console.warn('⚠️ Redis is currently unreachable (Wi-Fi drop or VPN blocker). Site is running in safe fallback mode.');
      lastErrorTime = now;
    }
  } else {
    console.error('Redis Client Error', err);
  }
});

async function getRedisClient() {
  if (!client.isOpen) {
    await client.connect();
  }
  return client;
}

export async function getLinks(): Promise<LinkItem[]> {
  try {
    if (!process.env.REDIS_URL) {
      console.warn("REDIS_URL is not configured.");
      return [];
    }
    const redis = await getRedisClient();
    const data = await redis.get('hyperlinks');
    if (!data) return [];
    
    return JSON.parse(data) as LinkItem[];
  } catch (e) {
    console.error("Error fetching links from Redis:", e);
    return [];
  }
}

export async function addLink(formData: FormData) {
  const title = formData.get('title') as string;
  const url = formData.get('url') as string;
  
  if (!title || !url) throw new Error('Missing fields');
  
  const links = await getLinks();
  const newLink: LinkItem = {
    id: crypto.randomUUID(),
    title,
    url
  };
  
  links.push(newLink);
  
  if (process.env.REDIS_URL) {
    const redis = await getRedisClient();
    await redis.set('hyperlinks', JSON.stringify(links));
  } else {
    console.warn("Redis missing, simulating set:", newLink);
  }
  
  revalidatePath('/admin/links');
  revalidatePath('/'); // Revalidate home page and other routes that might show the links
}

export async function deleteLink(id: string) {
  const links = await getLinks();
  const updated = links.filter(l => l.id !== id);
  
  if (process.env.REDIS_URL) {
    const redis = await getRedisClient();
    await redis.set('hyperlinks', JSON.stringify(updated));
  } else {
    console.warn("Redis missing, simulating delete:", id);
  }
  
  revalidatePath('/admin/links');
  revalidatePath('/');
}
