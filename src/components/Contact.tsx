'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Linkedin, Github, Twitter } from 'lucide-react';

const socialLinks = [
  { icon: Linkedin, href: '#', label: 'LinkedIn', color: 'hover:text-blue-400' },
  { icon: Github, href: 'https://github.com/Varos14', label: 'GitHub', color: 'hover:text-white' },
  { icon: Twitter, href: 'https://x.com/GeraldVaros', label: 'X / Twitter', color: 'hover:text-sky-400' },
];

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 3000);
    }, 1500);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section
      id="contact"
      className="section-container relative overflow-hidden"
      ref={ref}
      style={{
        background: 'hsl(var(--bg-deep))',
      }}
    >
      {/* Background orbs */}
      <div className="mesh-orb w-[400px] h-[400px] top-0 left-1/4 animate-mesh" style={{ background: 'hsl(var(--accent) / 0.1)' }} />
      <div className="mesh-orb w-[300px] h-[300px] bottom-0 right-1/4 animate-mesh animation-delay-2000" style={{ background: 'hsl(var(--secondary) / 0.08)' }} />

      <div className="container mx-auto relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="gradient-title mb-4">
            Get In Touch
          </h2>
          <p className="text-[hsl(var(--fg-muted))] max-w-xl mx-auto">
            Interested in collaborating or have a project in mind? I'm always
            open to discussing new opportunities.
          </p>
          <div className="w-12 h-0.5 bg-gradient-to-r from-[hsl(var(--accent))] to-[hsl(var(--secondary))] mx-auto rounded-full mt-4" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Left: Contact Info */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <div className="card-dark p-6">
              <h3 className="text-lg font-semibold text-[hsl(var(--fg))] mb-6">
                Let's Connect
              </h3>

              <div className="space-y-5">
                {[
                  {
                    icon: Mail,
                    label: 'Email',
                    value: 'geraldvaros@gmail.com',
                    color: 'text-violet-400',
                    bg: 'bg-violet-400/10',
                  },
                  {
                    icon: Phone,
                    label: 'Phone',
                    value: '+256772676944',
                    color: 'text-emerald-400',
                    bg: 'bg-emerald-400/10',
                  },
                  {
                    icon: MapPin,
                    label: 'Location',
                    value: 'Uganda',
                    color: 'text-sky-400',
                    bg: 'bg-sky-400/10',
                  },
                ].map((info) => (
                  <div
                    key={info.label}
                    className="flex items-center gap-3 group"
                  >
                    <div
                      className={`w-10 h-10 ${info.bg} rounded-xl flex items-center justify-center flex-shrink-0`}
                    >
                      <info.icon className={`w-4 h-4 ${info.color}`} />
                    </div>
                    <div>
                      <p className="text-[11px] text-[hsl(var(--fg-muted))] uppercase tracking-wider">
                        {info.label}
                      </p>
                      <p className="text-sm text-[hsl(var(--fg))] font-medium">
                        {info.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Social links */}
              <div className="mt-6 pt-6 border-t border-[hsl(var(--border))]">
                <p className="text-[11px] text-[hsl(var(--fg-muted))] uppercase tracking-wider mb-3">
                  Follow me
                </p>
                <div className="flex gap-2">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className={`w-10 h-10 rounded-xl border border-[hsl(var(--border))] flex items-center justify-center text-[hsl(var(--fg-muted))] ${social.color} hover:border-[hsl(var(--border-hover))] transition-all duration-200`}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <social.icon className="w-4 h-4" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <form
              className="card-dark p-6 space-y-4"
              onSubmit={handleSubmit}
            >
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-[11px] text-[hsl(var(--fg-muted))] uppercase tracking-wider mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Your name"
                    className="w-full px-4 py-2.5 bg-[hsl(var(--bg))] border border-[hsl(var(--border))] rounded-lg text-[hsl(var(--fg))] text-sm placeholder-[hsl(var(--fg-muted)/0.5)] focus:outline-none focus:border-[hsl(var(--accent)/0.5)] focus:ring-1 focus:ring-[hsl(var(--accent)/0.3)] transition-all"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-[11px] text-[hsl(var(--fg-muted))] uppercase tracking-wider mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="your@email.com"
                    className="w-full px-4 py-2.5 bg-[hsl(var(--bg))] border border-[hsl(var(--border))] rounded-lg text-[hsl(var(--fg))] text-sm placeholder-[hsl(var(--fg-muted)/0.5)] focus:outline-none focus:border-[hsl(var(--accent)/0.5)] focus:ring-1 focus:ring-[hsl(var(--accent)/0.3)] transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-[11px] text-[hsl(var(--fg-muted))] uppercase tracking-wider mb-1.5"
                >
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  placeholder="What's this about?"
                  className="w-full px-4 py-2.5 bg-[hsl(var(--bg))] border border-[hsl(var(--border))] rounded-lg text-[hsl(var(--fg))] text-sm placeholder-[hsl(var(--fg-muted)/0.5)] focus:outline-none focus:border-[hsl(var(--accent)/0.5)] focus:ring-1 focus:ring-[hsl(var(--accent)/0.3)] transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-[11px] text-[hsl(var(--fg-muted))] uppercase tracking-wider mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  required
                  placeholder="Tell me about your project..."
                  className="w-full px-4 py-2.5 bg-[hsl(var(--bg))] border border-[hsl(var(--border))] rounded-lg text-[hsl(var(--fg))] text-sm placeholder-[hsl(var(--fg-muted)/0.5)] focus:outline-none focus:border-[hsl(var(--accent)/0.5)] focus:ring-1 focus:ring-[hsl(var(--accent)/0.3)] transition-all resize-none"
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-primary text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Sending...
                  </span>
                ) : submitted ? (
                  <span className="text-emerald-300">✓ Sent Successfully!</span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Send className="w-4 h-4" />
                    Send Message
                  </span>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
