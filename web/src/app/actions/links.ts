'use server'

import { createClient } from 'redis';
import { revalidatePath } from 'next/cache';

export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

// Vercel serverless functions handle top-level clients well
const client = createClient({
  url: process.env.REDIS_URL
});

client.on('error', (err) => console.error('Redis Client Error', err));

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
