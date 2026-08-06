import React from 'react';
import type { Education } from '../../data/portfolio';

interface EducationCardProps extends Education {}

export const EducationCard: React.FC<EducationCardProps> = ({
  degree,
  field,
  institution,
  location,
  startYear,
  endYear,
  year,
  score,
  scoreType,
  featured,
}) => {
  return (
    <div
      className={`rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[var(--color-surface-raised)] p-6 transition-all duration-300 flex flex-col justify-between h-full ${
        featured
          ? 'border-t-[3px] border-t-violet-500 hover:shadow-[0_0_30px_rgba(124,58,237,0.06)]'
          : 'hover:border-violet-500/20'
      }`}
    >
      <div>
        {featured && (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-violet-500/15 text-violet-400 border border-violet-500/20 mb-3">
            Featured
          </span>
        )}
        <h3 className={`${featured ? 'text-xl' : 'text-lg'} font-bold text-white mb-1`}>{degree}</h3>
        {field && (
          <p className="text-sm text-violet-400 font-medium mb-3">{field}</p>
        )}
        <p className="text-sm text-[var(--color-text-secondary)] mb-1">{institution}</p>
        {location && (
          <p className="text-xs text-[var(--color-text-tertiary)] mb-3">{location}</p>
        )}
      </div>

      <div className="flex items-center gap-4 text-xs text-[var(--color-text-tertiary)] pt-4 border-t border-[rgba(255,255,255,0.04)] mt-4">
        {startYear && endYear && (
          <span>{startYear} – {endYear}</span>
        )}
        {year && (
          <span>{year}</span>
        )}
        <span className="text-violet-400 font-semibold">{score} {scoreType}</span>
      </div>
    </div>
  );
};