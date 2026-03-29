'use client';

import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

export default function PreviewImage({ 
  initialSrc, 
  alt, 
  domain 
}: { 
  initialSrc: string | null; 
  alt: string; 
  domain: string;
}) {
  const clearbitUrl = `https://logo.clearbit.com/${domain}`;
  // Use a nice slate-50 background with ocean-blue text for the initial avatar
  const avatarUrl = `https://ui-avatars.com/api/?name=${domain}&background=f8fafc&color=0284c7&size=512&font-size=0.33&bold=true`;

  // Start with OG Image, or try Clearbit if no OG Image exists
  const [src, setSrc] = useState<string>(initialSrc || clearbitUrl);
  const [hasError, setHasError] = useState(false);

  const handleError = () => {
    // 1. If OG image failed, try Clearbit
    if (src === initialSrc && initialSrc !== null) {
      setSrc(clearbitUrl);
    } 
    // 2. If Clearbit failed (404 for small local companies), fallback to generated letter avatar
    else if (src === clearbitUrl) {
      setSrc(avatarUrl);
    }
    // 3. Absolute last resort (if even the avatar API is down)
    else {
      setHasError(true);
    }
  };

  if (hasError) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-slate-50 relative z-10 transition-colors duration-300 group-hover:bg-slate-100/50">
        <ImageIcon size={48} className="text-slate-300 transform group-hover:scale-110 transition-transform duration-500" />
      </div>
    );
  }

  // Add white padding only if we are displaying a Clearbit logo to make it fit beautifully
  const isLogo = src === clearbitUrl;
  const imgClasses = isLogo 
    ? 'w-full h-full object-contain p-8 bg-white transform group-hover:scale-105 transition-transform duration-700 relative z-10'
    : 'w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700 relative z-10';

  return (
    <img 
      src={src} 
      alt={alt}
      className={imgClasses}
      loading="lazy"
      onError={handleError}
    />
  );
}
