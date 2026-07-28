import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../common/Button';
import { TechTag } from '../ui/TechTag';
import { ArchitectureFlow } from '../ui/ArchitectureFlow';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference';
import type { Project } from '../../data/portfolio';

interface ProjectCardProps {
  project: Project;
  index: number;
  onViewDetails: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, onViewDetails }) => {
  const preferReducedMotion = useReducedMotionPreference();

  return (
    <motion.div
      initial={preferReducedMotion ? {} : { opacity: 0, y: 24 }}
      whileInView={preferReducedMotion ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={preferReducedMotion ? {} : { duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="relative rounded-lg border border-[var(--color-surface-muted)] bg-[var(--color-surface-base)] p-6 md:p-8 flex flex-col h-full"
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex-1">
          <p className="text-xs font-medium text-[var(--color-text-tertiary)] tracking-widest uppercase mb-2">
            Project {String(index + 1).padStart(2, '0')}
          </p>
          <h3 className="text-xl font-semibold text-white mb-1 leading-tight">{project.title}</h3>
          <p className="text-sm text-[var(--color-text-secondary)] font-medium">{project.subtitle}</p>
        </div>
      </div>

      <p className="text-sm md:text-base text-[var(--color-text-tertiary)] leading-relaxed mb-5">
        {project.description}
      </p>

      {project.architecture && (
        <div className="mb-5">
          <p className="text-xs font-medium text-[var(--color-text-tertiary)] uppercase tracking-wider mb-2">Architecture</p>
          <ArchitectureFlow nodes={project.architecture} />
        </div>
      )}

      <div className="mb-5">
        <p className="text-xs font-medium text-[var(--color-text-tertiary)] uppercase tracking-wider mb-2">Key Features</p>
        <ul className="space-y-1.5">
          {project.features.slice(0, 5).map((feature) => (
            <li key={feature} className="flex gap-2 text-sm text-[var(--color-text-tertiary)]">
              <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-[var(--color-surface-strong)]" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mb-6">
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <TechTag key={tech}>{tech}</TechTag>
          ))}
        </div>
      </div>

      <div className="mt-auto flex flex-wrap gap-3">
        <Button as="button" variant="primary" onClick={() => onViewDetails(project)}>
          View Details
        </Button>
        {project.githubUrl && (
          <Button as="a" href={project.githubUrl} variant="secondary" target="_blank" rel="noopener noreferrer">
            GitHub
          </Button>
        )}
        {project.liveUrl && (
          <Button as="a" href={project.liveUrl} variant="secondary" target="_blank" rel="noopener noreferrer">
            Live Demo
          </Button>
        )}
      </div>
    </motion.div>
  );
};
