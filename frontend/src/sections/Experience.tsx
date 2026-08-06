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
        <div className="absolute left-[7px] top-3 bottom-3 w-0.5 bg-gradient-to-b from-violet-500/50 via-indigo-500/30 to-transparent shadow-[0_0_8px_rgba(124,58,237,0.15)] md:left-3 md:top-3 md:bottom-3" />
        {experience.map((item, index) => (
          <motion.div
            key={`${item.company}-${index}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative pl-10 md:pl-14"
          >
            <div className="absolute left-0 top-1.5 h-4 w-4 rounded-full border-2 border-violet-500 bg-[var(--color-surface-base)] shadow-[0_0_12px_rgba(124,58,237,0.4)] md:left-[5px] md:top-2">
              <div className="absolute inset-0 rounded-full bg-violet-500 animate-ping opacity-20" />
            </div>
            <ExperienceCard {...item} />
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
};