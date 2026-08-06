import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../common/Button';
import { TechTag } from '../ui/TechTag';
import { ArchitectureFlow } from '../ui/ArchitectureFlow';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference';
import { BookOpen } from 'lucide-react';
import type { Project } from '../../data/portfolio';

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, isOpen, onClose, triggerRef }) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);
  const preferReducedMotion = useReducedMotionPreference();

  useEffect(() => {
    if (isOpen) {
      previousActiveElement.current = document.activeElement as HTMLElement;
      document.body.style.overflow = 'hidden';
      closeButtonRef.current?.focus();
    } else {
      document.body.style.overflow = 'unset';
      triggerRef.current?.focus();
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, triggerRef]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          aria-hidden="false"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: preferReducedMotion ? 0 : 0.2 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={handleOverlayClick}
            aria-hidden="true"
          />
          <motion.div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={preferReducedMotion ? {} : { opacity: 0, y: 24, scale: 0.98 }}
            animate={preferReducedMotion ? {} : { opacity: 1, y: 0, scale: 1 }}
            exit={preferReducedMotion ? {} : { opacity: 0, y: 24, scale: 0.98 }}
            transition={preferReducedMotion ? {} : { duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[var(--color-surface-base)] glass-card shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 p-6 md:p-8 pb-6">
              <div>
                <p className="text-xs font-semibold text-violet-400 tracking-widest uppercase mb-2">
                  Project Details
                </p>
                <h2 id="project-modal-title" className="text-2xl font-bold text-white leading-tight">
                  {project.title}
                </h2>
                <p className="text-sm text-[var(--color-text-secondary)] mt-1">{project.subtitle}</p>
              </div>
              <button
                ref={closeButtonRef}
                onClick={onClose}
                className="p-2 text-[var(--color-text-tertiary)] hover:bg-violet-500/20 hover:text-violet-400 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400 rounded-lg min-h-[44px] min-w-[44px] flex items-center justify-center flex-shrink-0"
                aria-label="Close project details"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />

            <div className="p-6 md:p-8 space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-2">Overview</h3>
                <p className="text-sm md:text-base text-[var(--color-text-secondary)] leading-relaxed">
                  {project.description}
                </p>
              </div>

              {project.problem && (
                <>
                  <div className="h-px bg-[var(--color-surface-muted)]/50" />
                  <div>
                    <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-2">Problem / Purpose</h3>
                    <p className="text-sm md:text-base text-[var(--color-text-secondary)] leading-relaxed">
                      {project.problem}
                    </p>
                  </div>
                </>
              )}

              {project.solution && (
                <>
                  <div className="h-px bg-[var(--color-surface-muted)]/50" />
                  <div>
                    <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-2">Solution</h3>
                    <p className="text-sm md:text-base text-[var(--color-text-secondary)] leading-relaxed">
                      {project.solution}
                    </p>
                  </div>
                </>
              )}

              <div className="h-px bg-[var(--color-surface-muted)]/50" />
              <div>
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-2">Key Features</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex gap-2 text-sm text-[var(--color-text-secondary)]">
                      <span className="text-violet-400 mt-0.5 flex-shrink-0">▸</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {project.architecture && (
                <>
                  <div className="h-px bg-[var(--color-surface-muted)]/50" />
                  <div>
                    <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-2">Architecture</h3>
                    <ArchitectureFlow nodes={project.architecture} className="text-xs" />
                  </div>
                </>
              )}

              {project.aiWorkflow && (
                <>
                  <div className="h-px bg-[var(--color-surface-muted)]/50" />
                  <div>
                    <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-2">AI Workflow</h3>
                    <ArchitectureFlow nodes={project.aiWorkflow} className="text-xs" />
                  </div>
                </>
              )}

              <div className="h-px bg-[var(--color-surface-muted)]/50" />
              <div>
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-2">Technology Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <TechTag key={tech}>{tech}</TechTag>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                {project.githubUrl && (
                  <Button as="a" href={project.githubUrl} variant="primary" target="_blank" rel="noopener noreferrer">
                    View Code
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
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};