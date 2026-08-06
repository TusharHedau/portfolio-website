import React from 'react';

interface SocialLinkProps {
  href: string;
  label: string;
  children: React.ReactNode;
  target?: string;
  rel?: string;
}

export const SocialLink: React.FC<SocialLinkProps> = ({
  href,
  label,
  children,
  target = '_blank',
  rel = 'noopener noreferrer',
}) => {
  return (
    <a
      href={href}
      target={target}
      rel={rel}
      className="group w-10 h-10 flex items-center justify-center rounded-full bg-[var(--color-surface-raised)] hover:bg-gradient-to-r hover:from-violet-600 hover:to-indigo-600 transition-all duration-300 hover:scale-110 hover:shadow-[0_0_20px_rgba(124,58,237,0.3)] text-[var(--color-text-tertiary)] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400"
      aria-label={label}
    >
      {children}
    </a>
  );
};