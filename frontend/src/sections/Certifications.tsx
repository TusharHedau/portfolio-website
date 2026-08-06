import { motion } from 'framer-motion';
import { Section } from '../components/common/Section';
import { CertificationCard } from '../components/ui/CertificationCard';
import { certifications } from '../data/portfolio';

export const Certifications = () => {
  return (
<<<<<<< HEAD
    <Section id="certifications" label="06. Certifications" title="Certifications" description="Industry-recognized certifications and credentials.">
=======
    <Section id="certifications" label="07. Certifications" title="Certifications" description="Industry-recognized certifications and credentials.">
>>>>>>> 856f1625fe432d4e52105f713b3b9d2eb303aa66
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
        {certifications.map((cert, index) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: index * 0.08 }}
          >
            <CertificationCard {...cert} />
          </motion.div>
        ))}
      </div>
    </Section>
  );
};