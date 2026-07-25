'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    quote:
      "Gelard's fullstack expertise transformed our MVP into a production-ready SaaS platform. Lightning-fast delivery with impeccable code quality.",
    author: 'Sarah Johnson',
    role: 'CTO',
    company: 'PaySecure',
    rating: 5,
  },
  {
    quote:
      'Outstanding DevOps and security implementation. Our infrastructure went from fragile to bulletproof. Highly recommend for any scale-up.',
    author: 'Michael Chen',
    role: 'VP Engineering',
    company: 'CloudScale Inc',
    rating: 5,
  },
  {
    quote:
      'Next.js wizard! Built our AI analytics dashboard from scratch in record time. The performance optimizations were next-level.',
    author: 'Emily Rodriguez',
    role: 'Product Lead',
    company: 'DataInsight AI',
    rating: 5,
  },
  {
    quote:
      'Gelard delivered a secure, scalable network architecture that handles millions of transactions. His security expertise is unmatched.',
    author: 'David Park',
    role: 'Head of IT',
    company: 'FinServe Global',
    rating: 5,
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const prev = () =>
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  return (
    <section
      id="testimonials"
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
          <h2 className="gradient-title mb-4">Trusted by Leaders</h2>
          <p className="text-[hsl(var(--fg-muted))] max-w-xl mx-auto">
            What colleagues and clients say about working with me
          </p>
          <div className="w-12 h-0.5 bg-gradient-to-r from-[hsl(var(--accent))] to-[hsl(var(--secondary))] mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Carousel */}
        <motion.div
          className="max-w-2xl mx-auto relative"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <div className="card-dark p-8 md:p-10 text-center min-h-[280px] flex flex-col items-center justify-center relative overflow-hidden">
            {/* Quote icon */}
            <Quote className="w-8 h-8 text-[hsl(var(--accent)/0.2)] mb-4" />

            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                {/* Stars */}
                <div className="flex justify-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < testimonials[current].rating
                          ? 'text-amber-400 fill-amber-400'
                          : 'text-[hsl(var(--border))]'
                      }`}
                    />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-lg md:text-xl text-[hsl(var(--fg))] leading-relaxed font-light italic">
                  &ldquo;{testimonials[current].quote}&rdquo;
                </blockquote>

                {/* Author */}
                <div>
                  <div className="text-sm font-semibold text-[hsl(var(--fg))]">
                    {testimonials[current].author}
                  </div>
                  <div className="text-xs text-[hsl(var(--fg-muted))]">
                    {testimonials[current].role},{' '}
                    <span className="text-[hsl(var(--accent-light))]">
                      {testimonials[current].company}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={prev}
              className="p-2 rounded-lg border border-[hsl(var(--border))] text-[hsl(var(--fg-muted))] hover:text-[hsl(var(--fg))] hover:border-[hsl(var(--border-hover))] transition-all"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Dots */}
            <div className="flex gap-1.5">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === current
                      ? 'bg-[hsl(var(--accent))] w-6'
                      : 'bg-[hsl(var(--border))] hover:bg-[hsl(var(--border-hover))]'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="p-2 rounded-lg border border-[hsl(var(--border))] text-[hsl(var(--fg-muted))] hover:text-[hsl(var(--fg))] hover:border-[hsl(var(--border-hover))] transition-all"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
