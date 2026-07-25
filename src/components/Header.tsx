'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Menu, X } from 'lucide-react';

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Detect active section
      const sections = navItems.map((item) => item.href.replace('#', ''));
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
    >
      <div
        className={`transition-all duration-500 ${
          scrolled
            ? 'bg-[hsl(var(--bg)/0.85)] backdrop-blur-xl border-b border-[hsl(var(--border))]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <nav className="container mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
            <Link
              href="/"
              className="text-xl font-bold gradient-text tracking-tight"
            >
              GM<span className="text-[hsl(var(--fg-muted))]">.</span>
            </Link>
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.replace('#', '');
              return (
                <motion.a
                  key={item.href}
                  href={item.href}
                  className={`relative px-3.5 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                    isActive
                      ? 'text-[hsl(var(--fg))]'
                      : 'text-[hsl(var(--fg-muted))] hover:text-[hsl(var(--fg))]'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute inset-0 bg-[hsl(var(--accent)/0.1)] border border-[hsl(var(--accent)/0.2)] rounded-lg -z-10"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                    />
                  )}
                </motion.a>
              );
            })}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2">
            <motion.a
              href="https://github.com/Varos14"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex p-2.5 text-[hsl(var(--fg-muted))] hover:text-[hsl(var(--fg))] rounded-lg hover:bg-[hsl(var(--bg-card))] transition-all duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="GitHub"
            >
              <Github className="w-[18px] h-[18px]" />
            </motion.a>

            <motion.a
              href="#contact"
              className="hidden lg:inline-flex items-center px-4 py-2 text-sm font-semibold rounded-lg border border-[hsl(var(--accent)/0.5)] text-[hsl(var(--accent-light))] hover:bg-[hsl(var(--accent)/0.1)] transition-all duration-200"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Hire Me
            </motion.a>

            {/* Mobile menu button */}
            <motion.button
              className="lg:hidden p-2.5 rounded-lg text-[hsl(var(--fg-muted))] hover:text-[hsl(var(--fg))] hover:bg-[hsl(var(--bg-card))] transition-all"
              onClick={() => setIsOpen(!isOpen)}
              whileTap={{ scale: 0.95 }}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </motion.button>
          </div>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="lg:hidden border-t border-[hsl(var(--border))]"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="bg-[hsl(var(--bg)/0.95)] backdrop-blur-xl px-6 py-4 space-y-1">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    className="block py-3 px-4 text-base font-medium text-[hsl(var(--fg-muted))] hover:text-[hsl(var(--fg))] hover:bg-[hsl(var(--bg-card))] rounded-lg transition-all"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </motion.a>
                ))}
                <motion.div
                  className="pt-3 border-t border-[hsl(var(--border))] flex gap-3"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <a
                    href="https://github.com/Varos14"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-lg bg-[hsl(var(--bg-card))] text-[hsl(var(--fg-muted))] hover:text-[hsl(var(--fg))]"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href="#contact"
                    className="flex-1 btn-primary text-center text-sm"
                    onClick={() => setIsOpen(false)}
                  >
                    Hire Me
                  </a>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
