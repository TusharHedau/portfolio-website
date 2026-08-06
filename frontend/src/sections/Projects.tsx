import { motion } from 'framer-motion';
import { Section } from '../components/common/Section';
import { ProjectCard } from '../components/ui/ProjectCard';
import { ProjectModal } from '../components/ui/ProjectModal';
import { projects } from '../data/portfolio';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';
import { useState, useRef, useCallback } from 'react';

export const Projects = () => {
  const preferReducedMotion = useReducedMotionPreference();
  const [selectedProject, setSelectedProject] = useState<null | (typeof projects)[number]>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const handleViewDetails = useCallback((project: (typeof projects)[number]) => {
    triggerRef.current = document.activeElement as HTMLButtonElement | null;
    setSelectedProject(project);
  }, []);

  const handleClose = useCallback(() => {
    setSelectedProject(null);
  }, []);

  return (
    <>
<<<<<<< HEAD
      <Section id="projects" label="04. Projects" title="Featured Projects" description="Scalable backend systems, real-time applications, and AI-powered products built with Java and Spring Boot.">
=======
      <Section id="projects" label="05. Projects" title="Featured Projects" description="Scalable backend systems, real-time applications, and AI-powered products built with Java and Spring Boot.">
>>>>>>> 856f1625fe432d4e52105f713b3b9d2eb303aa66
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={preferReducedMotion ? {} : { opacity: 0, y: 24 }}
              whileInView={preferReducedMotion ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={preferReducedMotion ? {} : { duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: index * 0.12 }}
              className="lg:col-span-12 h-full"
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