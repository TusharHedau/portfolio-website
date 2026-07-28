import { motion, type Variants } from 'framer-motion';
import { Container } from '../components/common/Container';
import { Button } from '../components/common/Button';
import { TechTag } from '../components/ui/TechTag';
import { SocialLink } from '../components/ui/SocialLink';
import { CodeWindow } from '../components/ui/CodeWindow';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';

export const Hero = () => {
  const preferReducedMotion = useReducedMotionPreference();

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: preferReducedMotion ? 0 : 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: preferReducedMotion ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: preferReducedMotion ? 0 : 0.55, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const techTags = ['Java', 'Spring Boot', 'REST APIs', 'MySQL', 'Microservices', 'Docker'];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
      aria-label="Hero section"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.03) 0%, transparent 70%)',
        }}
      />

      <Container className="relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
        >
          <div className="lg:col-span-7 flex flex-col items-start text-left">

            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--color-surface-muted)] border border-[var(--color-surface-raised)] text-xs text-[var(--color-text-tertiary)] font-medium mb-6"
            >
              <span className="relative flex h-2 w-2">
                {preferReducedMotion ? (
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                ) : (
                  <>
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                  </>
                )}
              </span>
              Available for Software Development Opportunities
            </motion.div>

            <motion.p variants={itemVariants} className="text-[var(--color-text-tertiary)] font-medium mb-2 text-base">
              Hello, I'm
            </motion.p>

            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-3 leading-tight"
            >
              Tushar Hedau
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-xl sm:text-2xl font-semibold text-[var(--color-text-secondary)] mb-5"
            >
              Java Backend Developer
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-[var(--color-text-tertiary)] leading-relaxed max-w-xl mb-8"
            >
              I build scalable backend systems, secure REST APIs, real-time applications,
              and AI-powered products using <strong className="text-white font-semibold">Java</strong> and{' '}
              <strong className="text-white font-semibold">Spring Boot</strong>.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-2 mb-8">
              {techTags.map((tag) => (
                <TechTag key={tag} accent={tag === 'Java' || tag === 'Spring Boot'}>
                  {tag}
                </TechTag>
              ))}
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 items-center mb-6 w-full">
              <Button as="a" href="#projects" variant="primary">
                View My Projects
              </Button>
              <Button as="a" href="/Tushar_Hedau_Resume.pdf" variant="secondary" download>
                Download Resume
              </Button>
            </motion.div>

            <motion.div variants={itemVariants} className="flex items-center gap-5">
              <SocialLink href="https://github.com/TusharHedau" label="GitHub profile">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385c.6.105.825-.255.825-.57c0-.285-.015-1.23-.015-2.235c-3.015.555-3.795-.735-4.035-1.41c-.135-.345-.72-1.41-1.23-1.695c-.42-.225-1.02-.78-.015-.795c.945-.015 1.62.87 1.845 1.23c1.08 1.815 2.805 1.305 3.495.99c.105-.78.42-1.305.765-1.605c-2.67-.3-5.46-1.335-5.46-5.925c0-1.305.465-2.385 1.23-3.225c-.12-.3-.54-1.53.12-3.18c0 0 1.005-.315 3.3 1.23c.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23c.66 1.65.24 2.88.12 3.18c.765.84 1.23 1.905 1.23 3.225c0 4.605-2.805 5.625-5.475 5.925c.435.375.81 1.095.81 2.22c0 1.605-.015 2.895-.015 3.3c0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </SocialLink>
              <SocialLink href="https://linkedin.com/in/tushar-hedau-606648291" label="LinkedIn profile">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037c-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85c3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065a2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </SocialLink>
            </motion.div>
          </div>

          <motion.div
            variants={itemVariants}
            className="lg:col-span-5 w-full max-w-lg mx-auto lg:max-w-none"
          >
            <CodeWindow />
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
};
