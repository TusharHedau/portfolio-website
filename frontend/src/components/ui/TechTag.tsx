import React from 'react';

interface TechTagProps {
  children: React.ReactNode;
  className?: string;
  accent?: boolean;
}

export const TechTag: React.FC<TechTagProps> = ({ children, className = '', accent = false }) => {
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded bg-[var(--color-surface-muted)] text-xs font-mono border tracking-wide ${
        accent
          ? 'text-white border-white/20'
          : 'text-[var(--color-text-tertiary)] border-[var(--color-surface-raised)]'
      } ${className}`}
    >
      {children}
    </span>
  );
};
