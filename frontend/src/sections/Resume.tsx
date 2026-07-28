import { motion } from 'framer-motion';
import { Section } from '../components/common/Section';
import { Button } from '../components/common/Button';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';

export const Resume = () => {
  const preferReducedMotion = useReducedMotionPreference();

  return (
    <Section id="resume" label="07. Resume" title="Resume" description="Professional Profile">
      <motion.div
        initial={preferReducedMotion ? {} : { opacity: 0, y: 24 }}
        whileInView={preferReducedMotion ? {} : { opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={preferReducedMotion ? {} : { duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-lg border border-[var(--color-surface-muted)] bg-[var(--color-surface-base)] p-8 md:p-12 max-w-3xl"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h3 className="text-2xl font-semibold text-white mb-2">Tushar Hedau</h3>
            <p className="text-base text-[var(--color-text-secondary)] font-medium mb-3">Java Backend Developer</p>
            <p className="text-sm md:text-base text-[var(--color-text-tertiary)] leading-relaxed max-w-xl">
              Download my resume for a concise overview of my experience, technical skills, projects, education, and certifications.
            </p>
          </div>
          <div className="flex-shrink-0">
            <Button as="a" href="/Tushar_Hedau_Resume.pdf" variant="primary" download>
              Download Resume
            </Button>
          </div>
        </div>
      </motion.div>
    </Section>
  );
};
