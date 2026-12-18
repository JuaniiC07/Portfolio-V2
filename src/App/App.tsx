import { useEffect, useRef, lazy, Suspense } from 'react';
import { Navbar } from '@/components/layout';
import { Footer } from '@/components/layout';
import { HeroSection } from '@/components/sections';
import { ScrollProgress } from '@/components/ui';

// Lazy load sections
const ProjectsSection = lazy(() => import('@/components/sections/ProjectsSection'));
const StackSection = lazy(() => import('@/components/sections/StackSection'));
const ContactSection = lazy(() => import('@/components/sections/ContactSection'));

export function App() {
  const heroRef = useRef<HTMLElement>(null);
  const projectsRef = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      document.body.classList.add('reduced-motion');
    }
    const handleChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        document.body.classList.add('reduced-motion');
      } else {
        document.body.classList.remove('reduced-motion');
      }
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return (
    <div className="relative min-h-screen font-body bg-background text-text overflow-x-hidden">
      <ScrollProgress />

      <Navbar 
        heroRef={heroRef}
        projectsRef={projectsRef}
        stackRef={stackRef}
        contactRef={contactRef}
      />

      <main>
        <section id="hero" ref={heroRef} className="min-h-screen flex items-center justify-center relative z-10 pt-16">
          <HeroSection />
        </section>

        <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Cargando...</div>}>
          <section id="projects" ref={projectsRef} className="border-t border-border min-h-screen flex flex-col items-center justify-center">
            <ProjectsSection />
          </section>

          <section id="stack" ref={stackRef} className="border-t border-border min-h-screen flex flex-col items-center justify-center">
            <StackSection />
          </section>

          <section id="contact" ref={contactRef} className="border-t border-border min-h-screen flex flex-col items-center justify-center">
            <ContactSection />
          </section>
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}

export default App;