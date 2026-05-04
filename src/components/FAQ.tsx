import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const faqs = [
  {
    question: "What types of construction projects does QE24 handle?",
    answer: "We specialize in large-scale road construction (asphalt and concrete), civil engineering works, drainage systems, and bridge infrastructure for both government and private sectors."
  },
  {
    question: "Do you provide equipment rental services?",
    answer: "Yes, we maintain a modern fleet of heavy machinery including steam rollers, pavers, and earth-moving equipment available for specialized rental to certified construction firms."
  },
  {
    question: "How do you ensure the quality of your engineering work?",
    answer: "Our team follows international ISO-grade engineering standards. We conduct rigorous site testing and material certification at every stage of the paving and structural process."
  },
  {
    question: "Is QE24 GROUP fully licensed to work in Liberia?",
    answer: "Absolutely. We are a registered entity (INC) in Liberia, fully compliant with Ministry of Public Works regulations and authorized for national infrastructure projects."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-slate-50">
      <div className="max-w-3xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-blue-700 font-bold uppercase tracking-[0.2em] text-xs mb-3">Construction FAQ</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">Expert Technical Clarity</h3>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm">
              <button 
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-5 hover:bg-slate-50 transition-colors text-left"
              >
                <span className="font-bold text-blue-900 text-base leading-tight">{faq.question}</span>
                {openIndex === index ? <Minus className="w-4 h-4 text-blue-700 shrink-0" /> : <Plus className="w-4 h-4 text-slate-400 shrink-0" />}
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-5 text-slate-500 text-xs leading-relaxed border-t border-slate-100 italic">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
