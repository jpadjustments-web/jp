import Services from "@/components/Services";
import NeuralGlow from "@/components/neural-glow";

export default function ServicesPage() {
  return (
    <div className="pt-24 bg-slate-100 min-h-screen">
      <div className="bg-slate-900 text-white py-24 px-6 md:px-12 relative overflow-hidden shadow-2xl border-b-[4px] border-ocean">
        <div className="absolute inset-0 z-0 opacity-40 mix-blend-screen pointer-events-none">
          <NeuralGlow />
        </div>
        <div className="max-w-7xl mx-auto relative z-10 animate-fade-in-up">
          <h1 className="text-6xl md:text-8xl font-bold uppercase tracking-tight mb-6">Our Services</h1>
          <p className="text-slate-300 text-2xl md:text-3xl max-w-3xl font-light leading-relaxed">
            Comprehensive data retrieval, heavy equipment appraisal, and inherent diminished value review.
          </p>
        </div>
      </div>
      <Services />
    </div>
  );
}
