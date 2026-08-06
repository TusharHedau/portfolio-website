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
    <section id={id} className={`py-12 md:py-16 lg:py-20 scroll-mt-20 ${className}`} aria-label={label}>
      <Container>
        <div className="mb-8 md:mb-10">
          <p className="inline-block px-3 py-1 bg-violet-500/10 text-violet-400 rounded-full text-xs font-semibold mb-3 tracking-wider uppercase">
            {label}
          </p>
          <h2 className="sec-title text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white mb-3">
            {title}
          </h2>
          {description && (
            <p className="text-base text-[var(--color-text-tertiary)] max-w-2xl leading-relaxed">
              {description}
            </p>
          )}
        </div>
        {children}
      </Container>
    </section>
  );
};