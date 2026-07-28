import { motion, type Variants } from 'framer-motion';
import React from 'react';
import { Section } from '../components/common/Section';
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
    <Section id="about" label="01. About" title="About Me" description={about.highlights}>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16"
      >
        <motion.div variants={itemVariants} className="lg:col-span-7">
          <p className="text-base md:text-lg text-[var(--color-text-tertiary)] leading-relaxed mb-6">
            {about.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {about.details.map((detail) => (
              <div
                key={detail.label}
                className="rounded-lg border border-[var(--color-surface-muted)] bg-[var(--color-surface-base)] p-4"
              >
                <p className="text-xs text-[var(--color-text-tertiary)] uppercase tracking-wider mb-1">
                  {detail.label}
                </p>
                <p className="text-sm text-white font-medium">{detail.value}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="lg:col-span-5">
          <div className="rounded-lg border border-[var(--color-surface-muted)] bg-[var(--color-surface-base)] p-6">
            <h3 className="text-base font-semibold text-white mb-4">Backend Architecture</h3>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[var(--color-text-tertiary)] font-mono">
              {about.backendFlow.map((step, index) => (
                <React.Fragment key={step}>
                  <span className={index === 0 ? 'text-white font-medium' : ''}>{step}</span>
                  {index < about.backendFlow.length - 1 && (
                    <span className="text-[var(--color-surface-strong)]">↓</span>
                  )}
                </React.Fragment>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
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
    </Section>
  );
};
