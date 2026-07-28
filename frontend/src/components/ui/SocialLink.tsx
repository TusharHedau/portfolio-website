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
      className="text-[var(--color-text-tertiary)] hover:text-white transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white rounded"
      aria-label={label}
    >
      {children}
    </a>
  );
};
