'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Download,
  FileText,
  Briefcase,
  GraduationCap,
  Award,
  Mail,
  MapPin,
  ExternalLink,
  Code,
  Shield,
  Server,
  Layers,
} from 'lucide-react';

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'geraldvaros@gmail.com' },
  { icon: MapPin, label: 'Location', value: 'Uganda' },
  { icon: ExternalLink, label: 'GitHub', value: 'github.com/Varos14' },
];

const skillCategories = [
  {
    name: 'Frontend & Web',
    icon: Code,
    skills: ['Next.js 16', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    name: 'Backend & APIs',
    icon: Layers,
    skills: ['Node.js', 'Python', 'Supabase', 'Prisma', 'REST / tRPC'],
  },
  {
    name: 'DevOps & Cloud',
    icon: Server,
    skills: ['AWS Services', 'Docker', 'Terraform', 'CI/CD Pipelines', 'Linux Admin'],
  },
  {
    name: 'Security & Networks',
    icon: Shield,
    skills: ['CCNA Routing', 'CompTIA Security+', 'SIEM / Firewalls', 'Pentest Basics'],
  },
];

const experiences = [
  {
    role: 'IT Specialist & Fullstack Engineer',
    company: 'Independent Consultant / Freelance',
    period: '2024 — Present',
    description:
      'Designing end-to-end fullstack applications, secure cloud infrastructure, and automated deployment pipelines for SaaS startups and fintech clients.',
    bullets: [
      'Architected Next.js AI analytics dashboard delivering 10x query performance gains.',
      'Configured Zero-Trust cloud network topology reducing security incidents by 95%.',
      'Deployed Supabase & tRPC backend handling 99.9% uptime for multi-tenant SaaS.',
    ],
  },
  {
    role: 'Network & DevOps Engineer',
    company: 'Tech Solutions Uganda',
    period: '2022 — 2024',
    description:
      'Managed core enterprise networks, server virtualization, and automated security monitoring systems.',
    bullets: [
      'Maintained 50+ Linux servers and Cisco router infrastructure.',
      'Implemented automated CI/CD deployment pipelines using Docker and GitHub Actions.',
    ],
  },
];

const education = [
  {
    degree: 'BSc in Information Technology',
    institution: 'Victoria University',
    period: '2020 — 2024',
    details: 'Specialization in Software Engineering & Network Security.',
  },
];

const certifications = [
  'Cisco Certified Network Associate (CCNA)',
  'CompTIA Security+ Certified',
  'AWS Certified Solutions Architect (In Progress)',
];

export default function ResumePreview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="resume"
      ref={ref}
      className="section-container"
      style={{ background: 'hsl(var(--bg))' }}
    >
      <div className="container mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="gradient-title mb-4">Professional Resume</h2>
          <p className="text-[hsl(var(--fg-muted))] max-w-xl mx-auto">
            Executive summary of technical expertise, career history, and certifications
          </p>
          <div className="w-12 h-0.5 bg-gradient-to-r from-[hsl(var(--accent))] to-[hsl(var(--secondary))] mx-auto rounded-full mt-4" />
        </motion.div>

        <motion.div
          className="max-w-5xl mx-auto card-dark p-6 sm:p-10 shadow-2xl relative overflow-hidden"
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          {/* Top Bar with Download CTA */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-8 mb-8 border-b border-[hsl(var(--border))]">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[hsl(var(--accent)/0.1)] border border-[hsl(var(--accent)/0.2)] flex items-center justify-center flex-shrink-0">
                <FileText className="w-7 h-7 text-[hsl(var(--accent-light))]" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[hsl(var(--fg))]">
                  Gelard Mutwezi
                </h3>
                <p className="text-sm font-medium text-[hsl(var(--accent-light))] flex items-center gap-1.5 mt-0.5">
                  <Briefcase className="w-4 h-4" />
                  IT Specialist • Fullstack Developer • Security Engineer
                </p>
              </div>
            </div>

            <motion.a
              href="/GelardMutwezi-Resume.pdf"
              download="GelardMutwezi-Resume.pdf"
              className="btn-primary text-sm shadow-lg w-full sm:w-auto"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Download className="w-4 h-4" />
              Download Resume (PDF)
            </motion.a>
          </div>

          {/* 2-Column CV Grid */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Left Column (Sidebar) */}
            <div className="lg:col-span-4 space-y-8 lg:border-r lg:border-[hsl(var(--border))] lg:pr-8">
              {/* Contact Information */}
              <div>
                <h4 className="text-xs uppercase tracking-widest text-[hsl(var(--fg-muted))] font-bold mb-4 flex items-center gap-2">
                  Contact & Links
                </h4>
                <div className="space-y-3">
                  {contactInfo.map((item) => (
                    <div key={item.label} className="flex items-center gap-3 text-xs text-[hsl(var(--fg-muted))]">
                      <item.icon className="w-4 h-4 text-[hsl(var(--accent))]" />
                      <span className="text-[hsl(var(--fg))] font-medium">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills by Category */}
              <div>
                <h4 className="text-xs uppercase tracking-widest text-[hsl(var(--fg-muted))] font-bold mb-4">
                  Technical Expertise
                </h4>
                <div className="space-y-4">
                  {skillCategories.map((cat) => (
                    <div key={cat.name}>
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-[hsl(var(--fg))] mb-2">
                        <cat.icon className="w-3.5 h-3.5 text-[hsl(var(--accent-light))]" />
                        {cat.name}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {cat.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-1 text-[11px] font-medium rounded-md bg-[hsl(var(--bg))] border border-[hsl(var(--border))] text-[hsl(var(--fg-muted))]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div>
                <h4 className="text-xs uppercase tracking-widest text-[hsl(var(--fg-muted))] font-bold mb-4 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-[hsl(var(--accent))]" />
                  Education
                </h4>
                {education.map((edu) => (
                  <div key={edu.degree} className="space-y-1">
                    <p className="text-sm font-bold text-[hsl(var(--fg))]">{edu.degree}</p>
                    <p className="text-xs text-[hsl(var(--accent-light))]">{edu.institution} • {edu.period}</p>
                    <p className="text-xs text-[hsl(var(--fg-muted))] mt-1">{edu.details}</p>
                  </div>
                ))}
              </div>

              {/* Certifications */}
              <div>
                <h4 className="text-xs uppercase tracking-widest text-[hsl(var(--fg-muted))] font-bold mb-4 flex items-center gap-2">
                  <Award className="w-4 h-4 text-[hsl(var(--accent))]" />
                  Certifications
                </h4>
                <ul className="space-y-2">
                  {certifications.map((cert) => (
                    <li key={cert} className="text-xs text-[hsl(var(--fg-muted))] flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[hsl(var(--accent))] mt-1.5 flex-shrink-0" />
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column (Main Experience) */}
            <div className="lg:col-span-8 space-y-8">
              {/* Executive Summary */}
              <div>
                <h4 className="text-xs uppercase tracking-widest text-[hsl(var(--fg-muted))] font-bold mb-3">
                  Executive Summary
                </h4>
                <p className="text-sm text-[hsl(var(--fg-muted))] leading-relaxed">
                  Versatile IT Specialist and Fullstack Developer with expertise spanning web application engineering, cloud infrastructure automation, and network security. Proven track record in building high-performance Next.js web applications, managing secure Linux environments, and delivering production systems with 99.9% reliability.
                </p>
              </div>

              {/* Work Experience */}
              <div>
                <h4 className="text-xs uppercase tracking-widest text-[hsl(var(--fg-muted))] font-bold mb-6 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-[hsl(var(--accent))]" />
                  Professional Experience
                </h4>

                <div className="space-y-6">
                  {experiences.map((exp) => (
                    <div key={exp.role} className="relative pl-6 border-l-2 border-[hsl(var(--border))] group">
                      <div className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-[hsl(var(--bg-card))] border-2 border-[hsl(var(--accent))] group-hover:bg-[hsl(var(--accent))] transition-colors" />

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                        <h5 className="text-base font-bold text-[hsl(var(--fg))]">
                          {exp.role}
                        </h5>
                        <span className="text-xs font-mono text-[hsl(var(--accent-light))] bg-[hsl(var(--accent)/0.1)] px-2.5 py-0.5 rounded-full w-fit">
                          {exp.period}
                        </span>
                      </div>

                      <p className="text-xs font-semibold text-[hsl(var(--fg-muted))] mb-3">
                        {exp.company}
                      </p>

                      <p className="text-xs text-[hsl(var(--fg-muted))] mb-3 leading-relaxed">
                        {exp.description}
                      </p>

                      <ul className="space-y-1.5">
                        {exp.bullets.map((bullet, idx) => (
                          <li key={idx} className="text-xs text-[hsl(var(--fg-muted))] flex items-start gap-2">
                            <span className="text-[hsl(var(--accent))] mt-0.5">•</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Download CTA */}
          <div className="pt-8 mt-10 border-t border-[hsl(var(--border))] flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-[hsl(var(--fg-muted))]">
              Need a copy for your hiring pipeline? Download the formatted document.
            </p>
            <motion.a
              href="/GelardMutwezi-Resume.pdf"
              download="GelardMutwezi-Resume.pdf"
              className="btn-secondary text-sm w-full sm:w-auto"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Download className="w-4 h-4" />
              Download Resume (PDF)
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
