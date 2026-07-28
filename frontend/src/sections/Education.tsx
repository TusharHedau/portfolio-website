import { motion } from 'framer-motion';
import { Section } from '../components/common/Section';
import { EducationCard } from '../components/ui/EducationCard';
import { education } from '../data/portfolio';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';

export const Education = () => {
  const preferReducedMotion = useReducedMotionPreference();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: preferReducedMotion ? 0 : 0.08,
      },
    },
  };

  return (
    <Section id="education" label="05. Education" title="Education" description="My academic background in Information Technology and foundational studies.">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6"
      >
        {education.map((item, index) => (
          <EducationCard key={item.id} education={item} index={index} />
        ))}
      </motion.div>
    </Section>
  );
};
