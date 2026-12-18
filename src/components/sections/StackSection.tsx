import React from 'react';
import { stack } from '@/config';
import { Code, Database, Globe, Layers, GitBranch } from 'lucide-react';
import { motion } from 'framer-motion';

const getCategoryIcon = (title: string) => {
  const iconMap: Record<string, React.ElementType> = {
    'Lenguajes': Code,
    'Frontend': Globe,
    'Backend & Herramientas': Database,
    '3D & Animación': Layers,
    'Control de versiones': GitBranch,
  };
  return iconMap[title] || Code;
};

export const StackSection: React.FC = () => {
  return (
    <div className="container mx-auto px-4 md:px-8 max-w-5xl py-16 md:py-24">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="font-display text-4xl md:text-5xl font-bold text-text-strong mb-4">
          Tecnologías
        </h2>
        <p className="text-lg text-text-muted max-w-2xl mx-auto">
          Herramientas y tecnologías con las que trabajo
        </p>
      </motion.div>

      {/* Stack Categories */}
      <div className="space-y-12">
        {stack.categories.map((category, catIndex) => {
          const Icon = getCategoryIcon(category.title);
          
          return (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: catIndex * 0.1 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-accent/10 rounded-full">
                  <Icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-display text-2xl font-bold text-text-strong">
                  {category.title}
                </h3>
              </div>

              {/* Technology Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {category.items.map((item, itemIndex) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: catIndex * 0.1 + itemIndex * 0.05 }}
                    className="group flex items-center gap-3 p-4 bg-surface border border-border rounded-lg hover:border-accent/50 transition-all"
                  >
                    <div 
                      className="w-10 h-10 flex items-center justify-center rounded-lg"
                      style={{ backgroundColor: `${item.color}20` }}
                    >
                      <item.icon 
                        className="w-5 h-5" 
                        style={{ color: item.color }}
                      />
                    </div>
                    <span className="text-text font-medium group-hover:text-accent transition-colors">
                      {item.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default StackSection;