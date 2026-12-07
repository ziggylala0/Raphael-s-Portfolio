import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, Globe, Send, CheckCircle2 } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { contactInfo } from '../data';

export default function Contact() {
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [fallbackNotice, setFallbackNotice] = useState(false);

  const [errors, setErrors] = useState({
    name: false,
    email: false,
    subject: false,
    message: false,
  });

  const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors = {
      name: !formData.name.trim(),
      email: !isValidEmail(formData.email),
      subject: !formData.subject.trim(),
      message: !formData.message.trim(),
    };

    setErrors(newErrors);

    if (Object.values(newErrors).some(Boolean)) {
      showToast('Please complete all required fields with a valid email.', 'error');
      return;
    }

    setStatus('loading');
    setFallbackNotice(false);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        showToast('Message sent successfully!', 'success');
        setFormData({ name: '', email: '', subject: '', message: '', website: '' });
        setTimeout(() => setStatus('idle'), 4000);
        return;
      }

      const data = await response.json().catch(() => ({}));
      if (response.status === 429) {
        setStatus('idle');
        showToast(
          data?.error || 'Too many requests. Please wait a few minutes before sending another message.',
          'error'
        );
      } else if (response.status === 503 || data?.code === 'SMTP_NOT_CONFIGURED') {
        const mailtoSubject = encodeURIComponent(`[Portfolio] ${formData.subject} — ${formData.name}`);
        const mailtoBody = encodeURIComponent(
          `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
        );
        window.location.href = `mailto:${contactInfo.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
        setStatus('success');
        setFallbackNotice(true);
        showToast('Opening your email app to send your message directly.', 'info');
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('idle');
        showToast(data?.error || 'Could not send message. Please try WhatsApp or direct email.', 'error');
      }
    } catch {
      const mailtoSubject = encodeURIComponent(`[Portfolio] ${formData.subject} — ${formData.name}`);
      const mailtoBody = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
      );
      window.location.href = `mailto:${contactInfo.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
      setStatus('success');
      setFallbackNotice(true);
      showToast('Opening your email app to complete your message.', 'info');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: false }));
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-white dark:bg-[#050505] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 xl:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Info Column */}
          <div className="lg:col-span-5">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[#0E7490] dark:text-[#27CCE0] text-[10px] uppercase tracking-[0.4em] mb-4 font-semibold"
            >
              Get In Touch
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-bold tracking-tighter text-black dark:text-white mb-6 leading-[0.95]"
            >
              LET&apos;S <span className="text-[#0891B2] dark:text-[#27CCE0]">WORK</span> TOGETHER
            </motion.h2>
            <p className="text-zinc-700 dark:text-zinc-300 text-base md:text-lg font-normal dark:font-light leading-relaxed mb-10">
              Have an opportunity, project or collaboration in mind? I&apos;d love to hear from you. Let&apos;s connect and explore how I can contribute.
            </p>

            <div className="space-y-4 pt-6 border-t border-black/10 dark:border-white/10">
              <a
                href={`mailto:${contactInfo.email}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/40 border border-black/10 dark:border-white/10 hover:border-[#0891B2] dark:hover:border-[#27CCE0] transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#0891B2]/10 dark:bg-[#27CCE0]/10 text-[#0E7490] dark:text-[#27CCE0] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400 font-semibold">
                    Email
                  </p>
                  <p className="text-sm font-semibold text-black dark:text-white group-hover:text-[#0891B2] dark:group-hover:text-[#27CCE0] transition-colors truncate">
                    {contactInfo.email}
                  </p>
                </div>
              </a>

              <a
                href={contactInfo.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/40 border border-black/10 dark:border-white/10 hover:border-[#0891B2] dark:hover:border-[#27CCE0] transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#0891B2]/10 dark:bg-[#27CCE0]/10 text-[#0E7490] dark:text-[#27CCE0] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400 font-semibold">
                    Phone / WhatsApp
                  </p>
                  <p className="text-sm font-semibold text-black dark:text-white group-hover:text-[#0891B2] dark:group-hover:text-[#27CCE0] transition-colors">
                    {contactInfo.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={contactInfo.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/40 border border-black/10 dark:border-white/10 hover:border-[#0891B2] dark:hover:border-[#27CCE0] transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#0891B2]/10 dark:bg-[#27CCE0]/10 text-[#0E7490] dark:text-[#27CCE0] flex items-center justify-center shrink-0">
                  <Globe className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400 font-semibold">
                    Portfolio
                  </p>
                  <p className="text-sm font-semibold text-black dark:text-white group-hover:text-[#0891B2] dark:group-hover:text-[#27CCE0] transition-colors truncate">
                    raphaeladamusportfolio.netlify.app
                  </p>
                </div>
              </a>
            </div>
          </div>

          {/* Right Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-7 bg-zinc-100 dark:bg-zinc-900/35 p-6 sm:p-8 md:p-10 rounded-3xl border border-black/10 dark:border-white/10"
          >
            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6" noValidate>
              {/* Hidden honeypot field to trap automated spam bots */}
              <div
                aria-hidden="true"
                className="absolute -left-[9999px] w-px h-px overflow-hidden opacity-0 pointer-events-none"
              >
                <label htmlFor="contact-website">Website</label>
                <input
                  type="text"
                  id="contact-website"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label
                      htmlFor="contact-name"
                      className="text-[10px] uppercase tracking-widest text-zinc-700 dark:text-zinc-400 font-semibold"
                    >
                      Full Name
                    </label>
                    {errors.name && (
                      <span className="text-[10px] text-red-600 dark:text-red-400 uppercase tracking-widest font-semibold">
                        Required
                      </span>
                    )}
                  </div>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={`w-full bg-white dark:bg-zinc-950 border rounded-xl px-4 py-3.5 text-black dark:text-white placeholder:text-zinc-500 dark:placeholder:text-zinc-600 focus:outline-none transition-colors text-sm ${
                      errors.name
                        ? 'border-red-500/70 focus:border-red-500'
                        : 'border-black/10 dark:border-white/10 focus:border-[#0891B2] dark:focus:border-[#27CCE0]'
                    }`}
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label
                      htmlFor="contact-email"
                      className="text-[10px] uppercase tracking-widest text-zinc-700 dark:text-zinc-400 font-semibold"
                    >
                      Email Address
                    </label>
                    {errors.email && (
                      <span className="text-[10px] text-red-600 dark:text-red-400 uppercase tracking-widest font-semibold">
                        Valid email required
                      </span>
                    )}
                  </div>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className={`w-full bg-white dark:bg-zinc-950 border rounded-xl px-4 py-3.5 text-black dark:text-white placeholder:text-zinc-500 dark:placeholder:text-zinc-600 focus:outline-none transition-colors text-sm ${
                      errors.email
                        ? 'border-red-500/70 focus:border-red-500'
                        : 'border-black/10 dark:border-white/10 focus:border-[#0891B2] dark:focus:border-[#27CCE0]'
                    }`}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label
                    htmlFor="contact-subject"
                    className="text-[10px] uppercase tracking-widest text-zinc-700 dark:text-zinc-400 font-semibold"
                  >
                    Subject
                  </label>
                  {errors.subject && (
                    <span className="text-[10px] text-red-600 dark:text-red-400 uppercase tracking-widest font-semibold">
                      Required
                    </span>
                  )}
                </div>
                <input
                  type="text"
                  id="contact-subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Remote role, freelance project, or collaboration"
                  className={`w-full bg-white dark:bg-zinc-950 border rounded-xl px-4 py-3.5 text-black dark:text-white placeholder:text-zinc-500 dark:placeholder:text-zinc-600 focus:outline-none transition-colors text-sm ${
                    errors.subject
                      ? 'border-red-500/70 focus:border-red-500'
                      : 'border-black/10 dark:border-white/10 focus:border-[#0891B2] dark:focus:border-[#27CCE0]'
                  }`}
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label
                    htmlFor="contact-message"
                    className="text-[10px] uppercase tracking-widest text-zinc-700 dark:text-zinc-400 font-semibold"
                  >
                    Message
                  </label>
                  {errors.message && (
                    <span className="text-[10px] text-red-600 dark:text-red-400 uppercase tracking-widest font-semibold">
                      Required
                    </span>
                  )}
                </div>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about the opportunity, project scope, or timeline..."
                  className={`w-full bg-white dark:bg-zinc-950 border rounded-xl px-4 py-3.5 text-black dark:text-white placeholder:text-zinc-500 dark:placeholder:text-zinc-600 focus:outline-none transition-colors resize-none text-sm ${
                    errors.message
                      ? 'border-red-500/70 focus:border-red-500'
                      : 'border-black/10 dark:border-white/10 focus:border-[#0891B2] dark:focus:border-[#27CCE0]'
                  }`}
                />
              </div>

              {fallbackNotice && (
                <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#0891B2]/10 dark:bg-[#27CCE0]/10 border border-[#0891B2]/25 dark:border-[#27CCE0]/25 text-xs text-zinc-800 dark:text-zinc-200">
                  <CheckCircle2 className="w-4 h-4 text-[#0E7490] dark:text-[#27CCE0] shrink-0 mt-0.5" />
                  <span>
                    Your email client has been opened with your inquiry pre-filled for{' '}
                    <strong>{contactInfo.email}</strong>. You can also reach me directly on{' '}
                    <a
                      href={contactInfo.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline font-semibold text-[#0E7490] dark:text-[#27CCE0]"
                    >
                      WhatsApp
                    </a>
                    .
                  </span>
                </div>
              )}

              <div>
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full px-8 py-4 rounded-full bg-black dark:bg-white text-white dark:text-black text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#27CCE0] hover:text-black transition-all duration-300 inline-flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-60"
                >
                  <span>
                    {status === 'loading'
                      ? 'Sending...'
                      : status === 'success'
                        ? 'Message Ready'
                        : 'Send Message'}
                  </span>
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
