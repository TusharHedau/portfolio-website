import React from 'react';
import { motion } from 'framer-motion';
import { TechTag } from '../ui/TechTag';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference';
import type { GitHubRepository } from '../../types/portfolio';
import { Star, GitFork } from 'lucide-react';

interface GitHubRepoCardProps {
  repository: GitHubRepository;
  index: number;
}

export const GitHubRepoCard: React.FC<GitHubRepoCardProps> = ({ repository, index }) => {
  const preferReducedMotion = useReducedMotionPreference();

  const languageLabel = repository.language || 'Unknown';

  return (
    <motion.div
      initial={preferReducedMotion ? {} : { opacity: 0, y: 20 }}
      whileInView={preferReducedMotion ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={preferReducedMotion ? {} : { duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: index * 0.05 }}
      className="rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[var(--color-surface-raised)] p-5 hover:border-violet-500/20 hover:shadow-[0_0_20px_rgba(124,58,237,0.05)] transition-all duration-300 group"
    >
      <h3 className="text-base font-semibold text-white mb-1 group-hover:text-violet-400 transition-colors">
        {repository.name}
      </h3>
      <p className="text-xs text-[var(--color-text-secondary)] mb-3 line-clamp-2 leading-relaxed">
        {repository.description || 'No description available.'}
      </p>

      {repository.topics && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {repository.topics.split(',').slice(0, 4).map((topic) => (
            <TechTag key={topic.trim()} className="!text-[10px]">{topic.trim()}</TechTag>
          ))}
        </div>
      )}

      <div className="flex items-center gap-4 text-xs text-[var(--color-text-tertiary)]">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-violet-400" />
          {languageLabel}
        </span>
        <span className="flex items-center gap-1">
          <Star size={12} /> {repository.stars}
        </span>
        <span className="flex items-center gap-1">
          <GitFork size={12} /> {repository.forks}
        </span>
      </div>
    </motion.div>
  );
};