'use client';

import { motion } from 'framer-motion';
import { Code2, ServerCog, Smartphone, Database, ShieldCheck, Network, Wrench } from 'lucide-react';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaPhp, FaPython, FaDocker, FaGitAlt, FaLinux } from 'react-icons/fa';
import { SiNextdotjs, SiTypescript, SiExpress, SiLaravel, SiFlutter, SiMysql, SiPostgresql, SiMongodb, SiKalilinux, SiBurpsuite, SiWireshark } from 'react-icons/si';

const skillGroups = [
  {
    title: 'Frontend',
    icon: Code2,
    items: [
      { name: 'HTML', icon: FaHtml5 },
      { name: 'CSS', icon: FaCss3Alt },
      { name: 'JavaScript', icon: FaJs },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'React', icon: FaReact },
      { name: 'Next.js', icon: SiNextdotjs },
    ],
  },
  {
    title: 'Backend',
    icon: ServerCog,
    items: [
      { name: 'Node.js', icon: FaNodeJs },
      { name: 'Express.js', icon: SiExpress },
      { name: 'Laravel', icon: SiLaravel },
      { name: 'PHP', icon: FaPhp },
      { name: 'Python', icon: FaPython },
    ],
  },
  {
    title: 'Mobile',
    icon: Smartphone,
    items: [{ name: 'Flutter', icon: SiFlutter }],
  },
  {
    title: 'Database',
    icon: Database,
    items: [
      { name: 'MySQL', icon: SiMysql },
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'MongoDB', icon: SiMongodb },
    ],
  },
  {
    title: 'Cyber Security',
    icon: ShieldCheck,
    items: [
      { name: 'Kali Linux', icon: SiKalilinux },
      { name: 'Nmap', icon: Network },
      { name: 'Burp Suite', icon: SiBurpsuite },
      { name: 'Wireshark', icon: SiWireshark },
    ],
  },
  {
    title: 'Networking',
    icon: Network,
    items: [{ name: 'Linux', icon: FaLinux }],
  },
  {
    title: 'Tools',
    icon: Wrench,
    items: [
      { name: 'Docker', icon: FaDocker },
      { name: 'Git', icon: FaGitAlt },
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="mb-12 space-y-4">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-400">Skills</p>
          <h2 className="section-title">A versatile toolset for modern products.</h2>
        </motion.div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;
            return (
              <motion.div key={group.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ delay: index * 0.05 }} className="glass p-7">
                <div className="mb-5 flex items-center gap-3">
                  <div className="rounded-2xl bg-sky-500/10 p-3 text-sky-400">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-100">{group.title}</h3>
                </div>
                <div className="space-y-3">
                  {group.items.map((skill) => {
                    const SkillIcon = skill.icon;
                    return (
                      <div key={skill.name} className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="text-sky-400"><SkillIcon size={18} /></div>
                          <span className="text-sm font-medium text-slate-200">{skill.name}</span>
                        </div>
                        <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-800">
                          <div className="h-full rounded-full bg-gradient-to-r from-sky-500 to-blue-500" style={{ width: `${85 + Math.min(group.items.length * 2, 10)}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
