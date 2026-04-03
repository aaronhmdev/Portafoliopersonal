import React from 'react'
import { motion } from 'framer-motion'
import { useThemeStore, themeConfig } from '@store/themeStore'
import CountUp from 'react-countup'
import { useInView } from 'react-intersection-observer'

interface StatItem {
  label: string
  value: number
  suffix?: string
}

const stats: StatItem[] = [
  { label: 'Proyectos Completados', value: 25, suffix: '+' },
  { label: 'Clientes Satisfechos', value: 50, suffix: '+' },
  { label: 'Años de Experiencia', value: 5, suffix: '+' },
  { label: 'Tecnologías Dominadas', value: 20, suffix: '+' },
]

export const StatsSectionNew: React.FC = () => {
  const theme = useThemeStore((state) => state.theme)
  const colors = themeConfig[theme]
  const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.5 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
  }

  return (
    <motion.section
      ref={ref}
      className="py-20 px-4"
      style={{ backgroundColor: colors.bgSecondary }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-4xl font-bold text-center mb-16"
          style={{ color: colors.text }}
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Mis Logros
        </motion.h2>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="text-center p-6 rounded-lg border transition-all hover:border-opacity-100"
              style={{
                backgroundColor: colors.bg,
                borderColor: colors.borderLight,
                borderWidth: '1px',
              }}
              whileHover={{
                y: -5,
                boxShadow: `0 10px 30px ${colors.primary}33`,
              }}
            >
              <motion.div
                className="text-4xl font-bold mb-2"
                style={{ color: colors.primary }}
              >
                {inView && <CountUp end={stat.value} duration={2.5} />}
                {stat.suffix}
              </motion.div>
              <p style={{ color: colors.textSecondary }}>{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  )
}
