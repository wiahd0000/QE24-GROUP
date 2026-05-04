import { HardHat, Facebook, Linkedin, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white pt-20 pb-10 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <div className="bg-blue-700 p-2 rounded">
                <HardHat className="w-6 h-6 text-white" />
              </div>
              <span className="text-blue-900 font-bold text-xl tracking-tight uppercase">
                QE24 <span className="font-light text-slate-500">GROUP</span>
              </span>
            </div>
            <p className="text-slate-500 text-xs leading-relaxed max-w-xs">
              National leader in road construction and civil engineering, modernizing infrastructure across Liberia with integrity and excellence.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-blue-600 font-bold text-[10px] uppercase tracking-widest hover:text-blue-800 transition-colors">Facebook</a>
              <a href="#" className="text-blue-600 font-bold text-[10px] uppercase tracking-widest hover:text-blue-800 transition-colors">Linkedin</a>
              <a href="#" className="text-blue-600 font-bold text-[10px] uppercase tracking-widest hover:text-blue-800 transition-colors">Twitter</a>
            </div>
          </div>

          <div>
            <h4 className="text-blue-900 font-bold mb-6 text-[11px] uppercase tracking-[0.2em] leading-tight">Expertise</h4>
            <ul className="flex flex-col gap-4 text-xs text-slate-500 font-medium">
              <li><a href="#services" className="hover:text-blue-700 transition-colors">Road Construction</a></li>
              <li><a href="#services" className="hover:text-blue-700 transition-colors">Civil Engineering</a></li>
              <li><a href="#services" className="hover:text-blue-700 transition-colors">Paving Services</a></li>
              <li><a href="#services" className="hover:text-blue-700 transition-colors">Equipment Hire</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-blue-900 font-bold mb-6 text-[11px] uppercase tracking-[0.2em] leading-tight">Company</h4>
            <ul className="flex flex-col gap-4 text-xs text-slate-500 font-medium">
              <li><a href="#" className="hover:text-blue-700 transition-colors">About Us</a></li>
              <li><a href="#gallery" className="hover:text-blue-700 transition-colors">Project Portfolio</a></li>
              <li><a href="#reviews" className="hover:text-blue-700 transition-colors">Testimonials</a></li>
              <li><a href="#faq" className="hover:text-blue-700 transition-colors">Consultation</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-blue-900 font-bold mb-6 text-[11px] uppercase tracking-[0.2em] leading-tight">Headquarters</h4>
            <ul className="flex flex-col gap-4 text-xs text-slate-500">
              <li className="flex gap-3">
                <MapPin className="w-4 h-4 text-blue-700 shrink-0" />
                <span className="leading-relaxed">Rehab Road, ELWA Paynesville City <br/>Monrovia, Liberia</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-blue-700 shrink-0" />
                <span className="font-bold text-blue-800 tracking-tight">+231 88 037 4442</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-blue-700 shrink-0" />
                <span className="hover:text-blue-700 transition-colors">info@qe24liberia.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-400 text-[10px] uppercase tracking-widest text-center md:text-left">
            © {new Date().getFullYear()} QE24 Group of Companies (Liberia) Inc.
          </p>
          <div className="flex gap-8 text-[10px] text-slate-400 uppercase tracking-widest">
            <a href="#" className="hover:text-slate-900">Privacy Policy</a>
            <a href="#" className="hover:text-slate-900">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
