import { motion } from 'framer-motion';
import { Section } from '../components/common/Section';
import { ProjectCard } from '../components/ui/ProjectCard';
import { ProjectModal } from '../components/ui/ProjectModal';
import { projects } from '../data/portfolio';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';
import { useState, useRef } from 'react';

export const Projects = () => {
  const preferReducedMotion = useReducedMotionPreference();
  const [selectedProject, setSelectedProject] = useState<null | (typeof projects)[number]>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const handleViewDetails = (project: (typeof projects)[number]) => {
    triggerRef.current = document.activeElement as HTMLButtonElement | null;
    setSelectedProject(project);
  };

  const handleClose = () => {
    setSelectedProject(null);
  };

  return (
    <>
      <Section id="projects" label="04. Projects" title="Featured Projects" description="Backend systems, real-time applications, and AI-powered products built using Java and Spring Boot.">
        <div className="space-y-6 lg:space-y-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={preferReducedMotion ? {} : { opacity: 0, y: 24 }}
              whileInView={preferReducedMotion ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={preferReducedMotion ? {} : { duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
            >
              <ProjectCard
                project={project}
                index={index}
                onViewDetails={handleViewDetails}
              />
            </motion.div>
          ))}
        </div>
      </Section>

      <ProjectModal project={selectedProject} isOpen={selectedProject !== null} onClose={handleClose} triggerRef={triggerRef} />
    </>
  );
};
