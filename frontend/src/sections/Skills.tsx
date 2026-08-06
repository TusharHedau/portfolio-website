<<<<<<< HEAD
import { useState } from 'react';
=======

import { useState, type ReactNode } from 'react';
>>>>>>> 856f1625fe432d4e52105f713b3b9d2eb303aa66
import { motion, AnimatePresence } from 'framer-motion';
import { Section } from '../components/common/Section';
import { SkillCategoryCard } from '../components/ui/SkillCategoryCard';
import { skills } from '../data/portfolio';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';

// ── Primary Stack metadata ──────────────────────────────────────────
const primaryStackMeta: Record<string, { level: string; projects: string; usage: string; color: string }> = {
  Java:          { level: 'Advanced',     projects: '10+ Projects', usage: 'Primary language',       color: '#ED8B00' },
  'Spring Boot': { level: 'Advanced',     projects: '8+ Projects',  usage: 'Backend framework',      color: '#6DB33F' },
  'REST APIs':   { level: 'Advanced',     projects: '10+ Projects', usage: 'API architecture',       color: '#61AFFE' },
  MySQL:         { level: 'Advanced',     projects: '8+ Projects',  usage: 'Primary database',       color: '#00758F' },
  Microservices: { level: 'Intermediate', projects: '4+ Projects',  usage: 'System design',          color: '#A855F7' },
  Docker:        { level: 'Intermediate', projects: '5+ Projects',  usage: 'Containerisation',       color: '#2496ED' },
};
<<<<<<< HEAD

// ── Per-technology SVG icons (monochrome, 16×16) ────────────────────
const techIcons: Record<string, React.ReactNode> = {
=======
// ── Per-technology SVG icons (monochrome, 16×16) ────────────────────
 const techIcons: Record<string, ReactNode> = {
>>>>>>> 856f1625fe432d4e52105f713b3b9d2eb303aa66
  Java: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M8.851 18.56s-.917.534.653.714c1.902.218 2.874.187 4.969-.211 0 0 .552.346 1.321.646-4.699 2.013-10.633-.118-6.943-1.149M8.276 15.933s-1.028.762.542.924c2.032.209 3.636.227 6.413-.308 0 0 .384.389.987.602-5.679 1.661-12.007.13-7.942-1.218M13.116 11.475c1.158 1.333-.304 2.533-.304 2.533s2.939-1.518 1.589-3.418c-1.261-1.772-2.228-2.652 3.007-5.688 0 0-8.216 2.051-4.292 6.573M19.33 20.504s.679.559-.747.991c-2.712.822-11.288 1.069-13.669.033-.856-.373.75-.89 1.254-.998.527-.114.828-.093.828-.093-.953-.671-6.156 1.317-2.643 1.887 9.58 1.553 17.462-.7 14.977-1.82M9.292 13.21s-4.362 1.036-1.544 1.412c1.189.159 3.561.123 5.77-.062 1.806-.152 3.618-.477 3.618-.477s-.637.272-1.098.587c-4.429 1.165-12.986.623-10.522-.568 2.082-1.006 3.776-.892 3.776-.892M17.116 17.584c4.503-2.34 2.421-4.589.968-4.285-.355.074-.515.138-.515.138s.132-.207.385-.297c2.875-1.011 5.086 2.981-.928 4.562 0 0 .07-.062.09-.118M14.401 0s2.494 2.494-2.365 6.33c-3.896 3.077-.889 4.832 0 6.836-2.274-2.053-3.943-3.858-2.824-5.539 1.644-2.469 6.197-3.665 5.189-7.627M9.734 23.924c4.322.277 10.959-.154 11.116-2.198 0 0-.302.775-3.572 1.391-3.688.694-8.239.613-10.937.168 0 0 .553.457 3.393.639"/></svg>
  ),
  'Spring Boot': (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M20.59 2.066C19.46 3.776 18.18 5.372 16.78 6.84a10.885 10.885 0 014.448 8.838C21.276 21.074 16.746 24 12.05 24 5.46 24 .05 18.74.05 12.276S5.41.55 11.998.55c1.872 0 3.652.427 5.238 1.193l3.353-1.677zm-5.82 5.236c-1.17-.498-2.34-.72-3.588-.72-5.202 0-9.36 4.158-9.36 9.36 0 5.204 4.158 9.36 9.36 9.36 5.196 0 9.348-4.156 9.36-9.348a9.358 9.358 0 00-3.822-7.566l-1.584 1.47a7.222 7.222 0 012.736 5.64c0 4.032-3.3 7.326-7.338 7.326-4.044 0-7.344-3.294-7.344-7.326 0-3.516 2.52-6.462 5.826-7.14l-.36 2.262c-2.07.834-3.528 2.856-3.528 5.232 0 3.108 2.538 5.646 5.646 5.646s5.646-2.538 5.646-5.646c0-1.83-.882-3.462-2.238-4.494l-1.47 1.362c.78.726 1.272 1.758 1.272 2.904 0 2.178-1.794 3.948-3.978 3.948-2.19 0-3.978-1.77-3.978-3.948 0-1.596.954-2.97 2.328-3.594l-.342 2.142a1.85 1.85 0 00-.048.414c0 1.116.918 2.034 2.04 2.034s2.04-.918 2.04-2.034c0-.432-.138-.834-.372-1.164z"/></svg>
  ),
  'REST APIs': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M7 8l-4 4 4 4M17 8l4 4-4 4M14 4l-4 16"/></svg>
  ),
  MySQL: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M12 3C7.58 3 4 4.79 4 7v10c0 2.21 3.58 4 8 4s8-1.79 8-4V7c0-2.21-3.58-4-8-4zm0 2c3.87 0 6 1.5 6 2s-2.13 2-6 2-6-1.5-6-2 2.13-2 6-2zM6 9.39c1.53.83 3.68 1.36 6 1.36s4.47-.53 6-1.36V12c0 .5-2.13 2-6 2s-6-1.5-6-2V9.39zM6 14.39c1.53.83 3.68 1.36 6 1.36s4.47-.53 6-1.36V17c0 .5-2.13 2-6 2s-6-1.5-6-2v-2.61z"/></svg>
  ),
  Microservices: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="w-5 h-5"><circle cx="5" cy="5" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="M7 5h10M5 7v10M19 7v10M7 19h10M7 7l3 3M14 14l3 3M17 7l-3 3M10 14l-3 3"/></svg>
  ),
  Docker: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.186m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.185.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.185.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.186.186 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.185.186.186m5.893 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.186.186 0 00-.185-.186H5.136a.186.186 0 00-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 00.184-.185V9.006a.186.186 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.082.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338.001-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 00-.75.748 11.687 11.687 0 00.692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.723 3.1 1.137 5.275 1.137.983.003 1.963-.086 2.93-.266a12.028 12.028 0 003.823-1.389c.98-.567 1.86-1.288 2.61-2.136 1.252-1.418 1.998-2.997 2.553-4.4h.221c1.372 0 2.215-.549 2.68-1.009.309-.293.55-.65.707-1.046l.098-.288z"/></svg>
  ),
};
<<<<<<< HEAD

