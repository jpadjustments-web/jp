export default function About() {
  return (
    <section id="about" className="py-32 px-6 md:px-12 bg-slate-200 border-t border-slate-300">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-4">
          <div className="sticky top-32">
            <h2 className="text-ocean-dark font-mono text-xs tracking-[0.2em] uppercase mb-4 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-ocean"></span>
              Expertise & Experience
            </h2>
            <h3 className="text-4xl md:text-6xl font-bold uppercase text-slate-900 leading-none tracking-tight drop-shadow-sm">
              About Paul Matheny
            </h3>
            <div className="mt-8 border-l-[3px] border-slate-300 pl-8 space-y-4 text-slate-900 text-lg md:text-xl font-bold">
              <p>
                Providing neutral, objective data collection and review with over 25 years of industry experience.
              </p>
            </div>
          </div>
        </div>
        
        <div className="lg:col-span-8 flex flex-col gap-12">
          <div className="bg-white p-10 md:p-16 border border-slate-300 relative overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow">
            <div className="absolute top-0 left-0 w-1 h-full bg-ocean transform origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-500"></div>
            <p className="text-slate-900 leading-relaxed text-xl mb-6 font-bold">
              Paul Matheny is the founder of JP Adjustment LLC, specializing in the forensic retrieval of EDR (black box) data and heavy equipment appraisals. Serving the entire state of Georgia, Paul provides neutral, objective data collection and review for insurance carriers, independent adjusters, attorneys, and private investigators.
            </p>
            <p className="text-slate-900 leading-relaxed text-lg font-semibold">
              His reports are comprehensive, easy to understand, and court-ready.
            </p>
          </div>

          <div>
            <h4 className="font-mono text-slate-900 text-sm md:text-base uppercase tracking-wider mb-8 flex items-center gap-4 font-bold">
              <span className="w-6 h-6 bg-slate-200 flex-shrink-0"></span>
              Certifications & Credentials
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                "Bosch CDR System Operator",
                "Bosch CDR Analyzing Technician",
                "Bosch CDR System Technician",
                "Certified Crash Data Professional",
                "Heavy Equipment Damage Appraiser",
                "E&O and General Liability Insured"
              ].map((cert, i) => (
                <div key={i} className="relative group bg-white border border-slate-200 p-6 sm:p-8 flex flex-col gap-4 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 overflow-hidden">
                  {/* Decorative background pattern representing guilloche / certificate lines */}
                  <div className="absolute inset-0 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity duration-500 pointer-events-none" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #0284c7 0px, #0284c7 1px, transparent 1px, transparent 15px)' }}></div>
                  
                  {/* Watermark Number */}
                  <div className="absolute -right-6 -bottom-8 text-[120px] leading-none font-serif font-black text-slate-100 group-hover:text-slate-200 transition-colors duration-500 select-none z-0">
                    0{i + 1}
                  </div>

                  <div className="relative z-10 flex items-start gap-5">
                    <div className="flex-shrink-0 mt-1">
                      {/* Premium Certificate Seal Icon */}
                      <svg className="w-10 h-10 text-ocean drop-shadow-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path>
                      </svg>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase font-mono tracking-[0.25em] text-slate-500 mb-2 font-bold">Official Credential</div>
                      <h5 className="font-bold text-slate-900 text-lg leading-snug drop-shadow-sm pr-4">
                        {cert}
                      </h5>
                    </div>
                  </div>
                  {/* Decorative golden/ocean bar */}
                  <div className="w-12 h-1 bg-ocean mt-2 relative z-10 group-hover:w-full transition-all duration-700"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
