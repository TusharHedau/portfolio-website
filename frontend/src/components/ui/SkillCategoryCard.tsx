import React from 'react';
import { motion } from 'framer-motion';
import { TechTag } from '../ui/TechTag';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference';

interface SkillCategoryCardProps {
  title: string;
  items: string[];
  primary?: boolean;
}

export const SkillCategoryCard: React.FC<SkillCategoryCardProps> = ({ title, items, primary = false }) => {
  const preferReducedMotion = useReducedMotionPreference();

  return (
    <motion.div
      initial={preferReducedMotion ? {} : { opacity: 0, y: 24 }}
      whileInView={preferReducedMotion ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={preferReducedMotion ? {} : { duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className={`rounded-lg border p-6 ${
        primary
          ? 'border-[var(--color-surface-raised)] bg-[var(--color-surface-base)]'
          : 'border-[var(--color-surface-muted)] bg-[var(--color-surface-base)]'
      }`}
    >
      <h3 className="text-base font-semibold text-white mb-4">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <TechTag key={item} accent={primary}>{item}</TechTag>
        ))}
      </div>
    </motion.div>
  );
};