// ── Category-level icon SVGs ────────────────────────────────────────
const categoryIcons: Record<string, React.ReactNode> = {
=======
// ── Category-level icon SVGs ────────────────────────────────────────
const categoryIcons: Record<string, ReactNode> = {
>>>>>>> 856f1625fe432d4e52105f713b3b9d2eb303aa66
  Languages: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" y1="4" x2="10" y2="20"/></svg>
  ),
  Backend: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><circle cx="6" cy="6" r="1" fill="currentColor"/><circle cx="6" cy="18" r="1" fill="currentColor"/></svg>
  ),
  Frontend: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
  ),
  Database: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>
  ),
  'Cloud & DevOps': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z"/></svg>
  ),
  Tools: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/></svg>
  ),
};

// ── Category descriptions ───────────────────────────────────────────
const categoryDescriptions: Record<string, string> = {
  Languages:        'Core backend programming languages',
  Backend:          'Production backend frameworks & security',
  Frontend:         'Modern frontend technologies',
  Database:         'Databases powering my projects',
  'Cloud & DevOps': 'Deployment & infrastructure tools',
  Tools:            'Development ecosystem & tooling',
};

// ── Item count label ────────────────────────────────────────────────
const categoryMeta: Record<string, string> = {
  Languages:        '5 technologies',
  Backend:          '7 technologies',
  Frontend:         '4 technologies',
  Database:         '2 technologies',
  'Cloud & DevOps': '3 technologies',
  Tools:            '6 technologies',
};

