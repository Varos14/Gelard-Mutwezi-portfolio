'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { ExternalLink, Github, TrendingUp, ArrowUpRight } from 'lucide-react';
import { TechIcon } from './TechIcons';

const projects = [
  {
    title: 'AI Analytics Dashboard',
    description:
      'Real-time analytics dashboard with AI insights using Next.js 16, Vercel AI SDK, and TanStack Query. 10x faster queries with server-side rendering.',
    tech: ['Next.js', 'Vercel', 'TypeScript', 'Tailwind'],
    metric: '↑ 10x Query Speed',
    image: '/dashboard-mockup.png',
    github: 'https://github.com/Varos14/ai-dashboard',
    live: 'https://ai-dashboard.gelard.dev',
    color: 'from-violet-500/20 to-cyan-500/20',
  },
  {
    title: 'SaaS Project Manager',
    description:
      'Fullstack SaaS app with user auth, billing, tRPC API, and Supabase. Deployed on Vercel with 99.9% uptime and real-time collaboration.',
    tech: ['Next.js', 'Supabase', 'TypeScript', 'Prisma'],
    metric: '99.9% Uptime',
    image: '/saas-mockup.png',
    github: 'https://github.com/Varos14/project-manager',
    live: 'https://project-manager.gelard.dev',
    color: 'from-blue-500/20 to-indigo-500/20',
  },
  {
    title: 'Secure FinTech Network',
    description:
      'Multi-layer secure network architecture for fintech startup with AI threat detection. Reduced security incidents by 95%.',
    tech: ['AWS', 'Cisco', 'Linux', 'Python'],
    metric: '↓ 95% Incidents',
    image: '/monitoring-mockup.png',
    github: 'https://github.com/Varos14/fintech-network',
    live: '#',
    color: 'from-emerald-500/20 to-teal-500/20',
  },
  {
    title: 'E-commerce Admin Panel',
    description:
      'Production-ready admin dashboard with real-time inventory, order management, and analytics. Next.js App Router + Server Actions.',
    tech: ['Next.js', 'React', 'Prisma', 'TypeScript'],
    metric: '↑ 60% Performance',
    image: '/ecommerce-mockup.png',
    github: 'https://github.com/Varos14/ecom-admin',
    live: 'https://ecom-admin.gelard.dev',
    color: 'from-rose-500/20 to-pink-500/20',
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="projects"
      className="section-container"
      ref={ref}
      style={{ background: 'hsl(var(--bg-deep))' }}
    >
      <div className="container mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="gradient-title mb-4">Featured Projects</h2>
          <p className="text-[hsl(var(--fg-muted))] max-w-xl mx-auto">
            Production-ready apps and enterprise solutions with real impact metrics
          </p>
          <div className="w-12 h-0.5 bg-gradient-to-r from-[hsl(var(--accent))] to-[hsl(var(--secondary))] mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-5 max-w-5xl mx-auto">
          {projects.map((project, i) => (
            <motion.article
              key={project.title}
              className="card-dark overflow-hidden group"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
            >
              {/* Project image */}
              <div
                className={`relative h-44 overflow-hidden bg-gradient-to-br ${project.color}`}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                {/* Metric badge */}
                <div className="absolute top-3 right-3 px-2.5 py-1 bg-black/60 backdrop-blur-sm rounded-lg text-xs font-semibold text-emerald-400 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  {project.metric}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-lg font-semibold text-[hsl(var(--fg))] mb-2 group-hover:text-[hsl(var(--accent-light))] transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-[hsl(var(--fg-muted))] mb-4 line-clamp-2 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center gap-1 px-2 py-1 text-[10px] font-medium rounded-md bg-[hsl(var(--bg))] text-[hsl(var(--fg-muted))] border border-[hsl(var(--border))]"
                    >
                      <TechIcon name={t} size={12} />
                      {t}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 pt-4 border-t border-[hsl(var(--border))]">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost text-xs"
                  >
                    <Github className="w-3.5 h-3.5" />
                    Code
                  </a>
                  {project.live !== '#' && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost text-xs"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Live Demo
                    </a>
                  )}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto btn-ghost text-xs text-[hsl(var(--accent-light))]"
                  >
                    View Details
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
