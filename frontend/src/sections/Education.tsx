import { motion } from 'framer-motion';
import { Section } from '../components/common/Section';
import { EducationCard } from '../components/ui/EducationCard';
import { education } from '../data/portfolio';

export const Education = () => {
  return (
<<<<<<< HEAD
    <Section id="education" label="05. Education" title="Education" description="Academic background and qualifications.">
=======
    <Section id="education" label="04. Education" title="Education" description="Academic background and qualifications.">
>>>>>>> 856f1625fe432d4e52105f713b3b9d2eb303aa66
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {education.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
            className="flex flex-col h-full"
          >
            <EducationCard {...item} />
          </motion.div>
        ))}
      </div>
    </Section>
  );
};