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
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-12 md:mb-16">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-[#27CCE0] text-[10px] uppercase tracking-[0.4em] mb-4"
          >
            Get In Touch
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-6xl font-bold tracking-tighter text-black dark:text-white"
          >
            SEND A <span className="text-zinc-400 dark:text-zinc-600">MESSAGE</span>
          </motion.h2>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-zinc-100 dark:bg-zinc-900/20 p-6 md:p-10 rounded-3xl border border-black/5 dark:border-white/5"
        >
          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 md:gap-8">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label htmlFor="name" className="text-[10px] uppercase tracking-widest text-zinc-600 dark:text-zinc-500 font-medium">Name</label>
                {errors.name && <span className="text-[10px] text-red-500 uppercase tracking-widest">Required</span>}
              </div>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your full name"
                className={`w-full bg-white dark:bg-zinc-900/50 border rounded-xl px-6 py-4 text-black dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-700 focus:outline-none transition-all text-sm md:text-base ${
                  errors.name ? 'border-red-500/50 focus:border-red-500' : 'border-black/5 dark:border-white/5 focus:border-[#27CCE0]/50 dark:focus:bg-zinc-900'
                }`}
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label htmlFor="message" className="text-[10px] uppercase tracking-widest text-zinc-600 dark:text-zinc-500 font-medium">Message</label>
                {errors.message && <span className="text-[10px] text-red-500 uppercase tracking-widest">Required</span>}
              </div>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                className={`w-full bg-white dark:bg-zinc-900/50 border rounded-xl px-6 py-4 text-black dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-700 focus:outline-none transition-all resize-none text-sm md:text-base ${
                  errors.message ? 'border-red-500/50 focus:border-red-500' : 'border-black/5 dark:border-white/5 focus:border-[#27CCE0]/50 dark:focus:bg-zinc-900'
                }`}
              />
            </div>

            <div>
              <motion.button 
                type="submit"
                disabled={status === 'loading'}
                whileTap={{ scale: 0.95 }}
                className={`w-full px-8 py-4 rounded-full text-xs uppercase tracking-[0.2em] font-bold transition-all duration-300 flex items-center justify-center gap-3 group ${
                  status === 'success' 
                    ? 'bg-[#25D366] text-white' 
                    : 'bg-black dark:bg-white text-white dark:text-black hover:bg-[#25D366] dark:hover:bg-[#25D366] dark:hover:text-white'
                }`}
              >
                {status === 'loading' ? 'Opening...' : status === 'success' ? 'Redirecting to WhatsApp...' : 'Send via WhatsApp'}
                <MessageCircle className="w-4 h-4 transition-transform group-hover:scale-110" />
              </motion.button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
