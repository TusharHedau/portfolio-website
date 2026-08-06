import { motion } from 'framer-motion';
import { Section } from '../components/common/Section';
import { Button } from '../components/common/Button';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';
import { useState, useEffect } from 'react';

const USERNAME = 'TusharHedau';

export const GitHub = () => {
  const preferReducedMotion = useReducedMotionPreference();

  return (
<<<<<<< HEAD
    <Section
      id="github"
      label="07. GitHub"
      title="GitHub Activity"
      description="Open source contributions and development activity."
    >
      <motion.div
        initial={preferReducedMotion ? {} : { opacity: 0, y: 20 }}
        whileInView={preferReducedMotion ? {} : { opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={preferReducedMotion ? {} : { duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[var(--color-surface-raised)] p-12 md:p-16 text-center glass-card flex flex-col items-center justify-center gap-6"
      >
        <p className="text-sm md:text-base text-[var(--color-text-secondary)] font-medium max-w-xl">
          GitHub activity is temporarily unavailable. You can still view my profile directly on GitHub.
        </p>
        <Button
          as="a"
          href={`https://github.com/${USERNAME}`}
          variant="secondary"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-2.5"
        >
          View GitHub Profile
        </Button>
      </motion.div>
=======
    <Section id="github" label="06. GitHub" title="GitHub Activity" description="Open source contributions and development activity.">
      {loading ? (
        <motion.div
          initial={preferReducedMotion ? {} : { opacity: 0 }}
          animate={preferReducedMotion ? {} : { opacity: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6"
          aria-busy="true"
          aria-label="Loading GitHub activity"
        >
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[var(--color-surface-raised)] p-6 animate-pulse">
              <div className="h-4 bg-[var(--color-surface-muted)] rounded w-1/2 mb-4" />
              <div className="h-3 bg-[var(--color-surface-muted)] rounded w-3/4 mb-2" />
              <div className="h-3 bg-[var(--color-surface-muted)] rounded w-1/2" />
            </div>
          ))}
        </motion.div>
      ) : error ? (
        <motion.div
          initial={preferReducedMotion ? {} : { opacity: 0, y: 20 }}
          animate={preferReducedMotion ? {} : { opacity: 1, y: 0 }}
          className="rounded-2xl border border-violet-500/20 bg-gradient-to-br from-[var(--color-surface-base)] to-violet-950/20 p-8 text-center glass-card"
        >
          <p className="text-[var(--color-text-secondary)] mb-4">{error}</p>
          <Button as="a" href={`https://github.com/${USERNAME}`} variant="secondary" target="_blank" rel="noopener noreferrer">
            View GitHub Profile
          </Button>
        </motion.div>
      ) : (
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}>
          {profile && (
            <motion.div variants={itemVariants} className="rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[var(--color-surface-raised)] p-6 md:p-8 mb-8 glass-card">
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                <img
                  src={profile.avatarUrl}
                  alt={`${profile.name || profile.username} GitHub profile`}
                  className="w-20 h-20 rounded-full ring-2 ring-violet-500/30 object-cover"
                  loading="lazy"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-semibold text-white mb-1">{profile.name || profile.username}</h3>
                  <a
                    href={profile.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[var(--color-text-secondary)] hover:text-violet-400 transition-colors mb-2 block"
                  >
                    @{profile.username}
                  </a>
                  {profile.bio && <p className="text-sm text-[var(--color-text-secondary)] mb-3">{profile.bio}</p>}
                  <div className="flex flex-wrap gap-4 text-xs text-[var(--color-text-tertiary)]">
                    {profile.location && <span>{profile.location}</span>}
                    <span><span className="text-gradient font-semibold">{profile.publicRepos}</span> repos</span>
                    <span><span className="text-gradient font-semibold">{profile.followers}</span> followers</span>
                    <span><span className="text-gradient font-semibold">{profile.following}</span> following</span>
                  </div>
                </div>
                <div className="flex-shrink-0">
                  <Button as="a" href={profile.profileUrl} variant="secondary" target="_blank" rel="noopener noreferrer">
                    View Profile
                  </Button>
                </div>
              </div>
            </motion.div>
          )}

          {repositories.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-[var(--color-text-secondary)] uppercase tracking-widest mb-4">Recent Repositories</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                {repositories.map((repo, index) => (
                  <GitHubRepoCard key={repo.id} repository={repo} index={index} />
                ))}
              </div>
            </div>
          )}

          {repositories.length === 0 && profile && (
            <motion.div variants={itemVariants} className="rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[var(--color-surface-raised)] p-8 text-center glass-card">
              <p className="text-[var(--color-text-secondary)]">No public repositories are available to display right now.</p>
            </motion.div>
          )}
        </motion.div>
      )}
>>>>>>> 856f1625fe432d4e52105f713b3b9d2eb303aa66
    </Section>
  );
};