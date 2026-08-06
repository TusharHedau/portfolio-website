import { Navbar } from './components/layout/Navbar';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Experience } from './sections/Experience';
import { Skills } from './sections/Skills';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { lazy, Suspense } from 'react';

const Projects = lazy(() => import('./sections/Projects').then(module => ({ default: module.Projects })));
const Education = lazy(() => import('./sections/Education').then(module => ({ default: module.Education })));
const Certifications = lazy(() => import('./sections/Certifications').then(module => ({ default: module.Certifications })));
const GitHub = lazy(() => import('./sections/GitHub').then(module => ({ default: module.GitHub })));
const Contact = lazy(() => import('./sections/Contact').then(module => ({ default: module.Contact })));
const Footer = lazy(() => import('./sections/Footer').then(module => ({ default: module.Footer })));

function App() {
  return (
    <ErrorBoundary>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <div id="top" />
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Suspense fallback={<div className="min-h-[600px]" aria-hidden="true" />}>
          <Projects />
        </Suspense>
        <Suspense fallback={<div className="min-h-[400px]" aria-hidden="true" />}>
          <Education />
        </Suspense>
        <Suspense fallback={<div className="min-h-[300px]" aria-hidden="true" />}>
          <Certifications />
        </Suspense>
<<<<<<< HEAD
=======
        <Suspense fallback={<div className="min-h-[300px]" aria-hidden="true" />}>
          <Resume />
        </Suspense>
>>>>>>> 856f1625fe432d4e52105f713b3b9d2eb303aa66
        <Suspense fallback={<div className="min-h-[400px]" aria-hidden="true" />}>
          <GitHub />
        </Suspense>
        <Suspense fallback={<div className="min-h-[400px]" aria-hidden="true" />}>
          <Contact />
        </Suspense>
      </main>

      <Suspense fallback={<div className="h-32" />}>
        <Footer />
      </Suspense>
    </ErrorBoundary>
  );
}

export default App;
