'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, Mail, Heart } from 'lucide-react';

const socialLinks = [
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Github, href: 'https://github.com/Varos14', label: 'GitHub' },
  { icon: Twitter, href: 'https://x.com/GeraldVaros', label: 'Twitter' },
  { icon: Mail, href: 'mailto:geraldvaros@gmail.com', label: 'Email' },
];

const quickLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer
      className="py-12 border-t border-[hsl(var(--border))]"
      style={{ background: 'hsl(var(--bg-deep))' }}
    >
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-bold gradient-text mb-3">
              Gelard Mutwezi
            </h3>
            <p className="text-sm text-[hsl(var(--fg-muted))] leading-relaxed max-w-xs">
              IT Specialist & Fullstack Developer. Building secure, scalable
              solutions for modern businesses.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-[hsl(var(--fg-muted))] font-semibold mb-3">
              Navigation
            </h4>
            <ul className="space-y-1.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-[hsl(var(--fg-muted))] hover:text-[hsl(var(--accent-light))] transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-[hsl(var(--fg-muted))] font-semibold mb-3">
              Connect
            </h4>
            <div className="flex gap-2">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={
                    social.href.startsWith('http')
                      ? 'noopener noreferrer'
                      : undefined
                  }
                  aria-label={social.label}
                  className="w-9 h-9 rounded-lg border border-[hsl(var(--border))] flex items-center justify-center text-[hsl(var(--fg-muted))] hover:text-[hsl(var(--accent-light))] hover:border-[hsl(var(--accent)/0.3)] transition-all duration-200"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="section-divider mb-6" />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-[hsl(var(--fg-muted))]">
          <p>© {new Date().getFullYear()} Gelard Mutwezi. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with
            <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />
            using Next.js & Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
}
