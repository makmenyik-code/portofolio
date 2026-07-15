'use client';

import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageSquare, Send } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) nextErrors.name = 'Name is required';
    if (!formData.email.trim()) nextErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) nextErrors.email = 'Enter a valid email';
    if (!formData.subject.trim()) nextErrors.subject = 'Subject is required';
    if (!formData.message.trim()) nextErrors.message = 'Message is required';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }
  };

  return (
    <section id="contact" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="mb-12 space-y-4">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-400">Contact</p>
          <h2 className="section-title">Let&apos;s build something remarkable together.</h2>
        </motion.div>
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} className="glass p-8">
            <div className="mb-6 flex items-center gap-3">
              <Mail className="text-sky-400" size={24} />
              <h3 className="text-2xl font-semibold text-slate-100">Get in touch</h3>
            </div>
            <p className="text-slate-400">I am open to freelance projects, full-time roles, and high-impact collaborations.</p>
            <div className="mt-6 rounded-2xl border border-white/10 bg-slate-900/70 p-4 text-sm text-slate-300">
              <p className="font-medium text-slate-100">Email</p>
              <p className="mt-2">rizkibagasprasongko@gmail.com</p>
            </div>
          </motion.div>
          <motion.form initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} onSubmit={handleSubmit} className="glass space-y-5 p-8">
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm text-slate-400">Name</label>
                <input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-slate-100 outline-none ring-0" placeholder="Your name" />
                {errors.name && <p className="mt-2 text-sm text-rose-400">{errors.name}</p>}
              </div>
              <div>
                <label className="mb-2 block text-sm text-slate-400">Email</label>
                <input value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-slate-100 outline-none ring-0" placeholder="your@email.com" />
                {errors.email && <p className="mt-2 text-sm text-rose-400">{errors.email}</p>}
              </div>
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Subject</label>
              <input value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })} className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-slate-100 outline-none ring-0" placeholder="Project inquiry" />
              {errors.subject && <p className="mt-2 text-sm text-rose-400">{errors.subject}</p>}
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Message</label>
              <textarea value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} rows={5} className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-slate-100 outline-none ring-0" placeholder="Tell me about your idea" />
              {errors.message && <p className="mt-2 text-sm text-rose-400">{errors.message}</p>}
            </div>
            <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-sky-500 px-6 py-3 font-medium text-white transition hover:bg-sky-400">
              <Send size={16} /> Send Message
            </button>
            {submitted && <p className="flex items-center gap-2 text-sm text-emerald-400"><MessageSquare size={16} />Message sent successfully.</p>}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
