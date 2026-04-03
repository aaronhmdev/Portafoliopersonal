import React from 'react'
import { motion } from 'framer-motion'
import { useThemeStore, themeConfig } from '@store/themeStore'

interface TimelineItem {
  id: number
  year: string
  title: string
  description: string
  type: 'work' | 'education'
}

const timelineItems: TimelineItem[] = [
  {
    id: 1,
    year: '2024',
    title: 'Senior Developer',
    description: 'Lideré un equipo de 5 desarrolladores en proyecto enterprise',
    type: 'work',
  },
  {
    id: 2,
    year: '2023',
    title: 'Licenciatura en Ingeniería Informática',
    description: 'Graduado con distinción de Universidad XYZ',
    type: 'education',
  },
  {
    id: 3,
    year: '2022',
    title: 'Full Stack Developer',
    description: 'Trabajé en múltiples proyectos startup exitosos',
    type: 'work',
  },
  {
    id: 4,
    year: '2021',
    title: 'Junior Developer',
    description: 'Comencé mi carrera en desarrollo web',
    type: 'work',
  },
]

export const TimelineSection: React.FC = () => {
  const theme = useThemeStore((state) => state.theme)
  const colors = themeConfig[theme]

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <motion.section className="py-20 px-4" style={{ backgroundColor: colors.bg }}>
      <div className="max-w-4xl mx-auto">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4" style={{ color: colors.text }}>
            Mi Trayectoria
          </h2>
          <p style={{ color: colors.textSecondary }}>
            Recorrido profesional y académico
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <motion.div
            className="absolute left-1/2 top-0 bottom-0 w-1 transform -translate-x-1/2"
            style={{ backgroundColor: colors.borderLight }}
            initial={{ height: 0 }}
            whileInView={{ height: '100%' }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
          />

          {/* Timeline Items */}
          {timelineItems.map((item, idx) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              className={`mb-12 flex ${idx % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
            >
              {/* Content */}
              <div className="w-1/2 px-8">
                <motion.div
                  className="p-6 rounded-lg border"
                  style={{
                    backgroundColor: colors.bgSecondary,
                    borderColor: colors.borderLight,
                  }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">
                      {item.type === 'work' ? '💼' : '🎓'}
                    </span>
                    <span
                      className="text-sm font-semibold"
                      style={{ color: colors.primary }}
                    >
                      {item.year}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold mb-2" style={{ color: colors.text }}>
                    {item.title}
                  </h3>
                  <p style={{ color: colors.textSecondary }}>
                    {item.description}
                  </p>
                </motion.div>
              </div>

              {/* Dot */}
              <div className="w-0 flex justify-center">
                <motion.div
                  className="w-4 h-4 rounded-full border-4 mt-8"
                  style={{
                    backgroundColor: colors.bg,
                    borderColor: colors.primary,
                  }}
                  whileHover={{ scale: 1.5 }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
