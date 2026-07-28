import React from 'react';
import { motion } from 'framer-motion';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference';
import type { Education } from '../../data/portfolio';

interface EducationCardProps {
  education: Education;
  index: number;
}

export const EducationCard: React.FC<EducationCardProps> = ({ education, index }) => {
  const preferReducedMotion = useReducedMotionPreference();
  const isFeatured = education.featured;

  const duration =
    education.startYear && education.endYear
      ? `${education.startYear} — ${education.endYear}`
      : education.year || '';

  return (
    <motion.div
      initial={preferReducedMotion ? {} : { opacity: 0, y: 24 }}
      whileInView={preferReducedMotion ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={preferReducedMotion ? {} : { duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: index * 0.08 }}
      className={`relative rounded-lg border p-6 md:p-8 ${
        isFeatured
          ? 'border-[var(--color-surface-raised)] bg-[var(--color-surface-base)]'
          : 'border-[var(--color-surface-muted)] bg-[var(--color-surface-base)]'
      }`}
    >
      {isFeatured && (
        <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium uppercase tracking-wider bg-[var(--color-surface-muted)] text-[var(--color-text-tertiary)] border border-[var(--color-surface-raised)] mb-4">
          Featured
        </span>
      )}

      <p className="text-xs font-medium text-[var(--color-text-tertiary)] tracking-widest uppercase mb-3">
        {duration}
      </p>

      <h3 className="text-xl font-semibold text-white mb-1 leading-tight">{education.degree}</h3>
      {education.field && (
        <p className="text-sm text-[var(--color-text-secondary)] font-medium mb-2">{education.field}</p>
      )}
      <p className="text-sm text-[var(--color-text-tertiary)] mb-4">{education.institution}</p>

      <div className="flex items-center gap-3">
        <span className="inline-flex items-center px-2.5 py-1 rounded bg-[var(--color-surface-muted)] text-xs text-[var(--color-text-tertiary)] border border-[var(--color-surface-raised)] font-mono">
          {education.scoreType} {education.score}
        </span>
      </div>
    </motion.div>
  );
};
