'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ExternalLink, GitBranch, Star, Activity } from 'lucide-react';

// CSS-based contribution graph (placeholder data)
const generateContributions = () => {
  const weeks = 20;
  const days = 7;
  const data: number[][] = [];
  for (let w = 0; w < weeks; w++) {
    const week: number[] = [];
    for (let d = 0; d < days; d++) {
      // Deterministic placeholder data to prevent hydration errors
      const val = (w * 17 + d * 31) % 100;
      if (val < 30) week.push(0);
      else if (val < 55) week.push(1);
      else if (val < 75) week.push(2);
      else if (val < 90) week.push(3);
      else week.push(4);
    }
    data.push(week);
  }
  return data;
};

const contributions = generateContributions();

const levelColors: Record<number, string> = {
  0: 'bg-[hsl(var(--border))]',
  1: 'bg-[hsl(var(--accent)/0.2)]',
  2: 'bg-[hsl(var(--accent)/0.4)]',
  3: 'bg-[hsl(var(--accent)/0.65)]',
  4: 'bg-[hsl(var(--accent)/0.9)]',
};

const stats = [
  { icon: Activity, label: 'Contributions (2026)', value: '847+' },
  { icon: GitBranch, label: 'Public Repos', value: '32' },
  { icon: Star, label: 'Longest Streak', value: '45 days' },
];

export default function GitHubActivity() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      ref={ref}
      className="section-container"
      style={{ background: 'hsl(var(--bg-deep))' }}
    >
      <div className="container mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="gradient-title mb-4">GitHub Activity</h2>
          <p className="text-[hsl(var(--fg-muted))] max-w-xl mx-auto">
            Consistent contributions, active open-source involvement
          </p>
          <div className="w-12 h-0.5 bg-gradient-to-r from-[hsl(var(--accent))] to-[hsl(var(--secondary))] mx-auto rounded-full mt-4" />
        </motion.div>

        <motion.div
          className="max-w-3xl mx-auto card-dark p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          {/* Contribution Graph */}
          <div className="mb-6 overflow-x-auto">
            <div className="flex gap-[3px] min-w-fit justify-center">
              {contributions.map((week, wi) => (
                <div key={wi} className="flex flex-col gap-[3px]">
                  {week.map((level, di) => (
                    <motion.div
                      key={`${wi}-${di}`}
                      className={`w-3 h-3 rounded-sm ${levelColors[level]}`}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{
                        delay: 0.2 + wi * 0.02 + di * 0.005,
                        duration: 0.2,
                      }}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center gap-1.5 mb-6 text-[10px] text-[hsl(var(--fg-muted))]">
            <span>Less</span>
            {[0, 1, 2, 3, 4].map((l) => (
              <div key={l} className={`w-3 h-3 rounded-sm ${levelColors[l]}`} />
            ))}
            <span>More</span>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 pt-5 border-t border-[hsl(var(--border))]">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-lg font-bold font-mono text-[hsl(var(--fg))]">
                  {stat.value}
                </div>
                <div className="text-[11px] text-[hsl(var(--fg-muted))]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-5 pt-5 border-t border-[hsl(var(--border))]">
            <a
              href="https://github.com/Varos14"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost inline-flex text-xs text-[hsl(var(--accent-light))]"
            >
              View Full Profile on GitHub
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
