import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference';

// ── Technology-specific brand colors ────────────────────────────────
const techColors: Record<string, string> = {
  Java: '#ED8B00',
  Python: '#3776AB',
  SQL: '#CC6600',
  HTML5: '#E34F26',
  CSS3: '#1572B6',
  'Spring Boot': '#6DB33F',
  'Spring Security': '#6DB33F',
  'Spring Data JPA': '#6DB33F',
  'Spring AI': '#6DB33F',
  JWT: '#D63AFF',
  'REST APIs': '#61AFFE',
  Hibernate: '#59666C',
  React: '#61DAFB',
  'Tailwind CSS': '#06B6D4',
  MySQL: '#00758F',
  Redis: '#DC382D',
  Docker: '#2496ED',
  'GitHub Actions': '#2088FF',
  Linux: '#FCC624',
  Git: '#F05032',
  GitHub: '#9CA3AF',
  Maven: '#C71A36',
  Postman: '#FF6C37',
  'IntelliJ IDEA': '#FE315D',
  'VS Code': '#007ACC',
};

// ── Experience levels per tech ──────────────────────────────────────
const techLevels: Record<string, string> = {
  Java: 'Advanced',
  Python: 'Intermediate',
  SQL: 'Advanced',
  HTML5: 'Intermediate',
  CSS3: 'Intermediate',
  'Spring Boot': 'Advanced',
  'Spring Security': 'Advanced',
  'Spring Data JPA': 'Advanced',
  'Spring AI': 'Intermediate',
  JWT: 'Advanced',
  'REST APIs': 'Advanced',
  Hibernate: 'Advanced',
  React: 'Intermediate',
  'Tailwind CSS': 'Intermediate',
  MySQL: 'Advanced',
  Redis: 'Intermediate',
  Docker: 'Intermediate',
  'GitHub Actions': 'Intermediate',
  Linux: 'Intermediate',
  Git: 'Advanced',
  GitHub: 'Advanced',
  Maven: 'Advanced',
  Postman: 'Advanced',
  'IntelliJ IDEA': 'Advanced',
  'VS Code': 'Advanced',
};

// ── Skill Badge with hover glow ─────────────────────────────────────
const SkillBadge = ({ name }: { name: string }) => {
  const [hovered, setHovered] = useState(false);
  const color = techColors[name] || '#A78BFA';
  const level = techLevels[name];

  return (
    <span
      className="relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono tracking-wide cursor-default select-none transition-all duration-250"
      style={{
        background: hovered
          ? `linear-gradient(135deg, ${color}18, ${color}0C)`
          : 'rgba(255,255,255,0.03)',
        border: `1px solid ${hovered ? color + '40' : 'rgba(255,255,255,0.06)'}`,
        color: hovered ? color : 'rgba(255,255,255,0.55)',
        boxShadow: hovered ? `0 0 16px ${color}12` : 'none',
        transform: hovered ? 'scale(1.05)' : 'scale(1)',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {name}
      {level && hovered && (
        <span
          className="text-[9px] font-semibold uppercase tracking-wider ml-0.5 opacity-70"
          style={{ color }}
        >
          · {level === 'Advanced' ? '★★★' : '★★'}
        </span>
      )}
    </span>
  );
};

// ── Props ───────────────────────────────────────────────────────────
interface SkillCategoryCardProps {
  title: string;
  items: string[];
  description?: string;
  icon?: React.ReactNode;
  experience?: string;
  meta?: string;
}

export const SkillCategoryCard: React.FC<SkillCategoryCardProps> = ({
  title,
  items,
  description,
  icon,
  meta,
}) => {
  const preferReducedMotion = useReducedMotionPreference();
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={preferReducedMotion ? {} : { opacity: 0, y: 24 }}
      whileInView={preferReducedMotion ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={preferReducedMotion ? {} : { duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="group relative rounded-2xl p-5 transition-all duration-[400ms] flex flex-col justify-between h-full overflow-hidden"
      style={{
        background: hovered
          ? 'linear-gradient(135deg, rgba(124,58,237,0.06), rgba(99,102,241,0.04))'
          : 'var(--color-surface-raised)',
        border: `1px solid ${hovered ? 'rgba(124,58,237,0.25)' : 'rgba(255,255,255,0.06)'}`,
        boxShadow: hovered
          ? '0 0 40px rgba(124,58,237,0.08), 0 8px 32px rgba(0,0,0,0.2)'
          : 'none',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        backdropFilter: 'blur(12px)',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Ambient glow behind card on hover */}
      <div
        className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10"
        style={{
          background: 'radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(124,58,237,0.06), transparent 40%)',
        }}
      />

      <div>
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            {icon && (
              <div
                className="w-9 h-9 flex items-center justify-center rounded-xl transition-all duration-300"
                style={{
                  background: hovered
                    ? 'linear-gradient(135deg, rgba(124,58,237,0.25), rgba(99,102,241,0.2))'
                    : 'linear-gradient(135deg, rgba(124,58,237,0.15), rgba(99,102,241,0.1))',
                  color: hovered ? '#c4b5fd' : '#a78bfa',
                  transform: hovered ? 'rotate(6deg) scale(1.08)' : 'rotate(0) scale(1)',
                }}
              >
                {icon}
              </div>
            )}
            <div>
              <h3 className="text-[15px] font-semibold text-white leading-tight">{title}</h3>
            </div>
          </div>
          {meta && (
            <span
              className="text-[10px] font-medium uppercase tracking-wider transition-colors duration-300 whitespace-nowrap"
              style={{
                color: hovered ? 'rgba(167,139,250,0.8)' : 'rgba(255,255,255,0.25)',
              }}
            >
              {meta}
            </span>
          )}
        </div>

        {/* Description */}
        {description && (
          <p className="text-[13px] text-[var(--color-text-tertiary)] leading-relaxed mb-3">
            {description}
          </p>
        )}
      </div>

      {/* Tech badges */}
      <div className="flex flex-wrap gap-2 pt-1">
        {items.map((item) => (
          <SkillBadge key={item} name={item} />
        ))}
      </div>
    </motion.div>
  );
};