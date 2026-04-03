import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ExternalLink, Github } from 'lucide-react'
import { useThemeStore, themeConfig } from '@store/themeStore'

interface ProjectModalProps {
  project: {
    title: string
    description: string
    fullDescription: string
    technologies: string[]
    image: string
    link?: string
    github?: string
    features: string[]
    impact: string
  } | null
  isOpen: boolean
  onClose: () => void
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, isOpen, onClose }) => {
  const { theme } = useThemeStore()
  const colors = themeConfig[theme]

  return (
    <AnimatePresence>
      {isOpen && project && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0"
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.7)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="relative max-w-2xl w-full mx-4 max-h-96 overflow-y-auto rounded-2xl shadow-2xl"
            style={{ backgroundColor: colors.bg, border: `1px solid ${colors.borderLight}` }}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ type: 'spring', damping: 20 }}
          >
            {/* Close Button */}
            <motion.button
              onClick={onClose}
              whileHover={{ scale: 1.1 }}
              className="absolute top-4 right-4 z-10 p-2 rounded-lg transition-all"
              style={{
                backgroundColor: colors.bgSecondary,
                color: colors.text,
                border: `1px solid ${colors.borderLight}`,
              }}
            >
              <X size={24} />
            </motion.button>

            <div className="p-8">
              {/* Header */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <h2 className="text-3xl font-bold mb-2" style={{ color: colors.text }}>
                  {project.title}
                </h2>
                <p style={{ color: colors.primary }} className="text-lg font-medium mb-4">
                  {project.description}
                </p>
              </motion.div>

              {/* Full Description */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
              >
                <p style={{ color: colors.textSecondary }} className="mb-6 leading-relaxed">
                  {project.fullDescription}
                </p>
              </motion.div>

              {/* Features */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h3 style={{ color: colors.text }} className="text-xl font-semibold mb-3">
                  Características Principales
                </h3>
                <ul className="grid grid-cols-1 gap-2 mb-6">
                  {project.features.map((feature, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + idx * 0.05 }}
                      className="flex items-center gap-3"
                      style={{ color: colors.textSecondary }}
                    >
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: colors.primary }}
                      />
                      {feature}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              {/* Impact */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="mb-6 p-4 rounded-lg"
                style={{
                  backgroundColor: colors.bgSecondary,
                  borderLeft: `4px solid ${colors.primary}`,
                }}
              >
                <h3 style={{ color: colors.text }} className="font-semibold mb-2">
                  Impacto
                </h3>
                <p style={{ color: colors.textSecondary }}>{project.impact}</p>
              </motion.div>

              {/* Technologies */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h3 style={{ color: colors.text }} className="text-lg font-semibold mb-3">
                  Tecnologías
                </h3>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, idx) => (
                    <motion.span
                      key={idx}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 + idx * 0.05 }}
                      className="px-3 py-1 rounded-full text-sm font-medium"
                      style={{
                        backgroundColor: colors.bgSecondary,
                        color: colors.primary,
                        border: `1px solid ${colors.primary}`,
                      }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </motion.div>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="flex gap-4 flex-wrap"
              >
                {project.link && (
                  <motion.a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all"
                    style={{
                      backgroundColor: colors.primary,
                      color: '#fff',
                    }}
                  >
                    <ExternalLink size={18} />
                    Ver Proyecto
                  </motion.a>
                )}
                {project.github && (
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all border"
                    style={{
                      borderColor: colors.primary,
                      color: colors.primary,
                    }}
                  >
                    <Github size={18} />
                    Código Fuente
                  </motion.a>
                )}
              </motion.div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
