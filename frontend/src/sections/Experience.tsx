import { motion } from 'framer-motion';
import { Section } from '../components/common/Section';
import { ExperienceCard } from '../components/ui/ExperienceCard';
import { experience } from '../data/portfolio';

export const Experience = () => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <Section id="experience" label="02. Experience" title="Experience">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="relative space-y-8"
      >
        <div className="absolute left-[7px] top-3 bottom-3 w-px bg-[var(--color-surface-muted)] md:left-3 md:top-3 md:bottom-3" />
        {experience.map((item, index) => (
          <motion.div
            key={`${item.company}-${index}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative pl-8 md:pl-12"
          >
            <div className="absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-[var(--color-surface-raised)] bg-[var(--color-surface-base)] md:left-2.5 md:top-2" />
            <ExperienceCard {...item} />
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
};
