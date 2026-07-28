import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Section } from '../components/common/Section';
import { Button } from '../components/common/Button';
import { GitHubRepoCard } from '../components/ui/GitHubRepoCard';
import { githubService } from '../services/githubService';
import type { GitHubProfile, GitHubRepository } from '../types/portfolio';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';

const USERNAME = 'TusharHedau';

export const GitHub = () => {
  const preferReducedMotion = useReducedMotionPreference();
  const [profile, setProfile] = useState<GitHubProfile | null>(null);
  const [repositories, setRepositories] = useState<GitHubRepository[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    const loadGitHubData = async () => {
      setLoading(true);
      setError(null);

      try {
        const [profileData, reposData] = await Promise.all([
          githubService.getProfile(USERNAME),
          githubService.getRepositories(USERNAME),
        ]);

        if (!mounted) return;
        setProfile(profileData);
        setRepositories(reposData);
      } catch {
        if (!mounted) return;
        setError('GitHub activity is temporarily unavailable. You can still view my profile directly on GitHub.');
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    loadGitHubData();

    return () => {
      mounted = false;
    };
  }, []);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: preferReducedMotion ? 0 : 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: preferReducedMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: preferReducedMotion ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    },
  };

  return (
    <Section id="github" label="09. GitHub" title="GitHub Activity" description="Open Source & Development Activity">
      {loading ? (
        <motion.div
          initial={preferReducedMotion ? {} : { opacity: 0 }}
          animate={preferReducedMotion ? {} : { opacity: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6"
          aria-busy="true"
          aria-label="Loading GitHub activity"
        >
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-lg border border-[var(--color-surface-muted)] bg-[var(--color-surface-base)] p-6 animate-pulse">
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
          className="rounded-lg border border-[var(--color-surface-muted)] bg-[var(--color-surface-base)] p-8 text-center"
        >
          <p className="text-[var(--color-text-tertiary)] mb-4">{error}</p>
          <Button as="a" href={`https://github.com/${USERNAME}`} variant="secondary" target="_blank" rel="noopener noreferrer">
            View GitHub Profile
          </Button>
        </motion.div>
      ) : (
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}>
          {profile && (
            <motion.div variants={itemVariants} className="rounded-lg border border-[var(--color-surface-muted)] bg-[var(--color-surface-base)] p-6 md:p-8 mb-8">
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                <img
                  src={profile.avatarUrl}
                  alt={`${profile.name || profile.username} GitHub profile`}
                  className="w-20 h-20 rounded-full border border-[var(--color-surface-raised)] object-cover"
                  loading="lazy"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-semibold text-white mb-1">{profile.name || profile.username}</h3>
                   <a
                     href={profile.profileUrl}
                     target="_blank"
                     rel="noopener noreferrer"
                     className="text-sm text-[var(--color-text-secondary)] hover:text-white transition-colors mb-2 block"
                   >
                     @{profile.name}
                   </a>
                  {profile.bio && <p className="text-sm text-[var(--color-text-tertiary)] mb-3">{profile.bio}</p>}
                  <div className="flex flex-wrap gap-4 text-xs text-[var(--color-text-tertiary)]">
                    {profile.location && <span>{profile.location}</span>}
                    <span>{profile.publicRepos} public repos</span>
                    <span>{profile.followers} followers</span>
                    <span>{profile.following} following</span>
                  </div>
                </div>
                <div className="flex-shrink-0">
                  <Button as="a" href={profile.profileUrl} variant="secondary" target="_blank" rel="noopener noreferrer">
                    View GitHub Profile
                  </Button>
                </div>
              </div>
            </motion.div>
          )}

          {repositories.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-medium text-[var(--color-text-tertiary)] uppercase tracking-wider mb-4">Recent Repositories</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                {repositories.map((repo, index) => (
                  <GitHubRepoCard key={repo.id} repository={repo} index={index} />
                ))}
              </div>
            </div>
          )}

          {repositories.length === 0 && profile && (
            <motion.div variants={itemVariants} className="rounded-lg border border-[var(--color-surface-muted)] bg-[var(--color-surface-base)] p-8 text-center">
              <p className="text-[var(--color-text-tertiary)]">No public repositories are available to display right now.</p>
            </motion.div>
          )}
        </motion.div>
      )}
    </Section>
  );
};
