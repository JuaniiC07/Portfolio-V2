import React from 'react';
import { footer } from '@/config';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-border bg-surface py-8">
      <div className="container mx-auto px-4 md:px-8 text-center">
        <p className="text-sm text-text-muted">
          © {footer.year} {footer.name}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
};