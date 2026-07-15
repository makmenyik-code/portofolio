'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { ThemeSwitcher } from '@/components/ThemeSwitcher';

const navItems = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#certificates', label: 'Certificates' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.55 }
    );

    navItems.forEach(({ href }) => {
      const id = href.replace('#', '');
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="#home" className="text-lg font-semibold tracking-wide text-slate-50">
          Rizki<span className="text-sky-400"> Bagas Prasongko</span>
        </Link>
        <div className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition ${activeSection === item.href.replace('#', '') ? 'text-sky-400' : 'text-slate-300 hover:text-sky-400'}`}
            >
              {item.label}
            </Link>
          ))}
          <ThemeSwitcher />
        </div>
        <div className="flex items-center gap-3 md:hidden">
          <ThemeSwitcher />
          <button aria-label="Toggle menu" onClick={() => setIsOpen(!isOpen)} className="rounded-full border border-white/15 bg-white/10 p-2 text-slate-100">
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>
      {isOpen && (
        <div className="border-t border-white/10 bg-slate-950/95 px-4 py-4 md:hidden">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={`block rounded-xl px-3 py-2 text-sm font-medium ${activeSection === item.href.replace('#', '') ? 'text-sky-400' : 'text-slate-300'}`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
