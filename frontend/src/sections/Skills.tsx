import { motion, type Variants } from 'framer-motion';
import { Section } from '../components/common/Section';
import { SkillCategoryCard } from '../components/ui/SkillCategoryCard';
import { TechTag } from '../components/ui/TechTag';
import { skills } from '../data/portfolio';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';

export const Skills = () => {
  const preferReducedMotion = useReducedMotionPreference();

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: preferReducedMotion ? 0 : 0.06,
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
    <Section id="skills" label="03. Skills" title="Skills & Technologies">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="space-y-10"
      >
        <motion.div variants={itemVariants}>
          <h3 className="text-sm font-medium text-[var(--color-text-tertiary)] uppercase tracking-wider mb-4">
            Featured Stack
          </h3>
          <div className="flex flex-wrap items-center gap-3">
            {skills.primaryStack.map((tech) => (
              <TechTag key={tech} accent>{tech}</TechTag>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
          {skills.categories.map((category) => (
            <motion.div key={category.title} variants={itemVariants}>
              <SkillCategoryCard
                title={category.title}
                items={category.items}
                primary={
                  category.title === 'Frameworks & Backend' ||
                  category.title === 'Databases'
                }
              />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
};
