import { motion } from 'framer-motion';
import { Section } from '../components/common/Section';
import { CertificationCard } from '../components/ui/CertificationCard';
import { certifications } from '../data/portfolio';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';

export const Certifications = () => {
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
    <Section id="certifications" label="06. Certifications" title="Certifications" description="Continuous learning across Java, databases, AI tooling, and prompt engineering.">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6"
      >
        {certifications.map((cert, index) => (
          <CertificationCard key={cert.id} certification={cert} index={index} />
        ))}
      </motion.div>
    </Section>
  );
};
