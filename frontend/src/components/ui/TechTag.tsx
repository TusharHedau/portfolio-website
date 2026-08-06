import React from 'react';

interface TechTagProps {
  children: React.ReactNode;
  className?: string;
  accent?: boolean;
}

export const TechTag: React.FC<TechTagProps> = ({ children, className = '', accent = false }) => {
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-lg text-xs font-mono tracking-wide ${
        accent
          ? 'bg-gradient-to-r from-violet-500/20 to-indigo-500/20 text-violet-300 border border-violet-500/30 hover:bg-violet-500/30 transition-colors duration-200 cursor-default'
          : 'bg-[var(--color-surface-raised)] text-[var(--color-text-tertiary)] border border-[rgba(255,255,255,0.06)] hover:border-violet-500/30 hover:text-[var(--color-text-secondary)] transition-colors duration-200 cursor-default'
      } ${className}`}
    >
      {children}
    </span>
  );
};