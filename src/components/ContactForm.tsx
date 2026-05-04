import { useState } from 'react';
import { Send } from 'lucide-react';
import { motion } from 'motion/react';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-white p-8 rounded-lg border border-slate-200 shadow-xl text-center">
        <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <Send className="w-8 h-8 text-blue-700" />
        </div>
        <h3 className="text-slate-900 text-2xl font-bold mb-2">Request Received!</h3>
        <p className="text-slate-500">Our engineering team will contact you within 24 hours.</p>
        <button 
          onClick={() => setSubmitted(false)}
          className="mt-6 text-blue-700 font-semibold hover:underline"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 md:p-8 rounded-xl border border-slate-200 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1 h-full bg-blue-700" />
      <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-1 border-b border-slate-100 pb-3">Consult our Engineers</h3>
      <p className="text-slate-500 text-xs mt-4 mb-6">Let's discuss your infrastructure requirements today.</p>
      
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 ml-1">Full Name</label>
          <input 
            required
            type="text" 
            placeholder="John Doe" 
            className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-lg px-4 py-2.5 outline-none focus:border-blue-700 transition-colors text-xs"
          />
        </div>
        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 ml-1">Phone Number</label>
          <input 
            required
            type="tel" 
            placeholder="+231..." 
            className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-lg px-4 py-2.5 outline-none focus:border-blue-700 transition-colors text-xs"
          />
        </div>
        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 ml-1">Project Type</label>
          <select className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-lg px-4 py-2.5 outline-none focus:border-blue-700 transition-colors text-xs appearance-none cursor-pointer">
            <option>Road Construction</option>
            <option>Civil Engineering</option>
            <option>Commercial Paving</option>
            <option>Other</option>
          </select>
        </div>
        <button 
          type="submit"
          className="w-full bg-yellow-500 hover:bg-yellow-600 text-slate-950 font-bold py-3.5 rounded-lg transition-all transform active:scale-95 shadow-lg shadow-yellow-500/10 mt-3 text-xs uppercase tracking-widest"
        >
          Submit Request
        </button>
        <p className="text-[9px] text-center text-slate-400 uppercase tracking-widest mt-4">
          Government compliant & registered (INC)
        </p>
      </form>
    </div>
  );
}
