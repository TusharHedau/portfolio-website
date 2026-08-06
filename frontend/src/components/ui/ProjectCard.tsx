import React from 'react';
import { Button } from '../common/Button';
import { TechTag } from '../ui/TechTag';
import { ArchitectureFlow } from '../ui/ArchitectureFlow';
import type { Project } from '../../data/portfolio';
import { ArrowRight, ExternalLink, BookOpen } from 'lucide-react';

// GitHub icon — lucide-react doesn't export 'Github' in this version
const GitHubIcon = ({ size = 16 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385c.6.105.825-.255.825-.57c0-.285-.015-1.23-.015-2.235c-3.015.555-3.795-.735-4.035-1.41c-.135-.345-.72-1.41-1.23-1.695c-.42-.225-1.02-.78-.015-.795c.945-.015 1.62.87 1.845 1.23c1.08 1.815 2.805 1.305 3.495.99c.105-.78.42-1.305.765-1.605c-2.67-.3-5.46-1.335-5.46-5.925c0-1.305.465-2.385 1.23-3.225c-.12-.3-.54-1.53.12-3.18c0 0 1.005-.315 3.3 1.23c.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23c.66 1.65.24 2.88.12 3.18c.765.84 1.23 1.905 1.23 3.225c0 4.605-2.805 5.625-5.475 5.925c.435.375.81 1.095.81 2.22c0 1.605-.015 2.895-.015 3.3c0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

interface ProjectCardProps {
  project: Project;
  index: number;
  onViewDetails: (project: Project) => void;
}

// ── Small quality-signal chip shown on the featured card ─────────────
const HighlightChip = ({ label }: { label: string }) => {
  // Map label → icon character for visual variety
  const iconMap: Record<string, string> = {
<<<<<<< HEAD
    'AI Mock Interviews':    '🤖',
    'RBAC Security':         '🛡',
    'JWT Auth':              '🔑',
    'Placement Portal':      '🎓',
=======
>>>>>>> 856f1625fe432d4e52105f713b3b9d2eb303aa66
    'Reactive Architecture': '⚡',
    'Dockerized':            '🐳',
    'Caching Enabled':       '🗄',
    'Retry Mechanism':       '🔄',
    'Rate-limit Aware':      '🛡',
    'Production Ready':      '✅',
    'Unit Tested':           '🧪',
  };
  const icon = iconMap[label] ?? '◈';

  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium tracking-wide bg-violet-500/10 text-violet-300 border border-violet-500/20 whitespace-nowrap">
      <span aria-hidden="true">{icon}</span>
      {label}
    </span>
  );
};

export const ProjectCard: React.FC<ProjectCardProps> = React.memo(({ project, index, onViewDetails }) => {
  const isFeatured = index === 0;

  return (
    <div
      className={`group flex flex-col h-full rounded-2xl border bg-[var(--color-surface-raised)] p-6 md:p-8 hover-lift transition-all ${
        isFeatured
          ? 'border-violet-500/20 hover:border-violet-500/40 hover:shadow-[0_0_60px_rgba(124,58,237,0.10),0_0_0_1px_rgba(124,58,237,0.15)]'
          : 'border-[rgba(255,255,255,0.06)] hover:shadow-[0_0_40px_rgba(124,58,237,0.06)]'
      }`}
      style={isFeatured ? { borderTopWidth: '3px', borderTopColor: 'rgb(139,92,246)' } : undefined}
    >
      {/* ── Header ─────────────────────────────────────────────────── */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex-1 min-w-0">
          {isFeatured && (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-violet-500/15 text-violet-400 border border-violet-500/20 mb-3">
              ★ Featured Project
            </span>
          )}
          <p className="text-gradient text-xs font-semibold tracking-widest uppercase mb-2 group-hover:drop-shadow-[0_0_8px_rgba(124,58,237,0.5)] transition-all">
            Project {String(index + 1).padStart(2, '0')}
          </p>
          <h3 className={`${isFeatured ? 'text-2xl' : 'text-xl'} font-bold text-white group-hover:text-gradient transition-all mb-1 leading-tight`}>
            {project.title}
          </h3>
          <p className="text-sm text-[var(--color-text-secondary)] font-medium">{project.subtitle}</p>
        </div>

        {/* ── Icon links ── */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-[var(--color-surface-base)] border border-[rgba(255,255,255,0.06)] hover:border-violet-500/30 hover:bg-violet-500/10 text-[var(--color-text-tertiary)] hover:text-violet-400 transition-all"
              aria-label={`View ${project.title} on GitHub`}
            >
              <GitHubIcon size={16} />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-[var(--color-surface-base)] border border-[rgba(255,255,255,0.06)] hover:border-violet-500/30 hover:bg-violet-500/10 text-[var(--color-text-tertiary)] hover:text-violet-400 transition-all"
              aria-label={`View ${project.title} live demo`}
            >
              <ExternalLink size={14} />
            </a>
          )}
          {project.swaggerUrl && (
            <a
              href={project.swaggerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-[var(--color-surface-base)] border border-[rgba(255,255,255,0.06)] hover:border-violet-500/30 hover:bg-violet-500/10 text-[var(--color-text-tertiary)] hover:text-violet-400 transition-all"
              aria-label={`${project.title} API documentation`}
            >
              <BookOpen size={14} />
            </a>
          )}
        </div>
      </div>

      {/* ── Description ─────────────────────────────────────────────── */}
      <p className="text-sm md:text-base text-[var(--color-text-secondary)] leading-relaxed mb-5">
        {project.description}
      </p>

      {/* ── Highlight Chips (featured project only) ──────────────────── */}
      {isFeatured && project.highlights && project.highlights.length > 0 && (
        <div className="mb-5">
          <p className="text-xs font-semibold text-[var(--color-text-tertiary)] uppercase tracking-widest mb-2">
            Production Signals
          </p>
          <div className="flex flex-wrap gap-2">
            {project.highlights.map((h) => (
              <HighlightChip key={h} label={h} />
            ))}
          </div>
        </div>
      )}

      {/* ── Architecture Flow ────────────────────────────────────────── */}
      {project.architecture && (
        <div className="mb-5">
          <p className="text-xs font-semibold text-[var(--color-text-tertiary)] uppercase tracking-widest mb-2">
            Architecture
          </p>
          <div className="p-3 rounded-xl bg-[var(--color-surface-base)] border border-[rgba(255,255,255,0.04)]">
            <ArchitectureFlow nodes={project.architecture} />
          </div>
        </div>
      )}

      {/* ── Key Features ────────────────────────────────────────────── */}
      <div className="mb-5">
        <p className="text-xs font-semibold text-[var(--color-text-tertiary)] uppercase tracking-widest mb-2">
          Key Features
        </p>
        <ul className="space-y-1.5">
          {project.features.slice(0, isFeatured ? 6 : 5).map((feature) => (
            <li key={feature} className="flex gap-2 text-sm text-[var(--color-text-secondary)]">
              <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-violet-500/60" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* ── Tech Tags ───────────────────────────────────────────────── */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <TechTag key={tech} accent={isFeatured}>{tech}</TechTag>
          ))}
        </div>
      </div>

      {/* ── Action Buttons ───────────────────────────────────────────── */}
      <div className="mt-auto flex flex-wrap gap-3">
        <Button variant="primary" onClick={() => onViewDetails(project)} className="group/btn">
          <span className="flex items-center gap-1.5">
            View Details <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
          </span>
        </Button>
        {project.githubUrl && (
          <Button as="a" href={project.githubUrl} variant="secondary" target="_blank" rel="noopener noreferrer">
            <span className="flex items-center gap-1.5">
              <GitHubIcon size={14} /> GitHub
            </span>
          </Button>
        )}
        {project.swaggerUrl && (
          <Button as="a" href={project.swaggerUrl} variant="secondary" target="_blank" rel="noopener noreferrer">
            <span className="flex items-center gap-1.5">
              <BookOpen size={14} /> API Docs
            </span>
          </Button>
        )}
        {project.liveUrl && (
          <Button as="a" href={project.liveUrl} variant="secondary" target="_blank" rel="noopener noreferrer">
            Live Demo
          </Button>
        )}
      </div>
    </div>
  );
});