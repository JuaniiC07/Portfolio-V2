// TODO: Add screenshots/mockups for each project
// TODO: Verify and add live demo URLs if available

export const projects = [
  {
    id: 'el-mister',
    name: 'El Mister',
    description: 'Gestión de carrera de FC 26 con motor de juego integrado, lectura y escritura de datos mediante Live Editor.',
    problem: 'Gestionar de forma eficiente la carrera de un jugador de FC 26, centralizando estadísticas, progreso y datos de juego en una sola plataforma.',
    tech: ['React 18', 'TypeScript', 'Tailwind CSS 4', 'Vite 6', 'Node.js', 'Electron'],
    image: '/images/el-mister-mockup.png', // TODO: Add actual screenshot
    repo: 'https://github.com/JuaniiC07/el-mister-v3',
    demo: null, // TODO: Add live demo URL if available
  },
  {
    id: 'wonder-way',
    name: 'Wonder Way',
    description: 'Herramienta de planificación de viajes que permite explorar y organizar visitas a hoteles, atracciones y restaurantes.',
    problem: 'Facilitar la planificación de viajes integrando datos en tiempo real de la API de Tripadvisor con un backend local ligero.',
    tech: ['Angular', 'TypeScript', 'Tripadvisor API', 'json-server', 'Google Maps API'],
    image: '/images/wonder-way-mockup.png', // TODO: Add actual screenshot
    repo: 'https://github.com/soypato/WonderWay', // TODO: Verify this URL
    demo: null, // TODO: Add live demo URL if available
  },
  {
    id: 'pandy-task',
    name: 'PandyTask',
    description: 'Aplicación de escritorio para gestión de tareas con un sistema de recompensas basado en pandas.',
    problem: 'Organizar tareas personales de forma motivadora, combinando productividad con un sistema de recompensas visual y atractivo.',
    tech: ['Java', 'JavaFX'],
    image: '/images/pandy-task-mockup.png', // TODO: Add actual screenshot
    repo: 'https://github.com/soypato/PandyTask', // TODO: Verify this URL
    demo: null, // TODO: Add live demo URL if available
  },
] as const;

export type ProjectId = typeof projects[number]['id'];