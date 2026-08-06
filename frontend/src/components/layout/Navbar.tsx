import { useState, useEffect, useRef, useMemo } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../common/Button';
import { Container } from '../common/Container';
import { SocialLink } from '../ui/SocialLink';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const closeMenuRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const preferReducedMotion = useReducedMotionPreference();

  const sectionIds = useMemo(() => navLinks.map((link) => link.href.replace('#', '')), []);
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      firstLinkRef.current?.focus();
    } else {
      document.body.style.overflow = 'unset';
      hamburgerRef.current?.focus();
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const getLinkClass = (id: string) => {
    const isActive = activeSection === id;
    return `relative group text-sm transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400 rounded-lg px-3 py-2 min-h-[44px] flex items-center ${
      isActive ? 'text-white font-medium' : 'text-[var(--color-text-tertiary)] hover:text-white hover:bg-white/5'
    }`;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[var(--color-surface-base)]/85 backdrop-blur-xl border-b border-[rgba(255,255,255,0.05)] shadow-lg shadow-black/20'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <Container>
        <div className="flex items-center justify-between h-16 md:h-20">
          <a
            href="#home"
            className="group flex items-center gap-3 text-white font-semibold text-lg tracking-tight hover:opacity-100 transition-opacity focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400 rounded"
            aria-label="Tushar Hedau – go to home"
          >
            <div className="w-9 h-9 flex items-center justify-center bg-gradient-to-br from-violet-600 to-indigo-600 rounded-xl shadow-lg shadow-violet-500/20">
              <span className="text-white font-bold text-sm">TH</span>
            </div>
            <span className="group-hover:text-gradient transition-all duration-300 hidden sm:inline">
              <span className="font-light text-[var(--color-text-tertiary)] text-base">/ </span>
              Tushar Hedau
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className={getLinkClass(link.href.replace('#', ''))}>
                <span className="relative z-10">{link.name}</span>
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <SocialLink href="https://github.com/TusharHedau" label="Visit Tushar's GitHub profile">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385c.6.105.825-.255.825-.57c0-.285-.015-1.23-.015-2.235c-3.015.555-3.795-.735-4.035-1.41c-.135-.345-.72-1.41-1.23-1.695c-.42-.225-1.02-.78-.015-.795c.945-.015 1.62.87 1.845 1.23c1.08 1.815 2.805 1.305 3.495.99c.105-.78.42-1.305.765-1.605c-2.67-.3-5.46-1.335-5.46-5.925c0-1.305.465-2.385 1.23-3.225c-.12-.3-.54-1.53.12-3.18c0 0 1.005-.315 3.3 1.23c.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23c.66 1.65.24 2.88.12 3.18c.765.84 1.23 1.905 1.23 3.225c0 4.605-2.805 5.625-5.475 5.925c.435.375.81 1.095.81 2.22c0 1.605-.015 2.895-.015 3.3c0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </SocialLink>
            <SocialLink href="https://linkedin.com/in/tushar-hedau-606648291" label="Visit Tushar's LinkedIn profile">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037c-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85c3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065a2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </SocialLink>
            <Button as="a" href="/Tushar_Hedau_Resume.pdf" variant="primary" target="_blank" rel="noopener noreferrer" download>
              Resume
            </Button>
          </div>

          <button
            ref={hamburgerRef}
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-[var(--color-text-tertiary)] hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400 rounded min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: preferReducedMotion ? 0 : 0.3 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
              aria-hidden="true"
              onClick={() => setIsOpen(false)}
            />

            <motion.div
              id="mobile-nav"
              role="dialog"
              aria-label="Mobile navigation"
              aria-modal="true"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{
                type: preferReducedMotion ? 'tween' : 'spring',
                stiffness: 300,
                damping: 30,
                duration: preferReducedMotion ? 0 : undefined,
              }}
              className="fixed top-0 right-0 h-full w-full sm:w-80 max-w-[100vw] z-50 bg-[var(--color-surface-base)] border-l border-[var(--color-surface-muted)] md:hidden"
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-6 border-b border-[var(--color-surface-muted)]">
                  <span className="text-white font-semibold text-lg">Menu</span>
                  <button
                    ref={closeMenuRef}
                    onClick={() => setIsOpen(false)}
                    className="p-2 text-[var(--color-text-tertiary)] hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400 rounded min-h-[44px] min-w-[44px] flex items-center justify-center"
                    aria-label="Close navigation menu"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
                <nav className="flex flex-col p-6 gap-1" aria-label="Mobile navigation links">
                  {navLinks.map((link, index) => (
                    <motion.a
                      key={link.name}
                      ref={index === 0 ? firstLinkRef : undefined}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      initial={preferReducedMotion ? {} : { opacity: 0, x: preferReducedMotion ? 0 : 20 }}
                      animate={preferReducedMotion ? {} : { opacity: 1, x: 0 }}
                      transition={{ delay: preferReducedMotion ? 0 : 0.05 * index }}
                      className={`px-6 py-4 text-lg font-semibold rounded-xl transition-all mb-1 ${
                        activeSection === link.href.replace('#', '')
                          ? 'bg-gradient-to-r from-violet-500/20 to-indigo-500/20 text-white'
                          : 'text-[var(--color-text-tertiary)] hover:bg-gradient-to-r hover:from-violet-500 hover:to-indigo-500 hover:text-white'
                      }`}
                    >
                      {link.name}
                    </motion.a>
                  ))}
                  <div className="flex items-center gap-5 mt-6 pt-4 border-t border-[var(--color-surface-muted)]">
                    <SocialLink href="https://github.com/TusharHedau" label="GitHub profile">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385c.6.105.825-.255.825-.57c0-.285-.015-1.23-.015-2.235c-3.015.555-3.795-.735-4.035-1.41c-.135-.345-.72-1.41-1.23-1.695c-.42-.225-1.02-.78-.015-.795c.945-.015 1.62.87 1.845 1.23c1.08 1.815 2.805 1.305 3.495.99c.105-.78.42-1.305.765-1.605c-2.67-.3-5.46-1.335-5.46-5.925c0-1.305.465-2.385 1.23-3.225c-.12-.3-.54-1.53.12-3.18c0 0 1.005-.315 3.3 1.23c.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23c.66 1.65.24 2.88.12 3.18c.765.84 1.23 1.905 1.23 3.225c0 4.605-2.805 5.625-5.475 5.925c.435.375.81 1.095.81 2.22c0 1.605-.015 2.895-.015 3.3c0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                      </svg>
                    </SocialLink>
                    <SocialLink href="https://linkedin.com/in/tushar-hedau-606648291" label="LinkedIn profile">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037c-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85c3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065a2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    </SocialLink>
                  </div>
                </nav>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};