
import { motion, type Variants } from 'framer-motion';
import { Container } from '../components/common/Container';
import { TechTag } from '../components/ui/TechTag';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';
import { about } from '../data/portfolio';

export const About = () => {
  const preferReducedMotion = useReducedMotionPreference();

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: preferReducedMotion ? 0 : 0.08,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: preferReducedMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: preferReducedMotion ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="about" className="py-12 md:py-16 lg:py-20 scroll-mt-20" aria-label="01. About">
      <Container>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
        >
          <div className="lg:col-span-7">
            <motion.div variants={itemVariants} className="mb-8 md:mb-10">
              <p className="inline-block px-3 py-1 bg-violet-500/10 text-violet-400 rounded-full text-xs font-semibold mb-3 tracking-wider uppercase">
                01. About
              </p>
              <h2 className="sec-title text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white mb-3">
                About Me
              </h2>
              {about.highlights && (
                <p className="text-base text-[var(--color-text-tertiary)] max-w-2xl leading-relaxed">
                  {about.highlights}
                </p>
              )}
            </motion.div>

            <motion.div variants={itemVariants}>
              <p className="text-base md:text-lg text-[var(--color-text-secondary)] leading-relaxed mb-6">
                {about.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {about.details.map((detail) => (
                  <div
                    key={detail.label}
                    className="rounded-2xl border border-[rgba(255,255,255,0.06)] border-l-2 border-l-violet-500/50 bg-[var(--color-surface-raised)] p-4 hover-lift hover:border-violet-500/20 transition-all"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-violet-500/80 shadow-[0_0_8px_rgba(124,58,237,0.8)]" />
                      <p className="text-xs text-violet-400 uppercase tracking-wider">
                        {detail.label}
                      </p>
                    </div>
                    <p className="text-sm text-white font-medium">{detail.value}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div variants={itemVariants} className="lg:col-span-5 lg:pl-4">
            <div className="rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[var(--color-surface-raised)] p-4 sm:p-5 glass-card overflow-hidden group">
              <h3 className="text-base font-semibold text-white mb-3">Backend Architecture</h3>
              <div className="relative rounded-xl overflow-hidden border border-[rgba(255,255,255,0.08)] bg-black/40 shadow-xl">
                <img
                  src="/backend-architecture.jpg"
                  alt="Java & Spring Boot Backend Microservices Architecture Diagram"
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-surface-base)]/40 via-transparent to-transparent pointer-events-none" />
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5 sm:gap-2">
                <TechTag accent>Java</TechTag>
                <TechTag accent>Spring Boot</TechTag>
                <TechTag>REST APIs</TechTag>
                <TechTag>MySQL</TechTag>
                <TechTag>Microservices</TechTag>
                <TechTag>Docker</TechTag>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
};