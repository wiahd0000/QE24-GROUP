import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: "JIMMY DAHN",
    role: "Proprietor",
    content: "It's an excellent company with the mind set to transform Liberia. Their attention to detail and efficiency is unmatched in the local market.",
    rating: 5
  },
  {
    name: "Lou LM Docs",
    role: "Civil Engineer",
    content: "Very professional and reliable team and excellent quality of work. They consistently deliver projects ahead of schedule without compromising safety.",
    rating: 5
  },
  {
    name: "Perissos Architects",
    role: "Project Director",
    content: "A reliable partner for large scale infrastructure. Their engineering expertise combined with heavy machinery capability makes them the go-to firm.",
    rating: 5
  }
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-blue-700 font-bold uppercase tracking-[0.2em] text-xs mb-3">Client Trust</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">Verified Engineering Reviews</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="bg-slate-50 p-8 rounded-xl border border-slate-100 flex flex-col items-start gap-4 h-full relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-yellow-500 group-hover:w-2 transition-all" />
              <div className="flex gap-1">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                ))}
              </div>
              <p className="text-slate-600 italic text-sm leading-relaxed">"{review.content}"</p>
              <div className="mt-auto pt-6 w-full">
                <span className="block font-bold text-blue-900 text-sm leading-tight uppercase tracking-tight">{review.name}</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] mt-1 block">{review.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
