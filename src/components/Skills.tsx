'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { TechIcon } from './TechIcons';

type Category = 'all' | 'frontend' | 'backend' | 'devops' | 'security';

interface Skill {
  name: string;
  category: Category;
  years: string;
  iconName: string;
}

const skills: Skill[] = [
  { name: 'Next.js', category: 'frontend', years: '4y', iconName: 'Next.js' },
  { name: 'React', category: 'frontend', years: '5y', iconName: 'React' },
  { name: 'TypeScript', category: 'frontend', years: '4y', iconName: 'TypeScript' },
  { name: 'Tailwind CSS', category: 'frontend', years: '3y', iconName: 'Tailwind CSS' },
  { name: 'Framer Motion', category: 'frontend', years: '2y', iconName: 'Framer Motion' },
  { name: 'Node.js', category: 'backend', years: '4y', iconName: 'Node.js' },
  { name: 'Python', category: 'backend', years: '3y', iconName: 'Python' },
  { name: 'Supabase', category: 'backend', years: '2y', iconName: 'Supabase' },
  { name: 'Prisma', category: 'backend', years: '2y', iconName: 'Prisma' },
  { name: 'AWS', category: 'devops', years: '3y', iconName: 'AWS' },
  { name: 'Docker', category: 'devops', years: '3y', iconName: 'Docker' },
  { name: 'Vercel', category: 'devops', years: '4y', iconName: 'Vercel' },
  { name: 'Terraform', category: 'devops', years: '2y', iconName: 'Terraform' },
  { name: 'GitHub Actions', category: 'devops', years: '3y', iconName: 'GitHub Actions' },
  { name: 'Linux', category: 'security', years: '5y', iconName: 'Linux' },
  { name: 'Cisco', category: 'security', years: '3y', iconName: 'Cisco' },
];

const categories: { label: string; value: Category }[] = [
  { label: 'All', value: 'all' },
  { label: 'Frontend', value: 'frontend' },
  { label: 'Backend', value: 'backend' },
  { label: 'DevOps', value: 'devops' },
  { label: 'Security', value: 'security' },
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [active, setActive] = useState<Category>('all');

  const filtered = active === 'all' ? skills : skills.filter((s) => s.category === active);

  return (
    <section
      id="skills"
      className="section-container"
      ref={ref}
      style={{ background: 'hsl(var(--bg))' }}
    >
      <div className="container mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="gradient-title mb-4">Technical Skills</h2>
          <p className="text-[hsl(var(--fg-muted))] max-w-xl mx-auto">
            Modern fullstack technologies meets enterprise IT security & DevOps
          </p>
          <div className="w-12 h-0.5 bg-gradient-to-r from-[hsl(var(--accent))] to-[hsl(var(--secondary))] mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          className="flex flex-wrap justify-center gap-2 mb-10"
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.4 }}
        >
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActive(cat.value)}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                active === cat.value
                  ? 'bg-[hsl(var(--accent)/0.15)] text-[hsl(var(--accent-light))] border border-[hsl(var(--accent)/0.3)]'
                  : 'text-[hsl(var(--fg-muted))] border border-[hsl(var(--border))] hover:border-[hsl(var(--border-hover))] hover:text-[hsl(var(--fg))]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 max-w-4xl mx-auto"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((skill) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                className="card-dark flex flex-col items-center text-center py-5 px-3 group"
                whileHover={{ y: -4 }}
              >
                <div className="w-10 h-10 flex items-center justify-center mb-3 text-[hsl(var(--fg-muted))] group-hover:text-[hsl(var(--accent-light))] transition-colors duration-200">
                  <TechIcon name={skill.iconName} size={28} />
                </div>
                <span className="text-sm font-medium text-[hsl(var(--fg))] mb-1">
                  {skill.name}
                </span>
                <span className="text-[10px] font-mono text-[hsl(var(--fg-muted))]">
                  {skill.years}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
