import React from 'react'
import { motion } from 'framer-motion'
import { useThemeStore, themeConfig } from '@store/themeStore'
import { Check } from 'lucide-react'

interface ServiceItem {
  id: number
  title: string
  description: string
  features: string[]
  icon: string
}

const services: ServiceItem[] = [
  {
    id: 1,
    title: 'Desarrollo Frontend',
    description: 'Interfaces modernas y responsivas con React, Vue o Angular',
    features: ['Diseño Responsivo', 'Animaciones Suave', 'SEO Optimizado', 'Performance'],
    icon: '🎨',
  },
  {
    id: 2,
    title: 'Desarrollo Backend',
    description: 'APIs robustas y escalables con Node.js, Python o Go',
    features: ['Bases de Datos', 'Autenticación', 'APIs REST', 'Seguridad'],
    icon: '⚙️',
  },
  {
    id: 3,
    title: 'Fullstack Development',
    description: 'Soluciones completas desde frontend hasta base de datos',
    features: ['Stack Moderno', 'Testing', 'DevOps', 'Documentación'],
    icon: '🚀',
  },
  {
    id: 4,
    title: 'Consultoría Tech',
    description: 'Asesoramiento en arquitectura y tecnologías',
    features: ['Auditoría', 'Optimización', 'Mentoring', 'Estrategia'],
    icon: '💡',
  },
]

export const ServicesSection: React.FC = () => {
  const theme = useThemeStore((state) => state.theme)
  const colors = themeConfig[theme]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  return (
    <motion.section
      className="py-20 px-4"
      style={{ backgroundColor: colors.bgSecondary }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4" style={{ color: colors.text }}>
            Mis Servicios
          </h2>
          <div
            className="h-1 w-16 rounded-full mx-auto"
            style={{ backgroundColor: colors.primary }}
          />
        </motion.div>

        {/* Services Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              className="p-8 rounded-xl border transition-all duration-300"
              style={{
                backgroundColor: colors.bg,
                borderColor: colors.borderLight,
              }}
            >
              {/* Icon */}
              <motion.div
                className="text-5xl mb-4"
                whileHover={{ scale: 1.2, rotate: 10 }}
              >
                {service.icon}
              </motion.div>

              {/* Title */}
              <h3 className="text-2xl font-bold mb-3" style={{ color: colors.text }}>
                {service.title}
              </h3>

              {/* Description */}
              <p className="mb-6" style={{ color: colors.textSecondary }}>
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-3">
                {service.features.map((feature, idx) => (
                  <motion.li
                    key={idx}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Check size={20} color={colors.success} />
                    <span style={{ color: colors.textSecondary }}>{feature}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  )
}
