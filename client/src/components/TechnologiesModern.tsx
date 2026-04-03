import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { themeConfig } from '@store/themeStore'

interface Tech {
  name: string
  category: string
  icon: string
  description: string
}

const techData: Tech[] = [
  // Frontend
  {
    name: 'React',
    category: 'Frontend',
    icon: '⚛️',
    description: 'Librería UI moderna',
  },
  { name: 'Vue.js', category: 'Frontend', icon: '💚', description: 'Framework progresivo' },
  {
    name: 'Svelte',
    category: 'Frontend',
    icon: '🔴',
    description: 'Compilador de componentes',
  },
  {
    name: 'Tailwind CSS',
    category: 'Frontend',
    icon: '🎨',
    description: 'CSS utility-first',
  },

  // Backend
  { name: 'Node.js', category: 'Backend', icon: '🟢', description: 'Runtime JavaScript' },
  {
    name: 'Python',
    category: 'Backend',
    icon: '🐍',
    description: 'Lenguaje versátil',
  },
  {
    name: 'Express',
    category: 'Backend',
    icon: '⚡',
    description: 'Framework web minimalista',
  },
  {
    name: 'FastAPI',
    category: 'Backend',
    icon: '🚀',
    description: 'API rápida y moderna',
  },

  // Bases de datos
  {
    name: 'MongoDB',
    category: 'Database',
    icon: '🍃',
    description: 'Base de datos NoSQL',
  },
  {
    name: 'PostgreSQL',
    category: 'Database',
    icon: '🐘',
    description: 'BD relacional potente',
  },
  {
    name: 'Firebase',
    category: 'Database',
    icon: '🔥',
    description: 'Plataforma Google',
  },
  {
    name: 'Redis',
    category: 'Database',
    icon: '⚡',
    description: 'Cache en memoria',
  },

  // DevOps
  {
    name: 'Docker',
    category: 'DevOps',
    icon: '🐳',
    description: 'Containerización',
  },
  { name: 'Git', category: 'DevOps', icon: '🌳', description: 'Control de versiones' },
  {
    name: 'GitHub Actions',
    category: 'DevOps',
    icon: '🤖',
    description: 'CI/CD automation',
  },
  {
    name: 'Vercel',
    category: 'DevOps',
    icon: '▲',
    description: 'Deploy frontend',
  },
]

const categories = ['Frontend', 'Backend', 'Database', 'DevOps']

export const TechnologiesModern: React.FC = () => {
  const colors = themeConfig.dark
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [hoveredTech, setHoveredTech] = useState<string | null>(null)

  const filteredTechs = selectedCategory
    ? techData.filter((t) => t.category === selectedCategory)
    : techData

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 },
  }

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2
            className="text-5xl font-bold mb-4"
            style={{
              fontFamily: 'Poppins, sans-serif',
              backgroundImage: 'linear-gradient(to right, #a855f7, #ec4899, #3b82f6)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Tecnologías & Herramientas
          </h2>
          <p style={{ color: colors.textSecondary }} className="text-lg mt-2">
            Stack tecnológico que uso en mis proyectos
          </p>
        </motion.div>

        {/* Category Filter - Horizontal Scroll */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          <motion.button
            onClick={() => setSelectedCategory(null)}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2 rounded-full font-semibold transition-all"
            style={{
              backgroundColor: !selectedCategory
                ? `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`
                : colors.bgSecondary,
              color: !selectedCategory ? '#fff' : colors.text,
              border: `2px solid ${!selectedCategory ? 'transparent' : colors.borderLight}`,
              fontFamily: 'Outfit, sans-serif',
              fontSize: '0.95rem',
            }}
          >
            Todas ({techData.length})
          </motion.button>

          {categories.map((cat) => {
            const count = techData.filter((t) => t.category === cat).length
            return (
              <motion.button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2 rounded-full font-semibold transition-all"
                style={{
                  backgroundColor: selectedCategory === cat
                    ? `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`
                    : colors.bgSecondary,
                  color: selectedCategory === cat ? '#fff' : colors.text,
                  border: `2px solid ${selectedCategory === cat ? 'transparent' : colors.borderLight}`,
                  fontFamily: 'Outfit, sans-serif',
                  fontSize: '0.95rem',
                }}
              >
                {cat} ({count})
              </motion.button>
            )
          })}
        </motion.div>

        {/* Technologies Grid */}
        <motion.div
          key={selectedCategory}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {filteredTechs.map((tech, idx) => (
            <motion.div
              key={`${tech.name}-${idx}`}
              variants={itemVariants}
              whileHover={{ y: -12 }}
              onHoverStart={() => setHoveredTech(tech.name)}
              onHoverEnd={() => setHoveredTech(null)}
              className="relative cursor-pointer group"
            >
              {/* Card */}
              <div
                className="h-40 rounded-2xl p-4 flex flex-col items-center justify-center transition-all duration-300 relative overflow-hidden"
                style={{
                  backgroundColor: colors.bgSecondary,
                  border: `2px solid ${
                    hoveredTech === tech.name ? colors.primary : colors.borderLight
                  }`,
                }}
              >
                {/* Animated background */}
                <motion.div
                  className="absolute inset-0"
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: hoveredTech === tech.name ? 0.1 : 0,
                  }}
                  style={{
                    background: `radial-gradient(circle at center, ${colors.primary} 0%, transparent 70%)`,
                  }}
                />

                {/* Content */}
                <motion.div
                  className="relative z-10 text-center w-full"
                  animate={{
                    scale: hoveredTech === tech.name ? 1.05 : 1,
                  }}
                >
                  <motion.div
                    className="text-5xl mb-3"
                    animate={{
                      scale: hoveredTech === tech.name ? 1.2 : 1,
                      rotateZ: hoveredTech === tech.name ? 10 : 0,
                    }}
                  >
                    {tech.icon}
                  </motion.div>
                  <h4
                    className="font-bold text-sm"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    {tech.name}
                  </h4>
                </motion.div>

                {/* Tooltip */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{
                    opacity: hoveredTech === tech.name ? 1 : 0,
                    y: hoveredTech === tech.name ? 0 : 10,
                  }}
                  className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 whitespace-nowrap text-xs px-2 py-1 rounded bg-black/80 text-white z-20"
                >
                  {tech.description}
                </motion.div>
              </div>

              {/* Category badge */}
              <motion.div
                className="text-xs font-semibold mt-2 text-center"
                style={{ color: colors.textTertiary, fontFamily: 'Space Mono, monospace' }}
              >
                {tech.category}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { label: 'Tecnologías', value: techData.length },
            { label: 'Frontend', value: 4 },
            { label: 'Backend', value: 4 },
            { label: 'DevOps', value: 4 },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.08 }}
              className="text-center p-6 rounded-2xl"
              style={{
                backgroundColor: colors.bgSecondary,
                border: `2px solid ${colors.borderLight}`,
              }}
            >
              <div
                className="text-4xl font-bold mb-2"
                style={{ color: colors.primary, fontFamily: 'Poppins, sans-serif' }}
              >
                {stat.value}
              </div>
              <p style={{ color: colors.textSecondary }} className="text-sm font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
