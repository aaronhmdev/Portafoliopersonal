#!/usr/bin/env node

/**
 * 🎨 Personalización del Portafolio
 * 
 * Este archivo contiene todas las personalizaciones de tu portafolio
 * Modifica los valores según tu información personal
 */

export const personalInfo = {
  // Información personal
  fullName: 'Tu Nombre Completo',
  headline: 'Ingeniero de Sistemas | Full Stack Developer',
  description: `Desarrollador apasionado por crear soluciones web modernas, escalables y de alto rendimiento. 
    Especializado en React, Node.js y tecnologías cloud. Me encanta resolver problemas complejos con código limpio y arquitectura sólida.`,
  
  // Contacto
  email: 'tu.email@ejemplo.com',
  phone: '+57 123 456 7890',
  location: 'Tu Ciudad, País',
  
  // Redes sociales
  social: {
    github: 'https://github.com/tuusuario',
    linkedin: 'https://linkedin.com/in/tuusuario',
    twitter: 'https://twitter.com/tuusuario',
    portfolio: 'https://tuportafolio.com',
  },
}

export const skills = {
  frontend: [
    'HTML/CSS',
    'JavaScript (ES6+)',
    'TypeScript',
    'React.js',
    'React Hooks',
    'Tailwind CSS',
    'Framer Motion',
    'GSAP',
    'Responsive Design',
  ],
  backend: [
    'Node.js',
    'Express.js',
    'REST APIs',
    'SQL (PostgreSQL)',
    'NoSQL (MongoDB)',
    'Authentication (JWT)',
    'Database Design',
    'Deployment',
  ],
  tools: [
    'Git/GitHub',
    'VS Code',
    'Vercel',
    'npm/yarn',
    'Docker',
    'Figma',
    'DevTools',
    'Postman',
  ],
}

export const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: `Plataforma de compras completa con carrito persistente, checkout seguro, 
      panel de administración y análisis de ventas en tiempo real.`,
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Tailwind'],
    image: '🛍️',
    highlights: [
      'Autenticación con JWT',
      'Integración con Stripe',
      'Dashboard analytics',
      'Admin panel',
    ],
    demoUrl: '#',
    codeUrl: 'https://github.com',
    startDate: '2023-06',
    endDate: '2023-09',
  },
  {
    id: 2,
    title: 'Task Management App',
    description: `Aplicación de gestión de tareas con sincronización en tiempo real, 
      colaboración entre equipos, y notificaciones automáticas.`,
    technologies: ['React', 'Firebase', 'TypeScript', 'Framer Motion'],
    image: '✅',
    highlights: [
      'Real-time sync',
      'Colaboración',
      'Notificaciones',
      'Dark mode',
    ],
    demoUrl: '#',
    codeUrl: 'https://github.com',
    startDate: '2023-03',
    endDate: '2023-05',
  },
  {
    id: 3,
    title: 'Analytics Dashboard',
    description: `Dashboard interactivo con visualización de datos, gráficos personalizables,
      exportación de reportes y predicción de tendencias.`,
    technologies: ['React', 'Chart.js', 'Express', 'PostgreSQL'],
    image: '📊',
    highlights: [
      'Gráficos interactivos',
      'Reportes PDF',
      'Data visualization',
      'Performance optimized',
    ],
    demoUrl: '#',
    codeUrl: 'https://github.com',
    startDate: '2023-01',
    endDate: '2023-02',
  },
]

export const experience = [
  {
    type: 'experience',
    title: 'Senior Full Stack Developer',
    company: 'Tech Company XYZ',
    location: 'Ciudad, País',
    description: `Desarrollo de aplicaciones web escalables con React y Node.js. 
      Liderazgo técnico y mentoring de juniors.`,
    startDate: '2023-06',
    endDate: 'Presente',
    achievements: [
      'Implementé arquitectura microservicios',
      'Reduje tiempo de carga en 40%',
      'Mentoricé a 3 developers juniors',
    ],
  },
  {
    type: 'experience',
    title: 'Full Stack Developer',
    company: 'Startup ABC',
    location: 'Ciudad, País',
    description: `Desarrollo full stack de plataforma de SaaS desde cero. 
      Responsable de frontend, backend e infraestructura.`,
    startDate: '2022-09',
    endDate: '2023-05',
    achievements: [
      'Lancé MVP en 3 meses',
      '2000+ usuarios activos',
      'Integración con 5+ APIs externas',
    ],
  },
  {
    type: 'education',
    title: 'Ingeniero de Sistemas',
    company: 'Universidad Nacional',
    location: 'Ciudad, País',
    description: `Formación en ingeniería de software, sistemas operativos, bases de datos y redes.`,
    startDate: '2018',
    endDate: '2023',
    achievements: [
      'Promedio: 4.2/5.0',
      'Tesis sobre arquitecturas cloud',
      'Beca académica completa',
    ],
  },
  {
    type: 'education',
    title: 'Full Stack Web Development',
    company: 'Plataforma Online (Udemy)',
    location: 'Online',
    description: `Certificación profesional en desarrollo full stack: React, Node.js, MongoDB y deployment.`,
    startDate: '2022',
    endDate: '2023',
    achievements: [
      'Certificado completado',
      '95% de calificación',
      'Proyectos capstone presentados',
    ],
  },
]

export const education = [
  {
    degree: 'Ingeniero de Sistemas',
    institution: 'Universidad Nacional',
    field: 'Computer Science',
    year: 2023,
    gpa: '4.2/5.0',
    highlights: ['Beca completa', 'Thesis: Cloud Architectures'],
  },
]

export const certifications = [
  {
    name: 'Full Stack Web Development',
    issuer: 'Udemy',
    date: '2023-05',
    url: 'https://udemy.com',
  },
  {
    name: 'AWS Certified Solutions Architect',
    issuer: 'Amazon Web Services',
    date: '2023-03',
    url: 'https://aws.amazon.com',
  },
  {
    name: 'Google Cloud Professional Developer',
    issuer: 'Google Cloud',
    date: '2022-12',
    url: 'https://google.com',
  },
]

export const colorsTheme = {
  primary: '#0F172A',      // Azul oscuro
  secondary: '#38BDF8',    // Celeste
  accent: '#22C55E',       // Verde
  lightBg: '#F8FAFC',      // Blanco roto
  darkBg: '#0F172A',       // Fondo oscuro
  textPrimary: '#FFFFFF',  // Blanco
  textSecondary: '#D1D5DB', // Gris claro
  border: '#334155',       // Gris medio
}

export const animationSettings = {
  duration: {
    fast: 0.3,
    normal: 0.5,
    slow: 0.8,
    verySlow: 1.2,
  },
  delay: {
    none: 0,
    short: 0.1,
    medium: 0.2,
    long: 0.3,
  },
  easing: {
    easeIn: [0.4, 0, 1, 1],
    easeOut: [0, 0, 0.2, 1],
    easeInOut: [0.4, 0, 0.2, 1],
  },
}

export default {
  personalInfo,
  skills,
  projects,
  experience,
  education,
  certifications,
  colorsTheme,
  animationSettings,
}
