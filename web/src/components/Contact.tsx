export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 md:px-12 bg-slate-200 border-t border-slate-300">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-ocean-dark font-mono text-sm tracking-[0.2em] uppercase mb-4 flex items-center gap-4">
            <span className="w-12 h-[2px] bg-ocean"></span>
            Direct Line
          </h2>
          <h3 className="text-5xl md:text-7xl font-bold uppercase text-slate-900 leading-[0.9] tracking-tight mb-10 drop-shadow-sm">
            Request Data <br />
            <span className="text-slate-400">Retrieval.</span>
          </h3>
          <p className="text-slate-900 text-lg md:text-xl font-bold leading-relaxed mb-16 border-l-[3px] border-slate-300 pl-8">
            Ready to recover data or schedule an appraisal? Reach out directly. We typically respond within the same business day.
          </p>

          <div className="flex flex-col gap-10 font-mono text-base">
            <div className="flex flex-col gap-3">
              <span className="text-slate-500 uppercase tracking-widest text-xs font-bold">Phone // Text OK</span>
              <a href="tel:4045503771" className="text-slate-900 hover:text-ocean-dark transition-colors text-3xl md:text-4xl font-black">(404) 550-3771</a>
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-slate-500 uppercase tracking-widest text-xs font-bold">Email</span>
              <a href="mailto:jpmobiletek@gmail.com" className="text-slate-900 hover:text-ocean-dark transition-colors text-xl font-bold">jpmobiletek@gmail.com</a>
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-slate-600 uppercase tracking-widest text-xs font-bold">Mailing Address</span>
              <span className="text-slate-900 text-lg font-bold">P.O. Box 288<br />Locust Grove, GA 30248</span>
            </div>
          </div>
        </div>
        
        <div className="bg-white border border-slate-200 p-10 md:p-16 relative group shadow-xl hover:shadow-2xl transition-shadow duration-500">
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-ocean opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-ocean opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          <form className="flex flex-col gap-6 relative z-10" action="#" method="POST">
            <div className="flex flex-col gap-3">
              <label htmlFor="service" className="font-mono text-[10px] uppercase tracking-widest text-slate-700 font-bold">Service Needed</label>
              <select id="service" className="bg-slate-100 border border-slate-300 text-slate-900 p-4 focus:outline-none focus:border-ocean focus:ring-1 focus:ring-ocean transition-all font-mono text-sm appearance-none rounded-none cursor-pointer font-semibold">
                <option>Crash Data Retrieval</option>
                <option>Heavy Equipment Appraisal</option>
                <option>Diminished Value</option>
                <option>Other / General Inquiry</option>
              </select>
            </div>
            
            <div className="flex flex-col gap-3">
              <label htmlFor="location" className="font-mono text-[10px] uppercase tracking-widest text-slate-700 font-bold">Vehicle Location (City, GA)</label>
              <input type="text" id="location" className="bg-slate-100 border border-slate-300 text-slate-900 p-4 focus:outline-none focus:border-ocean focus:ring-1 focus:ring-ocean transition-all font-mono text-sm rounded-none placeholder-slate-500 font-semibold" placeholder="e.g. Atlanta, GA" />
            </div>

            <div className="flex flex-col gap-3">
              <label htmlFor="email" className="font-mono text-[10px] uppercase tracking-widest text-slate-700 font-bold">Your Email</label>
              <input type="email" id="email" className="bg-slate-100 border border-slate-300 text-slate-900 p-4 focus:outline-none focus:border-ocean focus:ring-1 focus:ring-ocean transition-all font-mono text-sm rounded-none placeholder-slate-500 font-semibold" placeholder="johndoe@company.com" />
            </div>

            <div className="flex flex-col gap-3">
              <label htmlFor="details" className="font-mono text-[10px] uppercase tracking-widest text-slate-700 font-bold">Details</label>
              <textarea id="details" rows={4} className="bg-slate-100 border border-slate-300 text-slate-900 p-4 focus:outline-none focus:border-ocean focus:ring-1 focus:ring-ocean transition-all font-mono text-sm resize-none rounded-none placeholder-slate-500 font-semibold" placeholder="Please provide case specifics..."></textarea>
            </div>

            <button type="submit" className="mt-4 px-8 py-5 bg-ocean text-white font-bold font-mono text-xs tracking-widest uppercase hover:bg-ocean-dark transition-colors w-full shadow-sm hover:shadow-md">
              Submit Request
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
