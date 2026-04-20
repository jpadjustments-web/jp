'use client';

import { useState } from 'react';

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('loading');
    
    // Make sure we have the Access Key
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!accessKey) {
      console.error("Missing NEXT_PUBLIC_WEB3FORMS_KEY");
      setStatus('error');
      return;
    }

    const formData = new FormData(e.currentTarget);
    const object = Object.fromEntries(formData.entries());
    
    // Configure Web3Forms API payload details
    object.access_key = accessKey;
    object.subject = "New Inquiry from JP Adjustments Website";
    object.from_name = "JP Adjustments Portal";
    
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(object)
      });
      
      const result = await response.json();
      
      if (result.success) {
        setStatus('success');
      } else {
        console.error("Web3Forms Error:", result.message);
        setStatus('error');
      }
    } catch (error) {
      console.error("Network Error:", error);
      setStatus('error');
    }
  }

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
        
        <div className="bg-white border border-slate-200 p-10 md:p-16 relative group shadow-xl hover:shadow-2xl transition-shadow duration-500 min-h-[500px] flex flex-col justify-center">
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-ocean opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-ocean opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
          
          {status === 'success' ? (
             <div className="flex flex-col items-center justify-center text-center gap-6 animate-in fade-in duration-700">
               <div className="w-24 h-24 bg-green-50 text-ocean rounded-full flex items-center justify-center mb-4">
                 <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
               </div>
               <h3 className="text-3xl font-bold text-slate-900">Request Sent</h3>
               <p className="text-slate-500 font-medium text-lg leading-relaxed max-w-sm">We have received your details and will be in touch shortly.</p>
               <button onClick={() => setStatus('idle')} className="text-ocean font-bold text-sm uppercase tracking-widest mt-8 hover:text-ocean-dark transition-colors inline-block pb-1 border-b-2 border-ocean">Send Another Response</button>
             </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6 relative z-10">
              {/* Spam protection field required by Web3Forms */}
              <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />
              
              <div className="flex flex-col gap-3">
                <label htmlFor="service" className="font-mono text-[10px] uppercase tracking-widest text-slate-700 font-bold">Service Needed</label>
                <select id="service" name="Service Requested" required className="bg-slate-100 border border-slate-300 text-slate-900 p-4 focus:outline-none focus:border-ocean focus:ring-1 focus:ring-ocean transition-all font-mono text-sm appearance-none rounded-none cursor-pointer font-semibold">
                  <option>Crash Data Retrieval</option>
                  <option>Heavy Equipment Appraisal</option>
                  <option>Diminished Value</option>
                  <option>Other / General Inquiry</option>
                </select>
              </div>
              
              <div className="flex flex-col gap-3">
                <label htmlFor="location" className="font-mono text-[10px] uppercase tracking-widest text-slate-700 font-bold">Vehicle Location (City, GA)</label>
                <input type="text" id="location" name="Vehicle Location" required className="bg-slate-100 border border-slate-300 text-slate-900 p-4 focus:outline-none focus:border-ocean focus:ring-1 focus:ring-ocean transition-all font-mono text-sm rounded-none placeholder-slate-500 font-semibold" placeholder="e.g. Atlanta, GA" />
              </div>

              <div className="flex flex-col gap-3">
                <label htmlFor="email" className="font-mono text-[10px] uppercase tracking-widest text-slate-700 font-bold">Your Email</label>
                {/* Email is required so we can reply, Web3Forms expects 'email' exactly */}
                <input type="email" id="email" name="email" required className="bg-slate-100 border border-slate-300 text-slate-900 p-4 focus:outline-none focus:border-ocean focus:ring-1 focus:ring-ocean transition-all font-mono text-sm rounded-none placeholder-slate-500 font-semibold" placeholder="johndoe@company.com" />
              </div>

              <div className="flex flex-col gap-3">
                <label htmlFor="details" className="font-mono text-[10px] uppercase tracking-widest text-slate-700 font-bold">Details</label>
                <textarea id="details" name="Case Details" required rows={4} className="bg-slate-100 border border-slate-300 text-slate-900 p-4 focus:outline-none focus:border-ocean focus:ring-1 focus:ring-ocean transition-all font-mono text-sm resize-none rounded-none placeholder-slate-500 font-semibold" placeholder="Please provide case specifics..."></textarea>
              </div>

              <button 
                type="submit" 
                disabled={status === 'loading'}
                className="mt-4 px-8 py-5 bg-ocean text-white font-bold font-mono text-xs tracking-widest uppercase hover:bg-ocean-dark transition-colors w-full shadow-sm hover:shadow-md disabled:bg-slate-400 disabled:cursor-not-allowed flex items-center justify-center gap-3"
              >
                {status === 'loading' ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </>
                ) : 'Submit Request'}
              </button>
              
              {status === 'error' && (
                <p className="text-red-600 text-xs text-center mt-2 font-bold uppercase tracking-widest">
                  Transmission Failed. Check API Key or Email Directly.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
