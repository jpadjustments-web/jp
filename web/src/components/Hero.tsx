import NeuralGlow from './neural-glow';

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center pt-32 pb-40 px-6 md:px-12 relative overflow-hidden bg-slate-100">
      {/* Background grid texture representing 'data' */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_0%,#fff_20%,transparent_100%)] opacity-60 z-0" />

      {/* Interactive WebGL Neural Glow */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-100 mix-blend-multiply contrast-200 saturate-150">
        <NeuralGlow />
      </div>

      <div className="z-10 w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-end">
        <div className="md:col-span-9 animate-fade-in-up">
          <h2 className="text-ocean-dark font-mono text-xs md:text-sm tracking-[0.2em] uppercase mb-6 flex items-center gap-4">
            <span className="w-12 h-[1px] bg-ocean"></span>
            Forensic Crash Data Retrieval
          </h2>
          <h1 className="text-5xl md:text-8xl lg:text-[10rem] font-black tracking-tighter leading-[0.85] uppercase text-slate-900 drop-shadow-sm">
            Forensic<br />
            <span className="text-slate-300">Retrieval.</span>
          </h1>
        </div>

        <div className="md:col-span-3 flex flex-col gap-8 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed border-l-2 border-ocean pl-6">
            Professional EDR 'Black Box' imaging and heavy equipment appraisal services for attorneys, insurers, and investigators throughout Georgia.
          </p>
          <a href="/contact" className="group relative inline-flex items-center justify-center px-8 py-5 font-mono font-bold text-white bg-ocean overflow-hidden transition-all hover:bg-transparent hover:text-ocean-dark border border-ocean shadow-md hover:shadow-none">
            <span className="relative z-10 uppercase tracking-widest text-xs">Request Data</span>
            <div className="absolute inset-0 h-full w-0 bg-ocean-light transition-all duration-300 ease-out group-hover:w-full"></div>
          </a>
        </div>
      </div>

    </section>
  );
}
