'use client';

import { useTheme } from '@/context/ThemeContext';
import { Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';

interface ToggleProps {
  className?: string;
}

export function ModeToggle({ className = '' }: ToggleProps) {
  const { theme, setTheme, resolvedTheme } = useTheme();

  return (
    <motion.button
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      className={`p-2.5 rounded-xl bg-transparent hover:bg-[hsl(var(--bg-card-hover))] border border-[hsl(var(--border))] transition-all duration-300 w-10 h-10 flex items-center justify-center ${className}`}
      whileTap={{ scale: 0.9 }}
      whileHover={{ scale: 1.05 }}
      aria-label="Toggle theme"
    >
      <motion.div
        key={resolvedTheme}
        initial={{ rotate: -90, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        exit={{ rotate: 90, opacity: 0 }}
        transition={{ duration: 0.2 }}
      >
        {resolvedTheme === 'dark' ? (
          <Sun className="h-4 w-4 text-amber-400" />
        ) : (
          <Moon className="h-4 w-4 text-[hsl(var(--fg))]" />
        )}
      </motion.div>
    </motion.button>
  );
}
