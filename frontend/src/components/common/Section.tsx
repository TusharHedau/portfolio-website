import React from 'react';
import { Container } from './Container';

interface SectionProps {
  id: string;
  label: string;
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

export const Section: React.FC<SectionProps> = ({ id, label, title, description, children, className = '' }) => {
  return (
    <section id={id} className={`py-20 md:py-28 scroll-mt-24 ${className}`} aria-label={label}>
      <Container>
        <div className="mb-12 md:mb-16">
          <p className="text-xs font-medium tracking-widest uppercase text-[var(--color-text-tertiary)] mb-3">
            {label}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
            {title}
          </h2>
          {description && (
            <p className="text-base md:text-lg text-[var(--color-text-tertiary)] max-w-2xl leading-relaxed">
              {description}
            </p>
          )}
        </div>
        {children}
      </Container>
    </section>
  );
};
