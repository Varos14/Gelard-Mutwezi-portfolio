'use client';

import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';

const Header = lazy(() => import('@/components/Header'));
const Hero = lazy(() => import('@/components/Hero'));
const About = lazy(() => import('@/components/About'));
const Experience = lazy(() => import('@/components/Experience'));
const Skills = lazy(() => import('@/components/Skills'));
const Projects = lazy(() => import('@/components/Projects'));
const Blog = lazy(() => import('@/components/Blog'));
const GitHubActivity = lazy(() => import('@/components/GitHubActivity'));
const ResumePreview = lazy(() => import('@/components/ResumePreview'));
const Testimonials = lazy(() => import('@/components/Testimonials'));
const Contact = lazy(() => import('@/components/Contact'));
const Footer = lazy(() => import('@/components/Footer'));

function SectionFallback() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center">
      <div className="w-6 h-6 border-2 border-[hsl(var(--accent)/0.3)] border-t-[hsl(var(--accent))] rounded-full animate-spin" />
    </div>
  );
}

const sectionVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function Home() {
  return (
    <main className="motion-container">
      <Suspense fallback={<div className="h-16" />}>
        <Header />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <Hero />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <About />
        </motion.div>
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <Experience />
        </motion.div>
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <Skills />
        </motion.div>
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <Projects />
        </motion.div>
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <Blog />
        </motion.div>
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <GitHubActivity />
        </motion.div>
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <ResumePreview />
        </motion.div>
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <Testimonials />
        </motion.div>
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <Contact />
        </motion.div>
      </Suspense>

      <Suspense fallback={<div className="h-32" />}>
        <Footer />
      </Suspense>
    </main>
  );
}