// ── Primary Stack Tooltip ───────────────────────────────────────────
const PrimaryBadge = ({
  name,
  meta,
  icon,
  index,
  preferReducedMotion,
}: {
  name: string;
  meta: (typeof primaryStackMeta)[string];
<<<<<<< HEAD
  icon?: React.ReactNode;
=======
  icon?:ReactNode;
>>>>>>> 856f1625fe432d4e52105f713b3b9d2eb303aa66
  index: number;
  preferReducedMotion: boolean;
}) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="relative"
      initial={preferReducedMotion ? {} : { opacity: 0, y: 14, scale: 0.92 }}
      whileInView={preferReducedMotion ? {} : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={preferReducedMotion ? {} : { duration: 0.45, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Badge */}
      <span
        className="relative inline-flex items-center gap-2.5 px-5 py-2.5 rounded-2xl text-sm font-semibold cursor-default select-none transition-all duration-300"
        style={{
          background: hovered
            ? `linear-gradient(135deg, ${meta.color}22, ${meta.color}11)`
            : `linear-gradient(135deg, ${meta.color}12, ${meta.color}08)`,
          border: `1px solid ${hovered ? meta.color + '55' : meta.color + '28'}`,
          color: meta.color,
          boxShadow: hovered
            ? `0 0 24px ${meta.color}18, 0 4px 20px ${meta.color}10`
            : 'none',
          transform: hovered ? 'scale(1.06) translateY(-2px)' : 'scale(1) translateY(0)',
        }}
      >
        {icon && (
          <span
            className="transition-transform duration-300"
            style={{
              transform: hovered ? 'scale(1.15) rotate(6deg)' : 'scale(1)',
              color: meta.color,
            }}
          >
            {icon}
          </span>
        )}
        <span style={{ color: `${meta.color}ee` }}>{name}</span>
      </span>

      {/* Tooltip */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-1/2 -translate-x-1/2 bottom-full mb-3 z-50 pointer-events-none"
          >
            <div
              className="rounded-xl px-4 py-3 text-left min-w-[170px] border backdrop-blur-xl"
              style={{
                background: 'rgba(15, 15, 25, 0.92)',
                borderColor: `${meta.color}30`,
                boxShadow: `0 8px 32px rgba(0,0,0,0.5), 0 0 20px ${meta.color}15`,
              }}
            >
              <p className="text-[13px] font-bold text-white mb-1.5">{name}</p>
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[11px] text-[rgba(255,255,255,0.5)]">Level</span>
                  <span className="text-[11px] font-semibold" style={{ color: meta.color }}>{meta.level}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[11px] text-[rgba(255,255,255,0.5)]">Projects</span>
                  <span className="text-[11px] font-medium text-white/80">{meta.projects}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[11px] text-[rgba(255,255,255,0.5)]">Usage</span>
                  <span className="text-[11px] font-medium text-white/80">{meta.usage}</span>
                </div>
              </div>
            </div>
            {/* Tooltip arrow */}
            <div className="flex justify-center -mt-[1px]">
              <div
                className="w-2.5 h-2.5 rotate-45 border-b border-r"
                style={{
                  background: 'rgba(15, 15, 25, 0.92)',
                  borderColor: `${meta.color}30`,
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// ── Main Skills component ───────────────────────────────────────────
export const Skills = () => {
  const preferReducedMotion = useReducedMotionPreference();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: preferReducedMotion ? 0 : 0.06,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: preferReducedMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: preferReducedMotion ? 0 : 0.5 },
    },
  };

  return (
    <Section
      id="skills"
      label="03. Skills"
      title="Skills & Technologies"
      description="Technologies I use to build scalable, production-ready backend applications."
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="space-y-6"
      >
        {/* ── Primary Stack ── */}
        <motion.div variants={itemVariants}>
          <div className="flex items-center gap-3 mb-4">
            <h3 className="text-sm font-semibold text-violet-400 uppercase tracking-widest">
              Primary Stack
            </h3>
            <div className="flex-1 h-px bg-gradient-to-r from-violet-500/20 to-transparent" />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {skills.primaryStack.map((tech, i) => (
              <PrimaryBadge
                key={tech}
                name={tech}
                meta={primaryStackMeta[tech]}
                icon={techIcons[tech]}
                index={i}
                preferReducedMotion={preferReducedMotion}
              />
            ))}
          </div>
        </motion.div>

        {/* ── Skill Cards Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5 items-stretch">
          {skills.categories.map((category) => (
            <motion.div key={category.title} variants={itemVariants} className="flex flex-col h-full">
              <SkillCategoryCard
                title={category.title}
                items={category.items}
                description={categoryDescriptions[category.title]}
                icon={categoryIcons[category.title]}
                meta={categoryMeta[category.title]}
              />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
};