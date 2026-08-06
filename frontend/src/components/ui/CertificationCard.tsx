import React from 'react';
import type { Certification } from '../../data/portfolio';

interface CertificationCardProps extends Certification {}

export const CertificationCard: React.FC<CertificationCardProps> = ({
  title,
  issuer,
  credentialUrl,
  credentialId,
  date,
}) => {
  return (
    <div className="rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[var(--color-surface-raised)] p-5 hover:border-violet-500/20 hover:shadow-[0_0_20px_rgba(124,58,237,0.05)] transition-all duration-300">
      <div className="flex items-start gap-3 mb-3">
        <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-violet-500/15 text-violet-400 flex-shrink-0 mt-0.5">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        </div>
        <div>
          <h3 className="text-base font-semibold text-white">{title}</h3>
          <p className="text-sm text-violet-400">{issuer}</p>
        </div>
      </div>
      <div className="flex items-center gap-4 text-xs text-[var(--color-text-tertiary)]">
        {date && <span>{date}</span>}
        {credentialId && (
          <span className="font-mono">ID: {credentialId}</span>
        )}
        {credentialUrl && (
          <a
            href={credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-violet-400 hover:text-violet-300 transition-colors"
          >
            View Credential →
          </a>
        )}
      </div>
    </div>
  );
};