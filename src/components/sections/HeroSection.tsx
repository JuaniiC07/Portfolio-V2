import React from 'react';
import { personal } from '@/config';
import { motion } from 'framer-motion';
import { HeroBackground3D } from '@/components/three';

export const HeroSection: React.FC = () => {
  const scrollToProjects = () => {
    const element = document.querySelector('#projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="container mx-auto px-4 md:px-8 max-w-6xl min-h-[80vh] grid grid-cols-1 md:grid-cols-2 gap-12 items-center z-10">
      {/* Columna Izquierda: Información */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span className="text-accent font-mono text-sm tracking-widest uppercase mb-4 block">Hola, mi nombre es</span>
        <h1 className="font-display text-3xl md:text-5xl font-bold text-text-strong mb-6 leading-tight">
          {personal.name}
        </h1>
        <p className="text-lg md:text-xl text-text-muted font-light mb-8">
          {personal.title}
        </p>
        <p className="text-base md:text-lg text-text-muted leading-relaxed mb-10">
          {personal.bio}
        </p>
        <motion.button 
          onClick={scrollToProjects}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-6 md:px-8 py-2 md:py-3 bg-transparent border border-accent text-accent hover:bg-accent hover:text-background transition-colors duration-300 font-mono cursor-pointer"
        >
          Ver Proyectos
        </motion.button>
      </motion.div>

      {/* Columna Derecha: Animación 3D */}
      <div className="relative h-[300px] md:h-[600px] w-full">
        <HeroBackground3D />
      </div>
    </div>
  );
};

export default HeroSection;