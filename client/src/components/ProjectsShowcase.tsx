import React from 'react'
import { motion } from 'framer-motion'
import { useThemeStore, themeConfig } from '@store/themeStore'

interface Project {
  id: number
  title: string
  description: string
  tags: string[]
  gradient: string
  icon: string
}

const projects: Project[] = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'Plataforma de compras con carrito de compras, pagos y análisis',
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    gradient: 'from-blue-500 to-cyan-500',
    icon: '🛍️',
  },
  {
    id: 2,
    title: 'Social Media App',
    description: 'Red social con feed en tiempo real, mensajes y notificaciones',
    tags: ['React', 'Firebase', 'Redux', 'Socket.io'],
    gradient: 'from-purple-500 to-pink-500',
    icon: '💬',
  },
  {
    id: 3,
    title: 'Project Management Tool',
    description: 'Herramienta de gestión de proyectos con tableros Kanban',
    tags: ['React', 'TypeScript', 'PostgreSQL', 'GraphQL'],
    gradient: 'from-green-500 to-emerald-500',
    icon: '📊',
  },
  {
    id: 4,
    title: 'AI Chat Application',
    description: 'Chatbot inteligente con IA usando OpenAI API',
    tags: ['React', 'OpenAI', 'Python', 'FastAPI'],
    gradient: 'from-orange-500 to-red-500',
    icon: '🤖',
  },
]

export const ProjectsShowcase: React.FC = () => {
  const theme = useThemeStore((state) => state.theme)
  const colors = themeConfig[theme]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <motion.section className="py-20 px-4" style={{ backgroundColor: colors.bg }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4" style={{ color: colors.text }}>
            Proyectos Destacados
          </h2>
          <p style={{ color: colors.textSecondary }}>
            Trabajos recientes que demuestran mis habilidades y experiencia
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="rounded-lg overflow-hidden border transition-all duration-300 group cursor-pointer"
              style={{
                backgroundColor: colors.bgSecondary,
                borderColor: colors.borderLight,
              }}
            >
              {/* Project Header with Gradient */}
              <div
                className={`h-32 bg-gradient-to-r ${project.gradient} p-6 flex items-end relative overflow-hidden`}
              >
                <motion.div
                  className="text-4xl"
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', bounce: 0.5 }}
                >
                  {project.icon}
                </motion.div>

                {/* Animated background elements */}
                <motion.div
                  className="absolute inset-0 opacity-20"
                  animate={{
                    background: [
                      'radial-gradient(circle at 0% 0%, white 0%, transparent 50%)',
                      'radial-gradient(circle at 100% 100%, white 0%, transparent 50%)',
                      'radial-gradient(circle at 0% 0%, white 0%, transparent 50%)',
                    ],
                  }}
                  transition={{ duration: 6, repeat: Infinity }}
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2" style={{ color: colors.text }}>
                  {project.title}
                </h3>
                <p className="mb-4" style={{ color: colors.textSecondary }}>
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <motion.span
                      key={tag}
                      whileHover={{ scale: 1.05 }}
                      className="px-3 py-1 rounded-full text-xs font-semibold transition-colors"
                      style={{
                        backgroundColor: colors.bgTertiary,
                        color: colors.primary,
                        border: `1px solid ${colors.borderLight}`,
                      }}
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>

                {/* Action Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-6 w-full py-2 rounded-lg font-semibold transition-all"
                  style={{
                    backgroundColor: colors.primary,
                    color: '#ffffff',
                  }}
                >
                  Ver Proyecto →
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  )
}
