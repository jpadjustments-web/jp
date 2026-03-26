'use client';

import React, { useEffect, useState } from 'react';

export default function DataCore() {
  const [dataCode, setDataCode] = useState("A7:B9:00:FF");

  useEffect(() => {
    const interval = setInterval(() => {
      const hex = () => Math.floor(Math.random() * 256).toString(16).toUpperCase().padStart(2, '0');
      setDataCode(`${hex()}:${hex()}:${hex()}:${hex()}`);
    }, 150);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full max-w-sm mt-12 md:mt-16 mb-8 mx-auto md:mx-0 group" style={{ perspective: '1000px' }}>
      <div className="absolute inset-0 bg-ocean/20 blur-3xl rounded-full transform group-hover:scale-110 transition-transform duration-700"></div>
      
      {/* 3D Isometric container */}
      <div className="relative w-full aspect-video bg-slate-900 rounded-xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-slate-700 transition-transform duration-700" style={{ transform: 'rotateX(15deg) rotateY(-15deg)' }}>
        
        {/* Device Header */}
        <div className="h-8 bg-slate-800 border-b border-slate-700 flex items-center px-4 justify-between">
          <div className="flex gap-2">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
            <div className="w-2 h-2 rounded-full bg-slate-600"></div>
            <div className="w-2 h-2 rounded-full bg-slate-600"></div>
          </div>
          <div className="text-[10px] font-mono text-slate-400 tracking-widest">EDR // LINK_ACTIVE</div>
        </div>

        {/* Device Screen */}
        <div className="p-6 relative h-full">
          {/* Grid lines */}
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(#0284c7 1px, transparent 1px), linear-gradient(90deg, #0284c7 1px, transparent 1px)', backgroundSize: '20px 20px'}}></div>
          
          <div className="relative font-mono z-10">
            <div className="text-ocean text-sm mb-2 opacity-80 font-bold">ESTABLISHING V-COMM...</div>
            <div className="text-white text-2xl font-bold tracking-widest drop-shadow-[0_0_8px_rgba(2,132,199,0.8)]">
              {dataCode}
            </div>
            
            {/* Animated Progress Bars */}
            <div className="mt-6 space-y-4">
              <div className="h-[2px] w-full bg-slate-800 overflow-hidden relative">
                <div className="absolute top-0 left-0 h-full bg-ocean w-0" style={{ animation: 'load 2s ease-out infinite' }}></div>
              </div>
              <div className="h-[2px] w-3/4 bg-slate-800 overflow-hidden relative">
                <div className="absolute top-0 left-0 h-full bg-ocean w-0" style={{ animation: 'load 3.5s ease-out infinite' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes load {
          0% { width: 0%; transform: translateX(-100%); }
          50% { width: 100%; transform: translateX(0); }
          100% { width: 100%; transform: translateX(100%); }
        }
      `}} />
    </div>
  );
}
