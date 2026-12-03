import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { useToast } from '../context/ToastContext';

export default function Contact() {
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    message: ''
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const [errors, setErrors] = useState({
    name: false,
    message: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors = {
      name: !formData.name.trim(),
      message: !formData.message.trim()
    };

    setErrors(newErrors);

    if (Object.values(newErrors).some(error => error)) {
      showToast('Please check the form for errors', 'error');
      return;
    }

    setStatus('loading');

    try {
      // Construction of WhatsApp message
      const text = `Hello Raphael, my name is ${formData.name}. ${formData.message}`;
      const encodedText = encodeURIComponent(text);
      
      // Using the user's direct WhatsApp link as requested
      window.open('https://wa.link/d7zv3u', '_blank', 'noopener,noreferrer');
      
      setStatus('success');
      showToast('Opening WhatsApp...', 'success');
      setFormData({ name: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    } catch (error) {
      console.error('Contact error:', error);
      setStatus('error');
      showToast('Something went wrong', 'error');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: false }));
    }
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-white dark:bg-[#050505] transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-6 sm:px-10">
        <div className="text-center mb-12 md:mb-16">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-[#0E7490] dark:text-[#27CCE0] text-[10px] uppercase tracking-[0.4em] mb-4 font-semibold"
          >
            Let’s Scale Your Brand
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-6xl font-bold tracking-tighter text-black dark:text-white mb-4"
          >
            START YOUR <span className="text-zinc-500 dark:text-zinc-600">PROJECT</span>
          </motion.h2>
          <p className="text-zinc-700 dark:text-zinc-300 text-sm md:text-base font-normal dark:font-light max-w-lg mx-auto">
            Share what you’re launching and your target outcome—I’ll respond quickly with a clear creative plan.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-zinc-100 dark:bg-zinc-900/20 p-7 sm:p-10 md:p-12 rounded-3xl border border-black/10 dark:border-white/5"
        >
          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 md:gap-8">
            <div className="space-y-2.5">
              <div className="flex justify-between items-center">
                <label htmlFor="name" className="text-[10px] uppercase tracking-widest text-zinc-700 dark:text-zinc-400 font-semibold">Name</label>
                {errors.name && <span className="text-[10px] text-red-600 dark:text-red-500 uppercase tracking-widest font-semibold">Required</span>}
              </div>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your full name or brand"
                className={`w-full bg-white dark:bg-zinc-900/50 border rounded-xl px-6 py-4 text-black dark:text-white placeholder:text-zinc-500 dark:placeholder:text-zinc-600 focus:outline-none transition-all text-sm md:text-base ${
                  errors.name ? 'border-red-500/60 focus:border-red-500' : 'border-black/10 dark:border-white/10 focus:border-[#0891B2] dark:focus:border-[#27CCE0]/50 dark:focus:bg-zinc-900'
                }`}
              />
            </div>

            <div className="space-y-2.5">
              <div className="flex justify-between items-center">
                <label htmlFor="message" className="text-[10px] uppercase tracking-widest text-zinc-700 dark:text-zinc-400 font-semibold">Project Brief</label>
                {errors.message && <span className="text-[10px] text-red-600 dark:text-red-500 uppercase tracking-widest font-semibold">Required</span>}
              </div>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="What are you launching, what’s your conversion goal, and what’s your timeline?"
                className={`w-full bg-white dark:bg-zinc-900/50 border rounded-xl px-6 py-4 text-black dark:text-white placeholder:text-zinc-500 dark:placeholder:text-zinc-600 focus:outline-none transition-all resize-none text-sm md:text-base ${
                  errors.message ? 'border-red-500/60 focus:border-red-500' : 'border-black/10 dark:border-white/10 focus:border-[#0891B2] dark:focus:border-[#27CCE0]/50 dark:focus:bg-zinc-900'
                }`}
              />
            </div>

            <div>
              <motion.button 
                type="submit"
                disabled={status === 'loading'}
                whileTap={{ scale: 0.95 }}
                className={`w-full px-8 py-4 rounded-full text-xs uppercase tracking-[0.2em] font-bold transition-all duration-300 flex items-center justify-center gap-3 group cursor-pointer ${
                  status === 'success' 
                    ? 'bg-[#25D366] text-white' 
                    : 'bg-black dark:bg-white text-white dark:text-black hover:bg-[#25D366] dark:hover:bg-[#25D366] dark:hover:text-white'
                }`}
              >
                {status === 'loading' ? 'Opening...' : status === 'success' ? 'Redirecting to WhatsApp...' : 'Get a Quote on WhatsApp'}
                <MessageCircle className="w-4 h-4 transition-transform group-hover:scale-110" />
              </motion.button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
