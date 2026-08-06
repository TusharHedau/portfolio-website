import React from 'react';
import { motion } from 'framer-motion';
import { TechTag } from '../ui/TechTag';

interface ExperienceCardProps {
  company: string;
  role: string;
  duration: string;
  location: string;
  responsibilities: string[];
  technologies: string[];
}

export const ExperienceCard: React.FC<ExperienceCardProps> = ({
  company,
  role,
  duration,
  location,
  responsibilities,
  technologies,
}) => {
  return (
    <motion.div
      whileHover={{ x: 4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[var(--color-surface-raised)] p-6 hover:border-violet-500/20 hover:shadow-[0_0_30px_rgba(124,58,237,0.06)] transition-all duration-300"
    >
      <div className="flex items-start justify-between gap-4 mb-3">
        <div>
          <p className="text-xs font-semibold text-violet-400 uppercase tracking-widest mb-1">{company}</p>
          <h3 className="text-lg font-bold text-white">{role}</h3>
        </div>
        <span className="text-xs text-[var(--color-text-tertiary)] font-mono whitespace-nowrap flex-shrink-0">{duration}</span>
      </div>
      {location && (
        <p className="text-xs text-[var(--color-text-tertiary)] mb-4 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-500/50" />
          {location}
        </p>
      )}
      <ul className="space-y-2 mb-4">
        {responsibilities.map((resp, i) => (
          <li key={i} className="flex gap-2 text-sm text-[var(--color-text-secondary)] leading-relaxed">
            <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-violet-500/60" />
            <span>{resp}</span>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-2">
        {technologies.map((tech) => (
          <TechTag key={tech}>{tech}</TechTag>
        ))}
      </div>
    </motion.div>
  );
};