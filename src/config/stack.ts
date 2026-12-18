import { SiJavascript, SiTypescript, SiMysql, SiNpm, SiGit, SiGithub, SiReact, SiAngular, SiVite, SiTailwindcss, SiHtml5, SiCss, SiNodedotjs, SiThreedotjs, SiGatsby, SiFramer } from 'react-icons/si';

export const stack = {
  categories: [
    {
      title: 'Lenguajes',
      items: [
        { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
        { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
        { name: 'Java', icon: SiJavascript, color: '#ED8B00' },
        { name: 'SQL', icon: SiMysql, color: '#4479A3' },
      ],
    },
    {
      title: 'Frontend',
      items: [
        { name: 'React', icon: SiReact, color: '#61DAFB' },
        { name: 'Angular', icon: SiAngular, color: '#DD0031' },
        { name: 'Vite', icon: SiVite, color: '#646CFF' },
        { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
        { name: 'CSS3', icon: SiCss, color: '#1572B6' },
        { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#065F46' },
      ],
    },
    {
      title: 'Backend & Herramientas',
      items: [
        { name: 'Node.js', icon: SiNodedotjs, color: '#685349' },
        { name: 'npm', icon: SiNpm, color: '#CB3837' },
        { name: 'APIs REST', icon: SiGatsby, color: '#FF6B35' },
        { name: 'MySQL', icon: SiMysql, color: '#4479A3' },
      ],
    },
    {
      title: '3D & Animación',
      items: [
        { name: 'React Three Fiber', icon: SiThreedotjs, color: '#000000' },
        { name: 'Three.js', icon: SiThreedotjs, color: '#000000' },
        { name: 'GSAP', icon: SiGatsby, color: '#18BE2B' },
        { name: 'Framer Motion', icon: SiFramer, color: '#000000' },
      ],
    },
    {
      title: 'Control de versiones',
      items: [
        { name: 'Git', icon: SiGit, color: '#F05139' },
        { name: 'GitHub', icon: SiGithub, color: '#FFFFFF' },
      ],
    },
  ],
};

export interface StackItem {
  name: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  color: string;
}

export interface StackCategory {
  title: string;
  items: StackItem[];
}