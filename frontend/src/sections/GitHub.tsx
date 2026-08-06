import { motion } from 'framer-motion';
import { Section } from '../components/common/Section';
import { Button } from '../components/common/Button';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';

const USERNAME = 'TusharHedau';

export const GitHub = () => {
  const preferReducedMotion = useReducedMotionPreference();

  return (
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
    </Section>
  );
};