import { motion } from 'motion/react';
import ContactForm from './ContactForm';
import { Star, CheckCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[70vh] flex items-center pt-28 pb-20 overflow-hidden">
      {/* Background with cinematic overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1541625602330-2277a1cd13a1?q=80&w=2070&auto=format&fit=crop" 
          alt="Road Construction"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/95 via-blue-900/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-50/10 via-transparent to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-12 lg:gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col gap-6"
          >
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-yellow-500 text-slate-900 text-[10px] font-bold rounded uppercase tracking-widest shadow-sm">5.0 Google Rating</span>
              <span className="px-3 py-1 bg-white/20 text-white text-[10px] font-medium rounded uppercase tracking-widest backdrop-blur-sm">National Infrastructure Provider</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-[1.1] tracking-tight max-w-2xl text-balance">
              Modernizing Infrastructure <br/>Across <span className="text-yellow-400">Liberia</span>
            </h1>
            
            <p className="text-blue-100 text-lg md:text-xl max-w-xl leading-relaxed">
              Leading the way in premium road construction and civil engineering with professional reliability and world-class standards.
            </p>

            <div className="flex flex-wrap gap-4 mt-4">
              <div className="flex items-center gap-2 bg-blue-800/40 px-3 py-2 rounded-lg border border-white/10 backdrop-blur-sm">
                <CheckCircle className="w-4 h-4 text-yellow-500" />
                <span className="text-white text-sm font-semibold">Reliable Team</span>
              </div>
              <div className="flex items-center gap-2 bg-blue-800/40 px-3 py-2 rounded-lg border border-white/10 backdrop-blur-sm">
                <CheckCircle className="w-4 h-4 text-yellow-500" />
                <span className="text-white text-sm font-semibold">Guaranteed Quality</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
