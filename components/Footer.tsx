'use client';

import Link from 'next/link';
import { Github, Instagram } from 'lucide-react';

const quickLinks = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

const socialLinks = [
  { href: 'https://github.com/HuruHara123', Icon: Github, label: 'GitHub' },
  { href: 'https://www.instagram.com/yourusername', Icon: Instagram, label: 'Instagram' },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-lg font-semibold text-slate-50">John Doe</p>
          <p className="mt-2 text-sm text-slate-400">© 2026 All rights reserved.</p>
        </div>
        <div className="flex flex-wrap gap-4">
          {quickLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm text-slate-400 transition hover:text-sky-400">
              {link.label}
            </Link>
          ))}
        </div>
        <div className="flex gap-3">
          {socialLinks.map(({ href, Icon, label }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" className="rounded-full border border-white/15 bg-white/10 p-2.5 text-slate-100 transition hover:text-sky-400" aria-label={label}>
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
