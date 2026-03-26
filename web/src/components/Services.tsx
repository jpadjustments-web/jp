const services = [
  {
    id: "01",
    title: "Crash Data Retrieval",
    imageUrl: "/images/forensic_cdr_toolkit.png",
    description: "Professional download and review of Event Data Recorders (EDR/Black Box) for passenger vehicles.",
    details: [
      "Vehicle Speed (5 secs pre-crash)",
      "Brake Status & Throttle %",
      "Steering Input & Yaw Rate",
      "Delta-V (Force of Impact)",
      "Court-Ready PDF Reports"
    ]
  },
    {
      id: "02",
      title: "Heavy Equipment Appraisal",
      imageUrl: "/images/heavy_equipment_appraisal.png",
      description: "Specialized damage assessment and valuation for commercial, industrial, and agricultural machinery.",
    details: [
      "Commercial Trucking & Fleets",
      "Construction Yellow Iron (Excavators, Cranes)",
      "Agricultural Tractors & Implements",
      "Complex Hydraulic Systems"
    ]
  },
    {
      id: "03",
      title: "Diminished Value",
      imageUrl: "/images/diminished_value.png",
      description: "Expert review to determine inherent loss in market value and handle total loss disputes. Paul is also a recognized umpire in all aspects of appraisal clause services.",
    details: [
      "Inherent Diminished Value",
      "Total Loss Value Disputes",
      "Estimate Disputes",
      "Recognized Appraisal Clause Umpire"
    ]
  }
];

export default function Services() {
  return (
    <section id="services" className="py-32 px-6 md:px-12 bg-slate-100 relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24 md:w-2/3">
          <h2 className="text-ocean-dark font-mono text-xs tracking-widest uppercase mb-4 flex items-center gap-4">
            <span className="w-8 h-[1px] bg-ocean"></span>
            Core Offerings
          </h2>
          <h3 className="text-5xl md:text-7xl font-bold uppercase text-slate-900 leading-[0.9] tracking-tight drop-shadow-sm">
            Independent <br/>
            <span className="text-slate-300">Review.</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((svc) => (
            <div key={svc.id} className="group border border-slate-200 relative overflow-hidden bg-white shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-transform duration-500 flex flex-col h-full rounded-sm">
              {/* Card Hero Image */}
              {svc.imageUrl && (
                <div className="w-full h-64 md:h-72 relative overflow-hidden flex-shrink-0 border-b-4 border-ocean">
                  <div className="absolute inset-0 bg-ocean-dark/20 group-hover:bg-transparent transition-colors duration-700 z-10 pointer-events-none"></div>
                  <img src={svc.imageUrl} alt={svc.title} className="absolute inset-0 w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-[1.5s] grayscale-[0.2] group-hover:grayscale-0" />
                </div>
              )}
              
              {/* Card Content Wrapper */}
              <div className="p-8 lg:p-10 flex-1 flex flex-col relative z-20">
                <span className="font-mono text-ocean text-xs tracking-[0.2em] font-bold block mb-4 uppercase">
                  Service // {svc.id}
                </span>
                <h4 className="text-2xl md:text-3xl font-bold uppercase text-slate-900 mb-6 leading-snug">
                  {svc.title}
                </h4>
                <p className="text-slate-800 text-lg leading-relaxed mb-10 font-semibold">
                  {svc.description}
                </p>
                
                {/* Pushed to bottom align */}
                <ul className="space-y-4 mt-auto">
                  {svc.details.map((detail, idx) => (
                    <li key={idx} className="font-mono text-sm tracking-wide text-slate-900 font-bold flex items-start gap-4">
                      <span className="text-ocean text-base leading-none font-bold">›</span>
                      <span className="font-bold flex-1">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
        
        {/* Banner */}
        <div className="mt-16 border border-slate-300 bg-slate-200 p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden group shadow-lg hover:shadow-xl transition-shadow">
          <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-ocean to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
          <div className="relative z-10 flex-1">
            <h4 className="text-2xl md:text-3xl font-bold uppercase text-slate-900 mb-3">Need a specialized quote?</h4>
            <p className="text-slate-900 text-lg font-semibold max-w-xl">We handle complex claims involving multiple units or specialized hydraulic systems.</p>
          </div>
          <a href="/contact" className="relative z-10 px-8 py-5 border border-slate-300 hover:border-ocean bg-white text-slate-900 font-bold font-mono text-xs tracking-widest uppercase hover:bg-ocean hover:text-white transition-all whitespace-nowrap shadow-sm hover:shadow-md">
            Contact Specialist
          </a>
        </div>
      </div>
    </section>
  );
}
