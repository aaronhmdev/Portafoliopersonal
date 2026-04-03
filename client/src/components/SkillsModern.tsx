import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { themeConfig } from '@store/themeStore'

interface Skill {
  name: string
  level: number
  category: string
  icon: string
}

const skillsData: Skill[] = [
  // Frontend
  { name: 'React', level: 95, category: 'Frontend', icon: '⚛️' },
  { name: 'TypeScript', level: 90, category: 'Frontend', icon: '📘' },
  { name: 'Tailwind CSS', level: 92, category: 'Frontend', icon: '🎨' },
  { name: 'Next.js', level: 88, category: 'Frontend', icon: '⚡' },
  { name: 'Framer Motion', level: 85, category: 'Frontend', icon: '🎬' },
  
  // Backend
  { name: 'Node.js', level: 90, category: 'Backend', icon: '🟢' },
  { name: 'Express', level: 88, category: 'Backend', icon: '🚀' },
  { name: 'MongoDB', level: 85, category: 'Backend', icon: '🍃' },
  { name: 'PostgreSQL', level: 82, category: 'Backend', icon: '🐘' },
  { name: 'REST APIs', level: 92, category: 'Backend', icon: '🔌' },
  
  // Tools
  { name: 'Git', level: 88, category: 'Tools', icon: '🌳' },
  { name: 'Docker', level: 75, category: 'Tools', icon: '🐳' },
  { name: 'VS Code', level: 94, category: 'Tools', icon: '💻' },
  { name: 'Figma', level: 80, category: 'Tools', icon: '🎭' },
]

const categories = ['Frontend', 'Backend', 'Tools']

export const SkillsModern: React.FC = () => {
  const colors = themeConfig.dark
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const filteredSkills = selectedCategory
    ? skillsData.filter((s) => s.category === selectedCategory)
    : skillsData

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section id="skills" className="py-20 px-4">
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
              backgroundImage: 'linear-gradient(to right, #3b82f6, #a855f7, #ec4899)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundSize: '300% 100%',
            }}
          >
            Mis Habilidades
          </h2>
          <p style={{ color: colors.textSecondary }} className="text-lg mt-2">
            Stack tecnológico y herramientas que domino
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          <motion.button
            onClick={() => setSelectedCategory(null)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 rounded-full font-semibold transition-all"
            style={{
              backgroundColor: !selectedCategory ? colors.primary : colors.bgSecondary,
              color: !selectedCategory ? '#fff' : colors.text,
              border: `2px solid ${!selectedCategory ? colors.primary : colors.borderLight}`,
              fontFamily: 'Outfit, sans-serif',
            }}
          >
            Todas
          </motion.button>

          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 rounded-full font-semibold transition-all"
              style={{
                backgroundColor: selectedCategory === cat ? colors.primary : colors.bgSecondary,
                color: selectedCategory === cat ? '#fff' : colors.text,
                border: `2px solid ${selectedCategory === cat ? colors.primary : colors.borderLight}`,
                fontFamily: 'Outfit, sans-serif',
              }}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          key={selectedCategory}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {filteredSkills.map((skill, idx) => (
            <motion.div
              key={`${skill.name}-${idx}`}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="rounded-xl p-6 transition-all duration-300 group relative overflow-hidden"
              style={{
                backgroundColor: colors.bgSecondary,
                border: `2px solid ${colors.borderLight}`,
              }}
            >
              {/* Background glow effect */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-20"
                style={{
                  background: `radial-gradient(circle, ${colors.primary} 0%, transparent 70%)`,
                }}
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
              />

              {/* Content */}
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-4xl">{skill.icon}</span>
                  <span
                    className="text-sm font-semibold px-3 py-1 rounded-full"
                    style={{
                      backgroundColor: colors.bgLight,
                      color: colors.primary,
                    }}
                  >
                    {skill.level}%
                  </span>
                </div>

                <h3
                  className="text-xl font-bold mb-1"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {skill.name}
                </h3>
                <p style={{ color: colors.textTertiary }} className="text-sm mb-4">
                  {skill.category}
                </p>

                {/* Progress bar */}
                <div
                  className="h-2 rounded-full overflow-hidden"
                  style={{ backgroundColor: colors.bgLight }}
                >
                  <motion.div
                    className="h-full rounded-full"
                    style={{
                      background: `linear-gradient(to right, ${colors.primary}, ${colors.secondary})`,
                    }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: 'easeOut' }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-3 gap-6"
        >
          {[
            { label: 'Habilidades', value: '14+' },
            { label: 'Años de Experiencia', value: '3+' },
            { label: 'Proyectos Completados', value: '12+' },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05 }}
              className="text-center p-6 rounded-lg"
              style={{ backgroundColor: colors.bgSecondary }}
            >
              <div
                className="text-3xl font-bold mb-2"
                style={{ color: colors.primary, fontFamily: 'Poppins, sans-serif' }}
              >
                {stat.value}
              </div>
              <p style={{ color: colors.textSecondary }} className="text-sm">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
