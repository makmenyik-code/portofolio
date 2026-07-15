'use client';

import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Users } from 'lucide-react';

const experiences = [
  {
    title: 'Senior Frontend Developer',
    company: 'PixelForge Studio',
    period: '2022 - Present',
    type: 'Work',
    description: 'Leading UI systems and product experiences for high-growth SaaS products.',
  },
  {
    title: 'Cyber Security Analyst',
    company: 'BlueShield Labs',
    period: '2020 - 2022',
    type: 'Work',
    description: 'Conducted security audits and improved web app hardening across internal products.',
  },
  {
    title: 'Head of Community',
    company: 'DevSphere Community',
    period: '2019 - 2021',
    type: 'Organization',
    description: 'Managed tech events, mentoring sessions, and community programs for developers.',
  },
];

export function Experience() {
  return (
    <section id="experience" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="mb-12 space-y-4">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-400">Experience</p>
          <h2 className="section-title">A track record of building and leading.</h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-5 top-0 h-full w-px bg-slate-700 sm:left-1/2 sm:-translate-x-1/2" />
          <div className="space-y-8">
            {experiences.map((item, index) => (
              <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className={`relative flex ${index % 2 === 0 ? 'sm:justify-start' : 'sm:justify-end'}`}>
                <div className="ml-12 w-full max-w-xl rounded-3xl border border-white/10 bg-slate-900/80 p-6 sm:ml-0 sm:w-[calc(50%-1.5rem)]">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="rounded-2xl bg-sky-500/10 p-3 text-sky-400">
                      {item.type === 'Work' ? <Briefcase size={18} /> : item.type === 'Organization' ? <Users size={18} /> : <GraduationCap size={18} />}
                    </div>
                    <div>
                      <p className="text-sm text-sky-400">{item.period}</p>
                      <h3 className="text-xl font-semibold text-slate-100">{item.title}</h3>
                    </div>
                  </div>
                  <p className="text-lg font-medium text-slate-200">{item.company}</p>
                  <p className="mt-3 text-slate-400">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
