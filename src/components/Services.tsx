import { motion } from 'motion/react';
import { Construction, Wrench, Building2, Truck, Landmark, ShieldCheck } from 'lucide-react';

const services = [
  {
    icon: Construction,
    title: "Road Construction",
    description: "Full-scale asphalt and concrete paving using advanced tech for long-lasting durability."
  },
  {
    icon: Wrench,
    title: "Bridge Engineering",
    description: "Structural design and execution for complex bridge and overpass infrastructure."
  },
  {
    icon: Building2,
    title: "Civil Engineering",
    description: "Expert consultancy and implementation for site development and urban planning."
  },
  {
    icon: Truck,
    title: "Equipment Rental",
    description: "Modern fleet of heavy machinery available for specialized construction projects."
  },
  {
    icon: Landmark,
    title: "Government Projects",
    description: "Reliable partner for national infrastructure and public sector development."
  },
  {
    icon: ShieldCheck,
    title: "Site Maintenance",
    description: "Comprehensive road maintenance and remediation services for existing infrastructure."
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-blue-700 font-bold uppercase tracking-[0.2em] text-xs mb-3">Our Core Services</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">Delivering Infrastructure Excellence</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all group"
            >
              <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-6">
                <service.icon className="w-6 h-6 text-blue-700 hover:scale-110 transition-transform" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-3 tracking-tight">{service.title}</h4>
              <p className="text-slate-500 text-sm leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
