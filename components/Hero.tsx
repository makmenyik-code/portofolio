'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Download, Send, Github, Instagram } from 'lucide-react';
import { useEffect, useState } from 'react';

const roles = ['Full Stack Developer', 'Cyber Security Enthusiast', 'UI/UX Builder'];

const socialLinks = [
  { href: 'https://github.com/HuruHara123', Icon: Github, label: 'GitHub' },
  { href: 'https://www.instagram.com/yourusername', Icon: Instagram, label: 'Instagram' },
];

export function Hero() {
  const [text, setText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const currentRole = roles[roleIndex];
      if (!isDeleting) {
        setText(currentRole.slice(0, text.length + 1));
        if (text.length === currentRole.length) {
          setTimeout(() => setIsDeleting(true), 1200);
        }
      } else {
        setText(currentRole.slice(0, text.length - 1));
        if (text.length === 0) {
          setIsDeleting(false);
          setRoleIndex((roleIndex + 1) % roles.length);
        }
      }
    }, isDeleting ? 60 : 90);

    return () => clearTimeout(timeout);
  }, [text, roleIndex, isDeleting]);

  return (
    <section id="home" className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="space-y-8">
          <div className="inline-flex items-center rounded-full border border-sky-400/30 bg-sky-500/10 px-4 py-2 text-sm text-sky-300">
            Available for freelance & full-time opportunities
          </div>
          <div className="space-y-4">
            <h1 className="text-4xl font-semibold leading-tight text-slate-50 sm:text-5xl lg:text-7xl">
              Hi, I&apos;m <span className="text-sky-400">Rizki Bagas Prasongko</span>
            </h1>
            <p className="text-xl text-slate-300 sm:text-2xl">A <span className="font-semibold text-slate-100">{text}</span><span className="ml-1 animate-pulse">|</span></p>
            <p className="max-w-2xl text-lg leading-8 text-slate-400">
              I craft premium digital products with a strong focus on performance, accessibility, and modern UI systems.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
            <a href="/images/CV%20RIZKI%20BAGAS%20PRASONGKO%20-%20Rizki%20Bagas%20Prasongko.pdf" download target="_blank" className="inline-flex items-center justify-center gap-2 rounded-full bg-sky-500 px-6 py-3 font-medium text-white transition hover:bg-sky-400">
              <Download size={18} /> Download CV
            </a>
            <Link href="#contact" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 px-6 py-3 font-medium text-slate-100 transition hover:bg-white/20">
              <Send size={18} /> Let&apos;s Talk
            </Link>
          </div>
          <div className="flex gap-4">
            {socialLinks.map(({ href, Icon, label }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" className="rounded-full border border-white/15 bg-white/10 p-3 text-slate-100 transition hover:-translate-y-1 hover:text-sky-400" aria-label={label}>
                <Icon size={18} />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }} className="flex justify-center">
          <div className="glass relative w-full max-w-md p-6">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-sky-500/20 via-transparent to-blue-500/20" />
            <div className="relative space-y-6">
              <div className="mx-auto h-56 w-56 overflow-hidden rounded-full border-4 border-sky-400/40 shadow-glow sm:h-64 sm:w-64">
                <Image src="/images/myphoto.jpg" alt="Rizki Bagas Prasongko portrait" width={640} height={640} className="h-full w-full object-cover" priority />
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
                <p className="text-sm uppercase tracking-[0.3em] text-sky-400">Currently building</p>
                <p className="mt-2 text-xl font-semibold text-slate-50">Secure, fast, and accessible web experiences</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
