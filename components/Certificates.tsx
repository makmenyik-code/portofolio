'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { BadgeCheck } from 'lucide-react';

const certificates = [
  { title: 'Komdigi Certificate', issuer: 'Kominfo', year: '2024', image: '/images/sertifikat_2.jpg' },
  { title: 'Pentest Certificate', issuer: 'Cyber Security', year: '2023', image: '/images/sertifikat_1.jpg' },
];

export function Certificates() {
  return (
    <section id="certificates" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="mb-12 space-y-4">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-400">Certificates</p>
          <h2 className="section-title">Credentials that reflect continuous growth.</h2>
        </motion.div>
        <div className="grid gap-6 md:grid-cols-2">
          {certificates.map((item, index) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ delay: index * 0.05 }} className="glass overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <Image src={item.image} alt={`${item.title} certificate`} fill className="object-cover" />
              </div>
              <div className="p-6">
                <div className="mb-4 flex items-center justify-between">
                  <BadgeCheck className="text-sky-400" size={24} />
                  <span className="rounded-full border border-sky-400/20 bg-sky-500/10 px-3 py-1 text-xs text-sky-300">{item.year}</span>
                </div>
                <h3 className="text-lg font-semibold text-slate-100">{item.title}</h3>
                <p className="mt-2 text-slate-400">{item.issuer}</p>
                <Link href="/certificates" className="mt-4 inline-flex text-sm font-medium text-sky-400 transition hover:text-sky-300">
                  Lihat semua sertifikat →
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
