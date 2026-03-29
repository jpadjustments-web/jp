import { getLinks } from '@/app/actions/links';
import { ExternalLink, Globe } from 'lucide-react';

export default async function HyperlinksWidget() {
  const links = await getLinks();
  
  if (links.length === 0) return null;

  return (
    <div className="w-full">
      <div className="flex flex-col mb-10 text-center md:text-left">
        <h3 className="text-3xl font-bold uppercase tracking-tight text-slate-900 mb-2">
          Helpful <span className="text-ocean">Resources.</span>
        </h3>
        <p className="text-slate-500 font-medium text-lg">Verified tools and portals for our partners.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {links.map((link) => {
          let domain = '';
          try {
             domain = new URL(link.url).hostname.replace('www.', '');
          } catch(e) {
             domain = link.url;
          }
          
          // Request high-res image exactly sized for modern cards (800w x 450h)
          const previewUrl = `https://s.wordpress.com/mshots/v1/${encodeURIComponent(link.url)}?w=800`;

          return (
            <a 
              key={link.id}
              href={link.url} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="group flex flex-col bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-slate-300 transition-all duration-300 rounded-3xl overflow-hidden"
            >
               {/* 16:9 Image Container for perfect mobile & desktop scaling */}
               <div className="w-full aspect-[16/9] bg-slate-100 relative overflow-hidden flex items-center justify-center border-b border-slate-100/50">
                  <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/5 transition-colors z-20 pointer-events-none"></div>
                  
                  <img 
                    src={previewUrl} 
                    alt={`Preview of ${link.title}`}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out relative z-10"
                    loading="lazy"
                  />
               </div>
               
               {/* Card Body with generous padding */}
               <div className="p-6 md:p-8 flex flex-col flex-1 bg-white z-20">
                 <h4 className="font-bold text-xl text-slate-900 mb-4 group-hover:text-ocean transition-colors line-clamp-2 leading-snug">
                   {link.title}
                 </h4>
                 
                 <div className="flex items-center justify-between mt-auto pt-2 border-t border-transparent">
                   {/* min-w-0 prevents text truncation from overflowing flex containers on mobile */}
                   <div className="flex items-center gap-2.5 min-w-0 pr-4">
                     <div className="w-6 h-6 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center flex-shrink-0">
                       <Globe className="text-slate-400 group-hover:text-ocean transition-colors" size={12} />
                     </div>
                     <span className="text-sm font-semibold text-slate-500 group-hover:text-slate-700 transition-colors truncate tracking-wide uppercase">
                       {domain}
                     </span>
                   </div>
                   
                   {/* Hover button icon */}
                   <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center flex-shrink-0 group-hover:bg-ocean group-hover:shadow-md transition-all duration-300">
                     <ExternalLink size={14} className="text-slate-400 group-hover:text-white transition-colors" />
                   </div>
                 </div>
               </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}
