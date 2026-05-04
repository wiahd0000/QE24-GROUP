import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-24 px-4 md:px-8 bg-white flex justify-center border-t border-slate-100">
      <div className="max-w-7xl w-full">
        <div className="relative bg-blue-700 rounded-3xl overflow-hidden p-12 md:p-20 text-center shadow-2xl">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')]" />
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-white font-extrabold text-3xl md:text-5xl leading-tight mb-6">Modernize Your Infrastructure Today</h2>
            <p className="text-blue-100 text-lg font-medium mb-10 opacity-90 leading-relaxed">
              Partner with Liberia's leading construction firm. Our engineering team is ready to deploy state-of-the-art solutions for your next project.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="#" 
                className="bg-yellow-500 text-slate-900 px-8 py-4 rounded-lg font-bold text-sm uppercase tracking-widest hover:bg-yellow-400 transition-all flex items-center gap-2 shadow-xl active:scale-95 group leading-none"
              >
                Start Project Now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="mailto:info@qe24liberia.com" 
                className="bg-white/10 border-2 border-white/20 text-white px-8 py-4 rounded-lg font-bold text-sm uppercase tracking-widest hover:bg-white/20 transition-all leading-none backdrop-blur-sm"
              >
                Contact Sales
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
