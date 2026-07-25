'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';

const experiences = [
  {
    role: 'BSc Information Technology',
    company: 'Victoria University Kampala, Uganda',
    period: '2022 — 2026',
    type: 'Education',
    bullets: [
      'Comprehensive coursework in Data Structures, Algorithms, and Web Development',
      'Specialized focus on Network Security, Cloud Computing, and DBMS',
      'Developed multiple full-stack applications and secure network topologies as capstone projects',
    ],
    tech: ['Computer Science', 'Networking', 'Software Engineering'],
    current: true,
  },
  {
    role: 'Fullstack Developer (Freelance / Projects)',
    company: 'Independent Projects',
    period: '2023 — Present',
    type: 'Project',
    bullets: [
      'Architected a real-time AI Analytics dashboard using Next.js Server Components',
      'Built a comprehensive SaaS management platform with Supabase and Prisma',
      'Designed simulated multi-layer secure network topologies and automated threat detection scripts',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'Node.js'],
    current: false,
  },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="experience"
      className="section-container"
      ref={ref}
      style={{ background: 'hsl(var(--bg-deep))' }}
    >
      <div className="container mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="gradient-title mb-4">Education & Experience</h2>
          <p className="text-[hsl(var(--fg-muted))] max-w-xl mx-auto">
            A solid academic foundation combined with practical, project-based engineering experience.
          </p>
          <div className="w-12 h-0.5 bg-gradient-to-r from-[hsl(var(--accent))] to-[hsl(var(--secondary))] mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto relative">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-[hsl(var(--accent)/0.5)] via-[hsl(var(--border))] to-transparent" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                className="relative pl-8 md:pl-20"
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.1 + i * 0.15, duration: 0.5 }}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-8 top-6 -translate-x-1/2">
                  <div
                    className={`w-3 h-3 rounded-full border-2 ${
                      exp.current
                        ? 'bg-[hsl(var(--accent))] border-[hsl(var(--accent))] shadow-[0_0_10px_hsl(var(--accent)/0.5)]'
                        : 'bg-[hsl(var(--bg))] border-[hsl(var(--border))]'
                    }`}
                  />
                </div>

                {/* Card */}
                <motion.div
                  className="card-dark p-6"
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-[hsl(var(--fg))]">
                        {exp.role}
                      </h3>
                      <p className="text-sm text-[hsl(var(--accent-light))] font-medium flex items-center gap-1.5">
                        <Briefcase className="w-3.5 h-3.5" />
                        {exp.company}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-[hsl(var(--fg-muted))]">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.period}
                      {exp.current && (
                        <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 rounded-full text-[10px] font-semibold uppercase">
                          Current
                        </span>
                      )}
                    </div>
                  </div>

                  <ul className="space-y-2 mb-4">
                    {exp.bullets.map((bullet, j) => (
                      <li
                        key={j}
                        className="text-sm text-[hsl(var(--fg-muted))] flex items-start gap-2"
                      >
                        <span className="w-1 h-1 bg-[hsl(var(--accent)/0.5)] rounded-full mt-2 flex-shrink-0" />
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 text-[10px] font-medium rounded-md bg-[hsl(var(--accent)/0.08)] text-[hsl(var(--accent-light))] border border-[hsl(var(--accent)/0.15)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
