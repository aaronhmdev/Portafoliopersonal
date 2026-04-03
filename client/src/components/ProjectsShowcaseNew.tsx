import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useThemeStore, themeConfig } from '@store/themeStore'
import { ProjectModal } from './ProjectModal'

interface Project {
  id: number
  title: string
  description: string
  fullDescription: string
  technologies: string[]
  image: string
  gradient: string
  link?: string
  github?: string
  features: string[]
  impact: string
}

const projectsData: Project[] = [
  {
    id: 1,
    title: 'Sistema de Gestión',
    description: 'Plataforma integral de gestión empresarial',
    fullDescription:
      'Un sistema completo de gestión empresarial desarrollado con React y Node.js que permite manejar inventario, usuarios, reportes y análisis en tiempo real con una interfaz intuitiva y responsiva.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Tailwind CSS'],
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop',
    gradient: 'from-blue-500 to-cyan-500',
    link: '#',
    github: '#',
    features: [
      'Dashboard en tiempo real con gráficos interactivos',
      'Gestión completa de inventario con alertas',
      'Sistema de usuarios con roles y permisos',
      'Reportes exportables en PDF y Excel',
      'API REST completamente documentada',
      'Autenticación segura con JWT',
    ],
    impact:
      'Aumentó la eficiencia operativa en un 45% y redujo errores de gestión en un 60%. Utilizado por más de 50 usuarios activos mensualmente.',
  },
  {
    id: 2,
    title: 'E-commerce Avanzado',
    description: 'Tienda online con funcionalidades premium',
    fullDescription:
      'Plataforma e-commerce escalable con integraciones de pago, análisis de comportamiento del cliente y gestión de inventario automatizada. Desarrollada con React, Next.js y Firebase.',
    technologies: ['Next.js', 'Firebase', 'Stripe', 'React Query', 'TypeScript'],
    image: 'https://images.unsplash.com/photo-1460925895917-afd651913472?w=400&h=300&fit=crop',
    gradient: 'from-purple-500 to-pink-500',
    link: '#',
    github: '#',
    features: [
      'Carrito de compras persistente',
      'Integración con Stripe para pagos seguros',
      'Sistema de reseñas y calificaciones',
      'Filtros avanzados y búsqueda por IA',
      'Panel de administración completo',
      'Notificaciones en tiempo real',
    ],
    impact:
      'Generó más de $50k en ventas en el primer mes. Tasa de conversión del 3.2%, superior al promedio de la industria.',
  },
  {
    id: 3,
    title: 'Red Social',
    description: 'Aplicación de comunidad con características avanzadas',
    fullDescription:
      'Red social interactiva con feed dinámico, sistema de mensajería en tiempo real, y recomendaciones personalizadas usando algoritmos de machine learning.',
    technologies: ['React', 'Socket.io', 'GraphQL', 'PostgreSQL', 'Redux'],
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop',
    gradient: 'from-green-500 to-emerald-500',
    link: '#',
    github: '#',
    features: [
      'Mensajería en tiempo real con Socket.io',
      'Feed personalizado con algoritmo de recomendación',
      'Sistema de notificaciones push',
      'Búsqueda de usuarios avanzada',
      'Historias y contenido efímero',
      'Monetización para creadores de contenido',
    ],
    impact:
      'Alcanzó 10k usuarios activos en 3 meses. Engagement rate de 8.5% con más de 500k interacciones mensuales.',
  },
]

export const ProjectsShowcaseNew: React.FC = () => {
  const { theme } = useThemeStore()
  const colors = themeConfig[theme]
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', damping: 12 },
    },
  }

  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16 text-center"
        >
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ color: colors.text }}
          >
            Proyectos Destacados
          </h2>
          <p style={{ color: colors.textSecondary }} className="text-lg max-w-2xl mx-auto">
            Mira mis trabajos más relevantes y cómo he contribuido a soluciones innovadoras
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {projectsData.map((project) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              className="group cursor-pointer rounded-xl overflow-hidden transition-all duration-300"
              style={{
                backgroundColor: colors.bgSecondary,
                border: `1px solid ${colors.borderLight}`,
              }}
              onClick={() => setSelectedProject(project)}
            >
              {/* Image Container */}
              <div className="relative h-48 overflow-hidden">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${project.gradient} opacity-0 group-hover:opacity-40 transition-all duration-300`}
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2" style={{ color: colors.text }}>
                  {project.title}
                </h3>
                <p style={{ color: colors.textSecondary }} className="text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map((tech, idx) => (
                    <motion.span
                      key={idx}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      whileHover={{ scale: 1.05 }}
                      className="px-2 py-1 text-xs rounded-full"
                      style={{
                        backgroundColor: colors.bgLight,
                        color: colors.primary,
                        border: `1px solid ${colors.primary}`,
                      }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span style={{ color: colors.textSecondary }} className="text-xs px-2 py-1">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>

                {/* CTA Button */}
                <motion.button
                  onClick={() => setSelectedProject(project)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full py-2 rounded-lg font-semibold transition-all"
                  style={{
                    backgroundColor: colors.primary,
                    color: colors.bg === '#ffffff' ? '#000' : '#fff',
                  }}
                >
                  Ver Proyecto
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
