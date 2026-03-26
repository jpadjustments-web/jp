import Link from 'next/link';

export default function Navigation() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="flex items-center justify-between px-6 py-4 md:px-12 max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-3">
          {/* Sharp logo representation */}
          <div className="w-8 h-8 bg-ocean flex items-center justify-center text-white font-bold font-mono text-sm shadow-sm">
            JP
          </div>
          <span className="text-slate-900 font-mono uppercase tracking-widest text-sm font-bold">Adjustments</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8 font-mono text-xs uppercase tracking-wider text-slate-600">
          <Link href="/services" className="hover:text-ocean-dark transition-colors">Services</Link>
          <Link href="/about" className="hover:text-ocean-dark transition-colors">About</Link>
          <Link href="/contact" className="px-5 py-2 border border-slate-300 hover:border-ocean hover:text-ocean-dark bg-slate-50 transition-colors shadow-sm">
            Contact Us
          </Link>
        </div>
        
        {/* Mobile menu button */}
        <button className="md:hidden text-slate-600 hover:text-ocean-dark">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        </button>
      </div>
    </nav>
  );
}
