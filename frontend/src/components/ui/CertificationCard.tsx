import React from 'react';
import { motion } from 'framer-motion';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference';
import type { Certification } from '../../data/portfolio';

interface CertificationCardProps {
  certification: Certification;
  index: number;
}

export const CertificationCard: React.FC<CertificationCardProps> = ({ certification, index }) => {
  const preferReducedMotion = useReducedMotionPreference();

  return (
    <motion.div
      initial={preferReducedMotion ? {} : { opacity: 0, y: 24 }}
      whileInView={preferReducedMotion ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={preferReducedMotion ? {} : { duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: index * 0.08 }}
      className="relative rounded-lg border border-[var(--color-surface-muted)] bg-[var(--color-surface-base)] p-6"
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 mt-1">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--color-surface-strong)]" aria-hidden="true">
            <circle cx="12" cy="8" r="6" />
            <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
          </svg>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-white mb-1 leading-tight">{certification.title}</h3>
          <p className="text-sm text-[var(--color-text-tertiary)]">{certification.issuer}</p>
        </div>
      </div>
    </motion.div>
  );
};
