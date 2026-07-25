'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { ArrowDown, Download, ShieldCheck, Code } from 'lucide-react';

export default function Hero() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [countedStats, setCountedStats] = useState({ years: 0, projects: 0, clients: 0 });

  useEffect(() => {
    if (!isInView) return;
    setTimeout(() => setCountedStats({ years: 5, projects: 50, clients: 30 }), 500);
  }, [isInView]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden py-16"
      style={{ background: 'hsl(var(--bg-deep))' }}
    >
      {/* Mesh gradient background */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="mesh-orb w-[500px] h-[500px] -top-40 -right-40 animate-mesh"
          style={{ background: 'hsl(var(--accent) / 0.2)' }}
        />
        <div
          className="mesh-orb w-[400px] h-[400px] -bottom-40 -left-40 animate-mesh animation-delay-2000"
          style={{ background: 'hsl(var(--secondary) / 0.15)' }}
        />
        <div
          className="mesh-orb w-[300px] h-[300px] top-1/3 left-1/3 animate-mesh animation-delay-4000"
          style={{ background: 'hsl(var(--accent) / 0.1)' }}
        />
      </div>

      {/* Dot grid overlay */}
      <div className="absolute inset-0 dot-grid opacity-40" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left: Content */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          >


            {/* Headline */}
            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <span className="text-[hsl(var(--fg))]">Building products</span>
              <br />
              <span className="text-[hsl(var(--fg))]">that </span>
              <span className="gradient-text">ship.</span>
              <br />
              <span className="text-[hsl(var(--fg-muted))]">Securing systems</span>
              <br />
              <span className="text-[hsl(var(--fg-muted))]">that </span>
              <span className="gradient-text">last.</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              className="text-lg text-[hsl(var(--fg-muted))] max-w-lg mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.45, duration: 0.6 }}
            >
              IT Specialist • Fullstack Developer • DevOps & Security Engineer.
              Crafting scalable Next.js apps and bullet-proof infrastructure.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.55, duration: 0.6 }}
            >
              <motion.a
                href="#projects"
                className="btn-primary"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                View My Work
                <ArrowDown className="w-4 h-4" />
              </motion.a>
              <motion.a
                href="/GelardMutwezi-Resume.pdf"
                download="GelardMutwezi-Resume.pdf"
                className="btn-secondary"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Download className="w-4 h-4" />
                Download Resume (PDF)
              </motion.a>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="stats-grid mt-12"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.65, duration: 0.6 }}
            >
              {[
                { value: countedStats.years, suffix: '+', label: 'Years Experience' },
                { value: countedStats.projects, suffix: '+', label: 'Projects Shipped' },
                { value: countedStats.clients, suffix: '+', label: 'Happy Clients' },
              ].map((stat, i) => (
                <div key={i} className="stat-card">
                  <div className="text-2xl font-bold text-[hsl(var(--fg))] font-mono">
                    {stat.value}
                    {stat.suffix}
                  </div>
                  <div className="text-xs text-[hsl(var(--fg-muted))] mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Image showcase frame */}
          <motion.div
            className="lg:col-span-5 flex justify-center"
            initial={{ opacity: 0, scale: 0.95, x: 20 }}
            animate={isInView ? { opacity: 1, scale: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.7 }}
          >
            <div className="relative w-full max-w-md">
              {/* Outer decorative glowing ring */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-[hsl(var(--accent))] to-[hsl(var(--secondary))] rounded-3xl blur-md opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse-glow" />

              {/* Main image container */}
              <div className="relative rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--bg-card))] overflow-hidden shadow-2xl">
                <div className="relative aspect-[4/5] w-full">
                  <Image
                    src="/gelard-mutwezi-portrait.png"
                    alt="Gelard Mutwezi"
                    fill
                    className="object-cover object-top"
                    priority
                  />
                  {/* Bottom overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--bg-card))] via-transparent to-transparent opacity-80" />
                </div>

                {/* Floating highlight badges */}
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[hsl(var(--bg-card)/0.9)] backdrop-blur-md border border-[hsl(var(--border))] text-xs font-semibold text-[hsl(var(--fg))] shadow-lg">
                    <Code className="w-3.5 h-3.5 text-[hsl(var(--accent))]" />
                    Fullstack Dev
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[hsl(var(--bg-card)/0.9)] backdrop-blur-md border border-[hsl(var(--border))] text-xs font-semibold text-[hsl(var(--fg))] shadow-lg">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                    DevOps
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
