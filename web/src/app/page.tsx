import Hero from "@/components/Hero";
import Partners from "@/components/Partners";
import Link from "next/link";
import NeuralGlow from "@/components/neural-glow";
import DataCore from "@/components/DataCore";
import HyperlinksWidget from "@/components/HyperlinksWidget";

export default function Home() {
  return (
    <>
      <Hero />
      
      {/* High-Impact Intro Summary */}
      <section className="py-32 px-6 md:px-12 bg-white relative overflow-hidden border-b border-slate-200 shadow-md z-10">
        <div className="absolute inset-0 z-0 opacity-15 mix-blend-multiply pointer-events-none">
          <NeuralGlow />
        </div>
        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tight text-slate-900 mb-8">
              Forensic <span className="text-ocean">Certainty.</span>
            </h2>
            <p className="text-xl md:text-2xl text-slate-900 leading-relaxed font-semibold">
              We provide neutral, court-ready data collection and expert reviews for insurance carriers, independent adjusters, and attorneys across Georgia.
            </p>
            {/* Custom Interactive Object filling the void */}
            <DataCore />
          </div>
          <div className="flex flex-col gap-6">
            <Link href="/services" className="p-10 border border-slate-300 hover:border-ocean shadow-lg hover:shadow-2xl transition-all group bg-slate-50 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-ocean transform rotate-45 translate-x-12 -translate-y-12 group-hover:scale-150 transition-transform duration-500 opacity-20"></div>
              <h3 className="text-3xl font-bold text-slate-900 mb-3">Our Services</h3>
              <p className="text-slate-900 mb-8 text-xl font-medium">Crash Data Retrieval, Heavy Equipment Appraisal, Diminished Value.</p>
              <span className="font-mono text-sm shadow-sm px-4 py-2 bg-white border border-slate-300 uppercase tracking-widest text-slate-900 font-bold inline-block">Explore Expertise &rarr;</span>
            </Link>
            <Link href="/about" className="p-10 border border-slate-300 hover:border-slate-500 shadow-md hover:shadow-xl transition-all group bg-slate-100 relative overflow-hidden">
              <h3 className="text-2xl font-bold text-slate-900 mb-3">About Paul Matheny</h3>
              <p className="text-slate-900 mb-8 text-xl font-medium">Over 25 years of industry experience providing neutral, objective reporting.</p>
              <span className="font-mono text-sm uppercase tracking-widest text-slate-900 font-bold">Read Biography &rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      <div id="partners">
        <Partners />
      </div>

      <section className="py-24 px-6 md:px-12 bg-slate-50">
        <div className="max-w-3xl mx-auto">
          <HyperlinksWidget />
        </div>
      </section>
    </>
  );
}
