import React from 'react';
import { projects } from '@/config';
import { Github, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

export const ProjectsSection: React.FC = () => {
  return (
    <div className="container mx-auto px-4 md:px-8 max-w-6xl py-16 md:py-24">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="font-display text-4xl md:text-5xl font-bold text-text-strong mb-4">
          Proyectos Destacados
        </h2>
        <p className="text-lg text-text-muted max-w-2xl mx-auto">
          Una selección de proyectos que reflejan mi enfoque en soluciones técnicas y UX
        </p>
      </motion.div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group bg-surface border border-border rounded-xl overflow-hidden shadow-lg hover:shadow-xl hover:border-accent/40 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              {/* Project Image */}
              <div className="relative aspect-video w-full overflow-hidden bg-background/50 border-b border-border">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-text-strong mb-2 group-hover:text-accent transition-colors">
                  {project.name}
                </h3>
                
                <p className="text-text-muted text-sm mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs font-mono bg-border/60 text-text-muted rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Links */}
            <div className="px-6 pb-6 pt-0 flex gap-3">
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-border/60 rounded-full text-text-muted hover:text-accent hover:bg-accent/10 transition-all"
                  aria-label={`Ver código fuente de ${project.name}`}
                >
                  <Github size={18} />
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-border/60 rounded-full text-text-muted hover:text-accent hover:bg-accent/10 transition-all"
                  aria-label={`Ver demo de ${project.name}`}
                >
                  <ExternalLink size={18} />
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ProjectsSection;