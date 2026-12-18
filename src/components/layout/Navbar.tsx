import React, { useState, useEffect, useRef } from 'react';
import { cn } from '@/utils/cn';
import { Menu, X, Download } from 'lucide-react';
import { contact } from '@/config';

interface NavbarProps {
  heroRef: React.RefObject<HTMLElement>;
  projectsRef: React.RefObject<HTMLElement>;
  stackRef: React.RefObject<HTMLElement>;
  contactRef: React.RefObject<HTMLElement>;
}

const navigationItems = [
  { name: 'Inicio', href: '#hero' },
  { name: 'Proyectos', href: '#projects' },
  { name: 'Tecnologías', href: '#stack' },
  { name: 'Contacto', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ heroRef, projectsRef, stackRef, contactRef }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const sections = [heroRef.current, projectsRef.current, stackRef.current, contactRef.current];

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '0px 0px -50% 0px',
        threshold: 0.5,
      }
    );

    sections.forEach((section) => {
      if (section) observerRef.current?.observe(section);
    });

    return () => {
      observerRef.current?.disconnect();
    };
  }, [heroRef, projectsRef, stackRef, contactRef]);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border transition-all duration-300">
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between h-16">
        {/* Logo / Brand */}
        <button
          onClick={() => scrollToSection('#hero')}
          className="text-text-strong font-display font-bold text-lg hover:text-accent transition-colors"
          aria-label="Ir a inicio"
        >
          JMC
        </button>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {navigationItems.map((item) => (
            <button
              key={item.name}
              onClick={() => scrollToSection(item.href)}
              className={cn(
                'text-sm font-medium transition-colors',
                activeSection === item.href.substring(1) 
                  ? 'text-accent' 
                  : 'text-text hover:text-accent'
              )}
            >
              {item.name}
            </button>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-md text-text hover:bg-surface transition-colors"
          aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* CV Download Button (Desktop) */}
        <a
          href={contact.cvUrl}
          download="Juanmanuel_Ciardi_CV.pdf"
          className="hidden md:flex items-center gap-2 px-4 py-2 border border-accent text-accent rounded-full hover:bg-accent/10 transition-colors font-mono text-sm"
          aria-label="Descargar CV"
        >
          <Download size={16} />
          <span>CV</span>
        </a>

        {/* Mobile Menu */}
        <div 
          className={cn(
            'absolute top-full left-0 right-0 bg-background/95 backdrop-blur-md border-b border-border',
            'md:hidden transition-transform duration-300 ease-out',
            isOpen ? 'transform translate-y-0' : 'transform -translate-y-full'
          )}
        >
          <div className="flex flex-col py-4 px-6 space-y-4">
            {navigationItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className={cn(
                  'w-full text-left text-base font-medium transition-colors',
                  activeSection === item.href.substring(1) 
                    ? 'text-accent' 
                    : 'text-text hover:text-accent'
                )}
              >
                {item.name}
              </button>
            ))}
            <a
              href={contact.cvUrl}
              download="Juanmanuel_Ciardi_CV.pdf"
              className="w-full text-left flex items-center gap-2 px-4 py-2 border border-accent text-accent rounded-full hover:bg-accent/10 transition-colors font-mono text-sm"
              aria-label="Descargar CV"
            >
              <Download size={16} />
              <span>CV</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};