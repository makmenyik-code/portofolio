'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Github } from 'lucide-react';

const projects = [
  {
    title: 'Fintech Dashboard',
    description: 'A polished analytics platform for financial operations with real-time reporting.',
    tech: ['Next.js', 'TypeScript', 'Tailwind'],
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
    github: 'https://github.com',
    demo: 'https://example.com',
  },
  {
    title: 'Cyber Security Console',
    description: 'An admin dashboard for monitoring threat signals and security incidents.',
    tech: ['React', 'Node.js', 'PostgreSQL'],
    image: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=80',
    github: 'https://github.com',
    demo: 'https://example.com',
  },
  {
    title: 'Design System Kit',
    description: 'A scalable component library tailored for product teams and startups.',
    tech: ['Storybook', 'React', 'Figma'],
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
    github: 'https://github.com',
    demo: 'https://example.com',
  },
  {
    title: 'Ecommerce Experience',
    description: 'A premium storefront with smooth interaction and conversion-focused UI.',
    tech: ['Next.js', 'Stripe', 'Tailwind'],
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80',
    github: 'https://github.com',
    demo: 'https://example.com',
  },
  {
    title: 'AI Productivity Hub',
    description: 'A modern workspace for task automation, collaboration, and knowledge sharing.',
    tech: ['React', 'OpenAI', 'Node.js'],
    image: 'https://images.unsplash.com/photo-1484417894907-623942c8ee29?auto=format&fit=crop&w=900&q=80',
    github: 'https://github.com',
    demo: 'https://example.com',
  },
  {
    title: 'Cloud Ops Portal',
    description: 'A fast and intuitive monitoring portal for infrastructure health and alerts.',
    tech: ['Vue', 'Express', 'MongoDB'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80',
    github: 'https://github.com',
    demo: 'https://example.com',
  },
  {
    title: 'Mobile Learning App',
    description: 'A lightweight mobile-first learning experience for students and educators.',
    tech: ['Flutter', 'Firebase', 'Dart'],
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
    github: 'https://github.com',
    demo: 'https://example.com',
  },
  {
    title: 'Secure Auth Platform',
    description: 'A robust authentication and session layer with layered security controls.',
    tech: ['Next.js', 'OAuth', 'PostgreSQL'],
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80',
    github: 'https://github.com',
    demo: 'https://example.com',
  },
];

export function Projects() {
  return (
    <section id="projects" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="mb-12 space-y-4">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-400">Projects</p>
          <h2 className="section-title">Selected work that balances design and utility.</h2>
        </motion.div>
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article key={project.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ delay: index * 0.04 }} className="glass overflow-hidden">
              <div className="relative h-52 w-full">
                <Image src={project.image} alt={project.title} fill className="object-cover" />
              </div>
              <div className="space-y-4 p-6">
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span key={tech} className="rounded-full border border-sky-400/20 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-200">{tech}</span>
                  ))}
                </div>
                <h3 className="text-xl font-semibold text-slate-100">{project.title}</h3>
                <p className="text-sm leading-7 text-slate-400">{project.description}</p>
                <div className="flex gap-3">
                  <Link href={project.github} target="_blank" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm transition hover:bg-white/20">
                    <Github size={16} /> GitHub
                  </Link>
                  <Link href={project.demo} target="_blank" className="inline-flex items-center gap-2 rounded-full bg-sky-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-sky-400">
                    Live Demo <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
