import { CheckCircle2, Award, Zap, Users } from 'lucide-react';

const reasons = [
  {
    icon: Award,
    title: "Certified Excellence",
    description: "Fully licensed and certified for large-scale government and private sector projects."
  },
  {
    icon: Zap,
    title: "Rapid Mobilization",
    description: "State-of-the-art equipment ready to deploy to any site in Liberia within 24 hours."
  },
  {
    icon: Users,
    title: "Expert Workforce",
    description: "A professional team of seasoned civil engineers and skilled site managers."
  },
  {
    icon: CheckCircle2,
    title: "Zero Delay Policy",
    description: "Our efficient logistics ensure projects stay on track and within budget."
  }
];

export default function WhyUs() {
  return (
    <section id="why-us" className="py-24 bg-blue-900 overflow-hidden relative">
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')]" />
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-yellow-500 font-bold uppercase tracking-[0.2em] text-xs mb-4">Why Choose QE24?</h2>
            <h3 className="text-4xl md:text-5xl font-black text-white leading-tight mb-8">ENGINEERED FOR <span className="text-yellow-500">RELIABILITY</span></h3>
            <p className="text-blue-100 text-lg leading-relaxed mb-10 max-w-xl">
              We maintain a 100% reliability record in infrastructure delivery, combining expert staff with state-of-the-art equipment.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {reasons.map((reason, index) => (
                <div key={index} className="flex flex-col gap-3 p-4 bg-white/5 rounded-xl border border-white/10 backdrop-blur-sm">
                  <div className="w-10 h-10 bg-yellow-500 rounded flex items-center justify-center">
                    <reason.icon className="w-5 h-5 text-blue-900" />
                  </div>
                  <h4 className="text-white font-bold text-sm tracking-tight">{reason.title}</h4>
                  <p className="text-blue-200 text-[11px] leading-relaxed">{reason.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden border-8 border-white/10 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2070&auto=format&fit=crop" 
                alt="Expert Engineering"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-yellow-500 p-6 rounded-lg shadow-xl hidden md:block">
              <span className="block text-3xl font-black text-blue-900 leading-none">100%</span>
              <span className="block text-blue-900 font-bold text-[10px] uppercase tracking-widest mt-1">Client Satisfaction</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
