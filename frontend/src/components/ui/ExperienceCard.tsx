import React from 'react';
import { motion } from 'framer-motion';
import { TechTag } from '../ui/TechTag';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference';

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
  const preferReducedMotion = useReducedMotionPreference();

  return (
    <motion.div
      initial={preferReducedMotion ? {} : { opacity: 0, y: 24 }}
      whileInView={preferReducedMotion ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={preferReducedMotion ? {} : { duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="relative rounded-lg border border-[var(--color-surface-muted)] bg-[var(--color-surface-base)] p-6 md:p-8"
    >
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
        <div>
          <h3 className="text-xl font-semibold text-white mb-1">{role}</h3>
          <p className="text-base text-[var(--color-text-secondary)] font-medium">{company}</p>
        </div>
        <div className="text-left md:text-right">
          <p className="text-sm text-[var(--color-text-tertiary)]">{duration}</p>
          <p className="text-sm text-[var(--color-text-tertiary)]">{location}</p>
        </div>
      </div>

      <ul className="space-y-3 mb-6">
        {responsibilities.map((item, index) => (
          <li key={index} className="flex gap-3 text-[var(--color-text-tertiary)] leading-relaxed">
            <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--color-surface-strong)]" />
            <span>{item}</span>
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
