'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Zap, Shield, Rocket } from 'lucide-react';

const valueProps = [
  {
    icon: Zap,
    title: 'Speed',
    description: 'Rapid delivery with modern frameworks. Ship features fast without sacrificing code quality.',
    color: 'text-amber-400',
    bg: 'bg-amber-400/10',
    borderHover: 'hover:border-amber-400/30',
  },
  {
    icon: Shield,
    title: 'Security',
    description: 'Enterprise-grade security principles built in from day one. Solid foundation in network and infrastructure protection.',
    color: 'text-emerald-400',
    bg: 'bg-emerald-400/10',
    borderHover: 'hover:border-emerald-400/30',
  },
  {
    icon: Rocket,
    title: 'Scale',
    description: 'Architecture built for growth. Cloud-native deployments handling millions of requests.',
    color: 'text-sky-400',
    bg: 'bg-sky-400/10',
    borderHover: 'hover:border-sky-400/30',
  },
];

const skillsTags = [
  'Fullstack Development',
  'Network Security Fundamentals',
  'Cloud Infrastructure',
  'Linux Administration',
  'CI/CD Automation',
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="about"
      className="section-container"
      ref={ref}
      style={{ background: 'hsl(var(--bg))' }}
    >
      <div className="container mx-auto">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="gradient-title mb-4">About Me</h2>
          <div className="w-12 h-0.5 bg-gradient-to-r from-[hsl(var(--accent))] to-[hsl(var(--secondary))] mx-auto rounded-full" />
        </motion.div>

        {/* Bio Card */}
        <motion.div
          className="max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <div className="card-dark p-6 md:p-8">
            <div className="space-y-4 text-[hsl(var(--fg-muted))] leading-relaxed">
              <p className="text-xl md:text-2xl text-[hsl(var(--fg))] font-semibold leading-snug">
                I'm{' '}
                <span className="gradient-text">Gelard Mutwezi</span>, an IT
                Specialist blending modern web development with enterprise
                security expertise.
              </p>
              <p>
                Recent Information Technology graduate from Victoria University Kampala, Uganda. Passionate about bridging the gap between modern software development and enterprise IT infrastructure.
              </p>
              <p>
                Building production apps with Next.js, React 19, and Tailwind CSS.
                Strong foundation in networking, Linux, and cloud concepts. Currently shipping
                AI-powered dashboards and fullstack platforms deployed on Vercel.
              </p>
            </div>

            {/* Certifications */}
            <div className="mt-6 pt-6 border-t border-[hsl(var(--border))]">
              <p className="text-xs uppercase tracking-widest text-[hsl(var(--fg-muted))] mb-3 font-medium">
                Core Competencies
              </p>
              <div className="flex flex-wrap gap-2">
                {skillsTags.map((skill) => (
                  <motion.span
                    key={skill}
                    className="px-3 py-1.5 text-xs font-medium rounded-lg border border-[hsl(var(--border))] text-[hsl(var(--fg-muted))] hover:border-[hsl(var(--accent)/0.3)] hover:text-[hsl(var(--accent-light))] transition-all duration-200"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Value Props */}
        <div className="grid md:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {valueProps.map((prop, i) => (
            <motion.div
              key={prop.title}
              className={`card-dark p-6 ${prop.borderHover} transition-all duration-300`}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
            >
              <div
                className={`w-10 h-10 ${prop.bg} rounded-xl flex items-center justify-center mb-4`}
              >
                <prop.icon className={`w-5 h-5 ${prop.color}`} />
              </div>
              <h3 className="text-lg font-semibold text-[hsl(var(--fg))] mb-2">
                {prop.title}
              </h3>
              <p className="text-sm text-[hsl(var(--fg-muted))] leading-relaxed">
                {prop.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
