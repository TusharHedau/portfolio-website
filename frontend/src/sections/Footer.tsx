import { Container } from '../components/common/Container';
import { Button } from '../components/common/Button';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[var(--color-surface-base)] border-t border-[rgba(255,255,255,0.06)]" aria-label="Site footer">
      <Container className="py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <p className="text-sm font-semibold text-white">Tushar Hedau</p>
            <p className="text-xs text-[var(--color-text-tertiary)] mt-0.5">
              © {currentYear} Tushar Hedau. All rights reserved.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <a href="#about" className="text-xs text-[var(--color-text-secondary)] hover:text-violet-400 transition-colors">About</a>
            <a href="#experience" className="text-xs text-[var(--color-text-secondary)] hover:text-violet-400 transition-colors">Experience</a>
            <a href="#projects" className="text-xs text-[var(--color-text-secondary)] hover:text-violet-400 transition-colors">Projects</a>
            <a href="#contact" className="text-xs text-[var(--color-text-secondary)] hover:text-violet-400 transition-colors">Contact</a>
            <Button as="a" href="#home" variant="ghost" className="!w-fit !text-xs !py-1 text-[var(--color-text-tertiary)] ml-2">
              Back to Top
            </Button>
          </div>
        </div>
      </Container>
    </footer>
  );
};