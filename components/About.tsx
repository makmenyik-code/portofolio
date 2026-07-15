'use client';

import { motion } from 'framer-motion';
import { GraduationCap, Heart, MapPin, Sparkles, UserCircle2 } from 'lucide-react';

const bioItems = [
  { label: 'Name', value: 'RIzki Bagas Prasongko' },
  { label: 'Location', value: 'Kebumen, Indonesia' },
  { label: 'Email', value: 'rizkibagasprasongko@gmail.com' },
  { label: 'Phone', value: '+62 838 7857 2661' },
];

const education = ['B.Sc. Computer Science', 'Cyber Security Specialization'];
const hobbies = ['Photography', 'Open Source', 'Gaming', 'Cycling'];

export function About() {
  return (
    <section id="about" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} className="mb-12 space-y-4">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-400">About Me</p>
          <h2 className="section-title">Creating thoughtful interfaces backed by solid engineering.</h2>
          <p className="max-w-3xl text-lg leading-8 text-slate-400">
            I am a developer who enjoys turning ideas into polished experiences. My work blends product thinking, secure architecture, and modern frontend craftsmanship.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} className="glass p-8">
            <div className="mb-6 flex items-center gap-3">
              <UserCircle2 className="text-sky-400" size={24} />
              <h3 className="text-2xl font-semibold text-slate-100">Short Bio</h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {bioItems.map((item) => (
                <div key={item.label} className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                  <p className="text-sm text-slate-500">{item.label}</p>
                  <p className="mt-1 font-medium text-slate-100">{item.value}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="space-y-6">
            <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} className="glass p-8">
              <div className="mb-4 flex items-center gap-3">
                <GraduationCap className="text-sky-400" size={24} />
                <h3 className="text-2xl font-semibold text-slate-100">Education</h3>
              </div>
              <ul className="space-y-3 text-slate-400">
                {education.map((item) => <li key={item} className="flex gap-2"><Sparkles size={16} className="mt-1 text-sky-400" />{item}</li>)}
              </ul>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} className="glass p-8">
              <div className="mb-4 flex items-center gap-3">
                <Heart className="text-sky-400" size={24} />
                <h3 className="text-2xl font-semibold text-slate-100">Hobbies</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {hobbies.map((item) => <span key={item} className="rounded-full border border-sky-400/20 bg-sky-500/10 px-3 py-2 text-sm text-sky-200">{item}</span>)}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
