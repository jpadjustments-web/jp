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
        <p className="text-slate-500 font-medium">Verified tools and portals for our partners.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {links.map((link) => {
          let domain = '';
          try {
             domain = new URL(link.url).hostname.replace('www.', '');
          } catch(e) {
             domain = link.url;
          }
          
          // Generate a live screenshot of the website using WordPress mshots
          // Notice we request a high-res image (800) so it looks crisp globally
          const previewUrl = `https://s.wordpress.com/mshots/v1/${encodeURIComponent(link.url)}?w=800`;

          return (
            <a 
              key={link.id}
              href={link.url} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="group flex flex-col bg-white border border-slate-200 shadow-sm hover:shadow-2xl hover:border-ocean transition-all duration-300 rounded-2xl overflow-hidden transform hover:-translate-y-1"
            >
               {/* WordPress mshots Website Preview Image */}
               <div className="w-full h-48 bg-slate-100 relative overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 bg-slate-900/5 group-hover:bg-transparent transition-colors z-20 pointer-events-none"></div>
                  
                  {/* Standard img element - The Browser and Global CDN cache this automatically! */}
                  <img 
                    src={previewUrl} 
                    alt={`Preview of ${link.title}`}
                    className="w-full h-full object-cover object-top transform group-hover:scale-105 transition-transform duration-700 relative z-10"
                    loading="lazy"
                  />
               </div>
               
               <div className="p-6 flex flex-col flex-1 bg-white z-20 border-t border-slate-100">
                 <h4 className="font-bold text-xl text-slate-900 mb-2 group-hover:text-ocean transition-colors line-clamp-2">
                   {link.title}
                 </h4>
                 
                 <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                   <div className="flex items-center gap-2">
                     <Globe className="text-slate-400 group-hover:text-ocean transition-colors" size={14} />
                     <span className="text-sm font-bold text-slate-500 group-hover:text-ocean transition-colors truncate max-w-[150px] md:max-w-[200px] uppercase tracking-wider">{domain}</span>
                   </div>
                   <ExternalLink size={18} className="text-slate-300 group-hover:text-ocean transition-colors flex-shrink-0" />
                 </div>
               </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}
