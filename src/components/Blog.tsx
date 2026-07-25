'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, Clock, BookOpen } from 'lucide-react';

const articles = [
  {
    title: 'Building Scalable Next.js Apps with Server Actions',
    excerpt:
      'How I migrated from traditional API routes to Server Actions in Next.js 16, reducing boilerplate by 40% and improving type safety across the stack.',
    date: 'Jul 2026',
    readTime: '8 min read',
    category: 'Engineering',
    link: '#',
  },
  {
    title: 'Zero-Trust Network Architecture for Startups',
    excerpt:
      'A practical guide to implementing zero-trust security in small teams — because enterprise-grade security shouldn\'t require an enterprise budget.',
    date: 'Jun 2026',
    readTime: '12 min read',
    category: 'Security',
    link: '#',
  },
  {
    title: 'From CCNA to Cloud: My IT Certification Journey',
    excerpt:
      'Lessons learned from earning CCNA, AWS Solutions Architect, and CompTIA Security+ — and how each certification changed my career trajectory.',
    date: 'May 2026',
    readTime: '6 min read',
    category: 'Career',
    link: '#',
  },
];

export default function Blog() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="blog"
      className="section-container"
      ref={ref}
      style={{ background: 'hsl(var(--bg))' }}
    >
      <div className="container mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="gradient-title mb-4">Writing & Thoughts</h2>
          <p className="text-[hsl(var(--fg-muted))] max-w-xl mx-auto">
            Sharing what I learn about fullstack development, security, and the
            modern web
          </p>
          <div className="w-12 h-0.5 bg-gradient-to-r from-[hsl(var(--accent))] to-[hsl(var(--secondary))] mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Articles */}
        <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {articles.map((article, i) => (
            <motion.a
              key={article.title}
              href={article.link}
              className="card-dark group block"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
            >
              <div className="p-5">
                {/* Category + meta */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[hsl(var(--accent-light))] bg-[hsl(var(--accent)/0.1)] px-2 py-0.5 rounded">
                    {article.category}
                  </span>
                  <span className="text-[10px] text-[hsl(var(--fg-muted))]">
                    {article.date}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-base font-semibold text-[hsl(var(--fg))] mb-2 group-hover:text-[hsl(var(--accent-light))] transition-colors leading-snug">
                  {article.title}
                </h3>

                {/* Excerpt */}
                <p className="text-sm text-[hsl(var(--fg-muted))] line-clamp-3 mb-4 leading-relaxed">
                  {article.excerpt}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-[hsl(var(--border))]">
                  <span className="flex items-center gap-1 text-[11px] text-[hsl(var(--fg-muted))]">
                    <Clock className="w-3 h-3" />
                    {article.readTime}
                  </span>
                  <span className="flex items-center gap-1 text-xs font-medium text-[hsl(var(--accent-light))] group-hover:gap-2 transition-all">
                    Read
                    <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
