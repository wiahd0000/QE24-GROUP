import { motion } from 'motion/react';
import { Phone, Mail, MapPin, HardHat } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-2">
            <div className="bg-blue-700 p-2 rounded">
              <HardHat className="w-6 h-6 text-white" />
            </div>
            <span className="text-blue-900 font-bold text-xl tracking-tight hidden sm:block uppercase">
              QE24 <span className="font-light text-slate-500">GROUP</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-semibold uppercase tracking-wider text-slate-600">
            <a href="#services" className="hover:text-blue-700 transition-colors">Services</a>
            <a href="#gallery" className="hover:text-blue-700 transition-colors">Projects</a>
            <a href="#why-us" className="hover:text-blue-700 transition-colors">Why Us</a>
            <a href="#faq" className="hover:text-blue-700 transition-colors">FAQ</a>
          </div>

          <div className="flex items-center gap-4">
            <a 
              href="tel:+231880374442" 
              className="flex items-center gap-2 text-blue-700 font-bold hover:text-blue-800 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="hidden lg:block">+231 88 037 4442</span>
            </a>
            <button className="bg-blue-700 hover:bg-blue-800 text-white px-5 py-2.5 rounded text-xs font-bold uppercase tracking-widest transition-all transform active:scale-95 leading-none shadow-md shadow-blue-700/10">
              Get Quote
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
