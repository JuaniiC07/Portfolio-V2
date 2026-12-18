import React, { useState, useEffect } from 'react';

export const ScrollProgress: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollY = window.scrollY;
      const documentHeight = document.documentElement.scrollHeight;
      const windowHeight = window.window.innerHeight;
      const height = documentHeight - windowHeight;
      const progress = scrollY / height;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    updateScrollProgress();

    return () => window.removeEventListener('scroll', updateScrollProgress);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-0.5 h-full bg-accent/20 z-50 overflow-hidden">
      <div 
        className="h-full w-full bg-accent transition-all duration-100"
        style={{ height: `${scrollProgress * 100}%` }}
      />
    </div>
  );
};