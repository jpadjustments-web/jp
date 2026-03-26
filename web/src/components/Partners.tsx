'use client';

import React from 'react';
import NeuralGlow from './neural-glow';

export default function Partners() {
  const partners = [
    {
      name: "Auto Claims Direct",
      description: "Leading technology and workflow solutions to optimize the auto claims routing process across the nation.",
      span: "md:col-span-2",
      delay: "0ms"
    },
    {
      name: "Mercury Insurance",
      description: "Top-tier provider of comprehensive insurance coverage known for reliable, data-driven claims resolution.",
      span: "md:col-span-1",
      delay: "100ms"
    },
    {
      name: "Crawford & Co",
      description: "The world's largest independent provider of claims management and outsourcing solutions to carriers.",
      span: "md:col-span-1",
      delay: "200ms"
    },
    {
      name: "Sedgwick Claims",
      description: "Global provider of technology-enabled risk, benefits and integrated business solutions for complex claims.",
      span: "md:col-span-1",
      delay: "300ms"
    },
    {
      name: "The Doan Group",
      description: "National network of highly skilled independent auto and heavy equipment appraisers.",
      span: "md:col-span-1",
      delay: "400ms"
    }
  ];

  return (
    <section id="partners" className="py-32 px-6 md:px-12 bg-slate-900 relative overflow-hidden border-t-[4px] border-ocean z-10 shadow-2xl">
      {/* Animated Accent Background for the Bento Grid */}
      <div className="absolute inset-0 z-0 opacity-30 pointer-events-none mix-blend-screen">
        <NeuralGlow />
      </div>
      
      {/* Moving gradient orb for extra accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-ocean/20 rounded-full blur-[120px] animate-pulse pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20 animate-fade-in-up">
          <h2 className="text-ocean font-mono text-xs md:text-sm tracking-[0.2em] uppercase mb-6 inline-flex items-center gap-4">
            <span className="w-8 md:w-16 h-[2px] bg-ocean"></span>
            Trusted By
            <span className="w-8 md:w-16 h-[2px] bg-ocean"></span>
          </h2>
          <h3 className="text-5xl md:text-7xl font-bold uppercase text-white leading-[0.9] tracking-tight drop-shadow-lg">
            Our Referrals & <br className="hidden md:block" />
            <span className="text-slate-400">Collaborators.</span>
          </h3>
        </div>
        
        {/* The Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:auto-rows-[300px]">
          {partners.map((partner, i) => (
            <div 
              key={i} 
              className={`group relative border border-slate-700 bg-slate-800/60 backdrop-blur-xl p-8 md:p-12 overflow-hidden shadow-xl hover:shadow-[0_0_40px_rgba(2,132,199,0.25)] hover:border-ocean transition-all duration-700 rounded-sm flex flex-col justify-end animate-fade-in-up ${partner.span}`}
              style={{ animationDelay: partner.delay, animationFillMode: 'both' }}
            >
              {/* Animated hover background accent */}
              <div className="absolute inset-0 bg-gradient-to-br from-ocean/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-0"></div>
              
              {/* Graphic element */}
              <div className="absolute top-8 right-8 w-12 h-12 border-t-2 border-r-2 border-slate-500 group-hover:border-ocean group-hover:-translate-x-2 group-hover:translate-y-2 transition-all duration-700 z-0"></div>
              
              <div className="relative z-10 transform group-hover:-translate-y-2 transition-transform duration-700">
                <span className="font-mono text-xs md:text-sm uppercase text-ocean tracking-widest font-bold block mb-4 drop-shadow-sm">
                  0{i + 1} //
                </span>
                <h4 className="text-3xl md:text-4xl font-bold uppercase text-white mb-4 drop-shadow-md">
                  {partner.name}
                </h4>
                <p className="text-slate-300 text-lg font-semibold leading-relaxed max-w-lg">
                  {partner.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
