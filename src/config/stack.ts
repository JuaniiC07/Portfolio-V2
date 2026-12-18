export const stack = {
  categories: [
    {
      title: 'Lenguajes',
      items: [
        { name: 'JavaScript', icon: '$\u00A0' },
        { name: 'TypeScript', icon: '$\u00A0' },
        { name: 'Java', icon: '$\u00A0' },
        { name: 'C', icon: '$\u00A0' },
        { name: 'SQL', icon: '$\u00A0' },
      ],
    },
    {
      title: 'Frontend',
      items: [
        { name: 'React', icon: '$\u00A0' },
        { name: 'Angular', icon: '$\u00A0' },
        { name: 'Vite', icon: '$\u00A0' },
        { name: 'HTML5', icon: '$\u00A0' },
        { name: 'CSS3', icon: '$\u00A0' },
        { name: 'Tailwind CSS', icon: '$\u00A0' },
      ],
    },
    {
      title: 'Backend & Herramientas',
      items: [
        { name: 'Node.js', icon: '$\u00A0' },
        { name: 'npm', icon: '$\u00A0' },
        { name: 'APIs REST', icon: '$\u00A0' },
        { name: 'MySQL', icon: '$\u00A0' },
      ],
    },
    {
      title: '3D & Animación',
      items: [
        { name: 'React Three Fiber', icon: '$\u00A0' },
        { name: 'Three.js', icon: '$\u00A0' },
        { name: 'GSAP', icon: '$\u00A0' },
        { name: 'Framer Motion', icon: '$\u00A0' },
      ],
    },
    {
      title: 'Control de versiones',
      items: [
        { name: 'Git', icon: '$\u00A0' },
        { name: 'GitHub', icon: '$\u00A0' },
      ],
    },
  ],
};

export interface StackItem {
  name: string;
  icon: string;
}

export interface StackCategory {
  title: string;
  items: StackItem[];
}