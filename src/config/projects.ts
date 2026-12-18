// TODO: Add screenshots/mockups for each project
// TODO: Verify and add live demo URLs if available

export const projects = [
  {
    id: 'el-mister',
    name: 'El Mister',
    description: 'Gestión de carrera de FC 26 con motor de juego integrado, lectura y escritura de datos mediante Live Editor.',
    problem: 'Gestionar de forma eficiente la carrera de un jugador de FC 26, centralizando estadísticas, progreso y datos de juego en una sola plataforma.',
    tech: ['React 18', 'TypeScript', 'Tailwind CSS 4', 'Vite 6', 'Node.js', 'Electron'],
    image: 'https://raw.githubusercontent.com/JuaniiC07/el-mister-v3/main/screenshot.png',
    repo: 'https://github.com/JuaniiC07/el-mister-v3',
    demo: null,
  },
  {
    id: 'wonder-way',
    name: 'Wonder Way',
    description: 'Herramienta de planificación de viajes que permite explorar y organizar visitas a hoteles, atracciones y restaurantes.',
    problem: 'Facilitar la planificación de viajes integrando datos en tiempo real de la API de Tripadvisor con un backend local ligero.',
    tech: ['Angular', 'TypeScript', 'Tripadvisor API', 'json-server', 'Google Maps API'],
    image: 'https://raw.githubusercontent.com/soypato/WonderWay/main/assets/screenshot.png',
    repo: 'https://github.com/soypato/WonderWay',
    demo: null,
  },
  {
    id: 'pandy-task',
    name: 'PandyTask',
    description: 'Aplicación de escritorio para gestión de tareas con un sistema de recompensas basado en pandas.',
    problem: 'Organizar tareas personales de forma motivadora, combinando productividad con un sistema de recompensas visual y atractivo.',
    tech: ['Java', 'JavaFX'],
    image: 'https://raw.githubusercontent.com/soypato/PandyTask/main/screenshot.png',
    repo: 'https://github.com/soypato/PandyTask',
    demo: null,
  },
] as const;

export type ProjectId = typeof projects[number]['id'];