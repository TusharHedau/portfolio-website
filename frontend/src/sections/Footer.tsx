import { Container } from '../components/common/Container';
import { Button } from '../components/common/Button';
import { SocialLink } from '../components/ui/SocialLink';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--color-surface-muted)] bg-[var(--color-surface-base)]" aria-label="Site footer">
      <Container className="py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          <div>
            <h2 className="text-xl font-semibold text-white mb-2">Tushar Hedau</h2>
            <p className="text-sm text-[var(--color-text-secondary)] font-medium mb-3">Java Backend Developer</p>
            <p className="text-sm text-[var(--color-text-tertiary)] leading-relaxed max-w-xs">
              Building scalable backend systems with Java &amp; Spring Boot.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Navigation</h3>
            <nav aria-label="Footer navigation" className="flex flex-col gap-2.5">
              <a href="#about" className="text-sm text-[var(--color-text-tertiary)] hover:text-white transition-colors w-fit">About</a>
              <a href="#experience" className="text-sm text-[var(--color-text-tertiary)] hover:text-white transition-colors w-fit">Experience</a>
              <a href="#skills" className="text-sm text-[var(--color-text-tertiary)] hover:text-white transition-colors w-fit">Skills</a>
              <a href="#projects" className="text-sm text-[var(--color-text-tertiary)] hover:text-white transition-colors w-fit">Projects</a>
              <a href="#education" className="text-sm text-[var(--color-text-tertiary)] hover:text-white transition-colors w-fit">Education</a>
              <a href="#contact" className="text-sm text-[var(--color-text-tertiary)] hover:text-white transition-colors w-fit">Contact</a>
            </nav>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Connect</h3>
            <div className="flex flex-col gap-3">
              <SocialLink href="https://github.com/TusharHedau" label="Visit Tushar's GitHub profile">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385c.6.105.825-.255.825-.57c0-.285-.015-1.23-.015-2.235c-3.015.555-3.795-.735-4.035-1.41c-.135-.345-.72-1.41-1.23-1.695c-.42-.225-1.02-.78-.015-.795c.945-.015 1.62.87 1.845 1.23c1.08 1.815 2.805 1.305 3.495.99c.105-.78.42-1.305.765-1.605c-2.67-.3-5.46-1.335-5.46-5.925c0-1.305.465-2.385 1.23-3.225c-.12-.3-.54-1.53.12-3.18c0 0 1.005-.315 3.3 1.23c.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23c.66 1.65.24 2.88.12 3.18c.765.84 1.23 1.905 1.23 3.225c0 4.605-2.805 5.625-5.475 5.925c.435.375.81 1.095.81 2.22c0 1.605-.015 2.895-.015 3.3c0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </SocialLink>
              <SocialLink href="https://linkedin.com/in/tushar-hedau-606648291" label="Visit Tushar's LinkedIn profile">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037c-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85c3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065a2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </SocialLink>
              <Button as="a" href="/Tushar_Hedau_Resume.pdf" variant="secondary" className="!w-fit" target="_blank" rel="noopener noreferrer" download>
                Resume
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[var(--color-surface-muted)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[var(--color-text-tertiary)]">
            © {currentYear} Tushar Hedau
          </p>
          <Button as="a" href="#top" variant="secondary" className="!w-fit !text-xs">
            Back to Top
          </Button>
        </div>
      </Container>
    </footer>
  );
};
