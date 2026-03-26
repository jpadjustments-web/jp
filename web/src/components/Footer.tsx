export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-4 text-slate-400 font-mono text-[10px] uppercase tracking-widest">
          <div className="w-8 h-8 bg-ocean flex items-center justify-center text-white font-bold shadow-sm">
            JP
          </div>
          <span>&copy; {new Date().getFullYear()} JP Adjustment LLC. All rights reserved.</span>
        </div>
        
        <div className="flex flex-wrap gap-8 font-mono text-[10px] uppercase tracking-widest text-slate-500">
          <a href="#services" className="hover:text-ocean-light transition-colors">Services</a>
          <a href="#about" className="hover:text-ocean-light transition-colors">About</a>
          <a href="#partners" className="hover:text-ocean-light transition-colors">Partners</a>
          <a href="/contact" className="hover:text-ocean-light transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
}
