import { motion } from 'motion/react';

const projects = [
  {
    title: "Main Highway Expansions",
    category: "Road Construction",
    img: "https://images.unsplash.com/photo-1541625602330-2277a1cd13a1?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Urban Bridge Development",
    category: "Engineering",
    img: "https://images.unsplash.com/photo-1517646281553-9b2382f77e80?q=80&w=2010&auto=format&fit=crop"
  },
  {
    title: "City Center Drainage",
    category: "Civil Works",
    img: "https://images.unsplash.com/photo-1590486803833-ffc47b39c30c?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Commercial Paving",
    category: "Asphalt Services",
    img: "https://images.unsplash.com/photo-1582266255765-fa5cf1a1d501?q=80&w=2070&auto=format&fit=crop"
  }
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-blue-700 font-bold uppercase tracking-[0.2em] text-xs mb-3">Project Portfolio</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">Featured Infrastructure</h3>
          </div>
          <button className="hidden sm:block text-blue-700 hover:text-blue-800 font-bold uppercase text-[10px] tracking-widest border-b-2 border-blue-700 pb-2">View Full Gallery</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -5 }}
              className="relative aspect-[4/3] rounded-xl overflow-hidden group cursor-pointer shadow-sm border border-slate-200"
            >
              <img 
                src={project.img} 
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <span className="bg-yellow-500 text-slate-900 text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded mb-2 inline-block shadow-sm">
                  {project.category}
                </span>
                <h4 className="text-lg font-bold text-white tracking-tight leading-tight">{project.title}</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
