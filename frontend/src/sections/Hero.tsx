import { useState, useEffect } from 'react';
import { motion, type Variants } from 'framer-motion';
import { Container } from '../components/common/Container';
import { Button } from '../components/common/Button';
import { CodeWindow } from '../components/ui/CodeWindow';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';
import { ArrowRight, Download } from 'lucide-react';

export const Hero = () => {
  const preferReducedMotion = useReducedMotionPreference();
  const [typedRole, setTypedRole] = useState('');

  const fullRole = "Java Backend Developer";

  useEffect(() => {
    if (preferReducedMotion) {
      setTypedRole(fullRole);
      return;
    }

    let currentText = '';
    let i = 0;

    const intervalId = setInterval(() => {
      currentText += fullRole[i];
      setTypedRole(currentText);
      i++;
      if (i === fullRole.length) {
        clearInterval(intervalId);
      }
    }, 80);

    return () => clearInterval(intervalId);
  }, [preferReducedMotion]);

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: preferReducedMotion ? 0 : 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: preferReducedMotion ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: preferReducedMotion ? 0 : 0.55, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const techStack = [
    {
      name: 'Java',
      color: '#ED8B00',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
          <path d="M8.851 18.56s-.917.534.653.714c1.902.218 2.874.187 4.969-.211 0 0 .552.346 1.321.646-4.699 2.013-10.633-.118-6.943-1.149M8.276 15.933s-1.028.762.542.924c2.032.209 3.636.227 6.413-.308 0 0 .384.389.987.602-5.679 1.661-12.007.13-7.942-1.218M13.116 11.475c1.158 1.333-.304 2.533-.304 2.533s2.939-1.518 1.589-3.418c-1.261-1.772-2.228-2.652 3.007-5.688 0 0-8.216 2.051-4.292 6.573M19.33 20.504s.679.559-.747.991c-2.712.822-11.288 1.069-13.669.033-.856-.373.75-.89 1.254-.998.527-.114.828-.093.828-.093-.953-.671-6.156 1.317-2.643 1.887 9.58 1.553 17.462-.7 14.977-1.82M9.292 13.21s-4.362 1.036-1.544 1.412c1.189.159 3.561.123 5.77-.062 1.806-.152 3.618-.477 3.618-.477s-.637.272-1.098.587c-4.429 1.165-12.986.623-10.522-.568 2.082-1.006 3.776-.892 3.776-.892M17.116 17.584c4.503-2.34 2.421-4.589.968-4.285-.355.074-.515.138-.515.138s.132-.207.385-.297c2.875-1.011 5.086 2.981-.928 4.562 0 0 .07-.062.09-.118M14.401 0s2.494 2.494-2.365 6.33c-3.896 3.077-.889 4.832 0 6.836-2.274-2.053-3.943-3.858-2.824-5.539 1.644-2.469 6.197-3.665 5.189-7.627M9.734 23.924c4.322.277 10.959-.154 11.116-2.198 0 0-.302.775-3.572 1.391-3.688.694-8.239.613-10.937.168 0 0 .553.457 3.393.639" />
        </svg>
      ),
    },
    {
      name: 'Spring Boot',
      color: '#6DB33F',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
          <path d="M21.8 1.2c-.7 1-1.4 1.9-2.2 2.7C17.5 1.5 14.9 0 12 0 5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12c0-4-2-7.6-5.2-9.8l3-1zM12 22C6.5 22 2 17.5 2 12S6.5 2 12 2c2.3 0 4.4.8 6.1 2.1l-3.5 1.6C13.8 5.3 12.9 5 12 5c-3.9 0-7 3.1-7 7s3.1 7 7 7c2.8 0 5.2-1.6 6.3-4h-4.8v-2H21c.1.7.1 1.3.1 2 0 4.4-3.6 8-8.1 8-.3 0-.7 0-1 0z" />
        </svg>
      ),
    },
    {
      name: 'REST APIs',
      color: '#61AFFE',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
          <path d="M7 8l-4 4 4 4M17 8l4 4-4 4M14 4l-4 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      ),
    },
    {
      name: 'MySQL',
      color: '#00758F',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
          <path d="M12 3C7.58 3 4 4.79 4 7v10c0 2.21 3.58 4 8 4s8-1.79 8-4V7c0-2.21-3.58-4-8-4zm0 2c3.87 0 6 1.5 6 2s-2.13 2-6 2-6-1.5-6-2 2.13-2 6-2zM6 9.39c1.53.83 3.68 1.36 6 1.36s4.47-.53 6-1.36V12c0 .5-2.13 2-6 2s-6-1.5-6-2V9.39zM6 14.39c1.53.83 3.68 1.36 6 1.36s4.47-.53 6-1.36V17c0 .5-2.13 2-6 2s-6-1.5-6-2v-2.61z" />
        </svg>
      ),
    },
    {
      name: 'Microservices',
      color: '#A855F7',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
          <path d="M4 6a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm0 10a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm0 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm8-18a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm0 10a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm8-8a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm0 10a2 2 0 1 1 0-4 2 2 0 0 1 0 4z" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M6 4h4M6 14h4M14 4h4M14 14h4M12 6v4M4 6v4M20 6v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      name: 'Docker',
      color: '#2496ED',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
          <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.186m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.185.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.185.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.186.186 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.185.186.186m5.893 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.186.186 0 00-.185-.186H5.136a.186.186 0 00-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 00.184-.185V9.006a.186.186 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.082.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338.001-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 00-.75.748 11.687 11.687 0 00.692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.723 3.1 1.137 5.275 1.137.983.003 1.963-.086 2.93-.266a12.028 12.028 0 003.823-1.389c.98-.567 1.86-1.288 2.61-2.136 1.252-1.418 1.998-2.997 2.553-4.4h.221c1.372 0 2.215-.549 2.68-1.009.309-.293.55-.65.707-1.046l.098-.288z" />
        </svg>
      ),
    },
  ];

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-4rem)] flex items-center pt-24 pb-12 md:pt-28 md:pb-16 overflow-hidden"
      aria-label="Hero section"
    >
      <div className="absolute inset-0 bg-grid" />
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(ellipse at center, rgba(124,58,237,0.08) 0%, transparent 70%)' }} />
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(ellipse at center, rgba(59,130,246,0.06) 0%, transparent 70%)' }} />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[400px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(ellipse at center, rgba(124,58,237,0.04) 0%, transparent 70%)' }} />

      {/* Subtle animated glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-violet-600/10 to-purple-600/10 rounded-full blur-3xl animate-blob pointer-events-none" />
      <div className="absolute top-1/3 right-1/3 w-80 h-80 bg-gradient-to-r from-blue-600/8 to-indigo-600/8 rounded-full blur-3xl animate-blob pointer-events-none" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-gradient-to-r from-violet-500/6 to-blue-500/6 rounded-full blur-3xl animate-blob pointer-events-none" style={{ animationDelay: '4s' }} />

      <Container className="relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
        >
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-xs text-[var(--color-text-secondary)] font-mono mb-6"
            >
              <span className="relative flex h-2 w-2">
                {preferReducedMotion ? (
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                ) : (
                  <>
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </>
                )}
              </span>
              Available for opportunities
            </motion.div>

            <motion.p variants={itemVariants} className="text-[var(--color-text-tertiary)] font-medium mb-3 text-base tracking-wide">
              Hello, I'm
            </motion.p>

            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-3 leading-[1.1]"
              style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
            >
              Tushar Hedau
            </motion.h1>

            <motion.div
              variants={itemVariants}
              className="text-xl sm:text-2xl md:text-3xl font-semibold mb-5 text-gradient flex items-center"
              style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
            >
              {typedRole}
              <span className="inline-block w-[2px] h-[1em] bg-violet-500 ml-1 animate-[blink_1s_ease-in-out_infinite]" style={{ animationDuration: '1s' }} />
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-base md:text-lg text-[var(--color-text-tertiary)] leading-relaxed max-w-xl mb-8"
            >
              I build scalable backend systems, secure REST APIs, real-time applications,
              and AI-powered products using <strong className="text-white font-semibold">Java</strong> and{' '}
              <strong className="text-white font-semibold">Spring Boot</strong>.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-3 mb-8">
              {techStack.map((tech, i) => (
                <motion.span
                  key={tech.name}
                  initial={preferReducedMotion ? {} : { opacity: 0, y: 12, scale: 0.9 }}
                  animate={preferReducedMotion ? {} : { opacity: 1, y: 0, scale: 1 }}
                  transition={preferReducedMotion ? {} : { duration: 0.4, delay: 0.8 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="group/tag relative inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium cursor-default transition-all duration-300 hover:scale-[1.05] hover:-translate-y-0.5"
                  style={{
                    background: `linear-gradient(135deg, ${tech.color}10, ${tech.color}05)`,
                    border: `1px solid ${tech.color}25`,
                    color: tech.color,
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget;
                    el.style.background = `linear-gradient(135deg, ${tech.color}20, ${tech.color}10)`;
                    el.style.borderColor = `${tech.color}50`;
                    el.style.boxShadow = `0 0 20px ${tech.color}15, 0 4px 16px ${tech.color}10`;
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget;
                    el.style.background = `linear-gradient(135deg, ${tech.color}10, ${tech.color}05)`;
                    el.style.borderColor = `${tech.color}25`;
                    el.style.boxShadow = 'none';
                  }}
                >
                  <span className="transition-transform duration-300 group-hover/tag:scale-110" style={{ color: tech.color }}>
                    {tech.icon}
                  </span>
                  <span className="font-semibold tracking-wide" style={{ color: `${tech.color}dd` }}>
                    {tech.name}
                  </span>
                </motion.span>
              ))}
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 items-center">
              <Button as="a" href="#projects" variant="primary" className="group/btn">
                <span className="flex items-center gap-1.5">
                  View Projects <ArrowRight size={15} className="group-hover/btn:translate-x-1 transition-transform" />
                </span>
              </Button>
              <Button as="a" href="/Tushar_Hedau_Resume.pdf" variant="secondary" download className="group/btn">
                <span className="flex items-center gap-1.5">
                  <Download size={15} className="group-hover/btn:translate-y-0.5 transition-transform" /> Download Resume
                </span>
              </Button>
            </motion.div>
          </div>

          <motion.div
            variants={itemVariants}
            animate={preferReducedMotion ? undefined : { y: [0, -8, 0] }}
            transition={preferReducedMotion ? undefined : { duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="lg:col-span-5 w-full max-w-lg mx-auto lg:max-w-none"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-violet-600/5 to-indigo-600/5 rounded-3xl blur-2xl" />
              <CodeWindow />
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
};