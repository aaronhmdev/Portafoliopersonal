// Utilidades para ambiente
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export const isProduction = import.meta.env.PROD
export const isDevelopment = import.meta.env.DEV

// Datos del portafolio - Cambiar aquí tus datos personales
export const portfolio = {
  name: 'Tu Nombre Completo',
  title: 'Ingeniero de Sistemas | Full Stack Developer',
  description:
    'Desarrollador apasionado por crear soluciones web modernas, escalables y de alto rendimiento. Especializado en React, Node.js y tecnologías cloud.',
  email: 'tu@email.com',
  phone: '+57 123 456 7890',
  location: 'Tu Ciudad, Tu País',

  social: {
    github: 'https://github.com/tuusuario',
    linkedin: 'https://linkedin.com/in/tuusuario',
    twitter: 'https://twitter.com/tuusuario',
    email: 'tu@email.com',
  },

  skills: {
    frontend: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Next.js'],
    backend: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'APIs REST'],
    tools: ['Git', 'Docker', 'Vercel', 'VS Code', 'Figma'],
  },

  projects: [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Plataforma de compras completa con carrito, checkout y panel administrativo.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      image: '🛍️',
      links: {
        demo: '#',
        code: 'https://github.com',
      },
    },
    // Agregar más proyectos aquí
  ],
}

// Constantes de animación
export const ANIMATION_DURATIONS = {
  fast: 0.3,
  normal: 0.5,
  slow: 0.8,
}

export const ANIMATION_DELAYS = {
  none: 0,
  short: 0.1,
  medium: 0.2,
  long: 0.3,
}
