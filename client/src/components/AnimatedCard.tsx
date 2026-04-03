import React from 'react'
import { motion } from 'framer-motion'
import { useThemeStore, themeConfig } from '@store/themeStore'

interface AnimatedCardProps {
  children: React.ReactNode
  delay?: number
  className?: string
}

export const AnimatedCard: React.FC<AnimatedCardProps> = ({ children, delay = 0, className = '' }) => {
  const theme = useThemeStore((state) => state.theme)
  const colors = themeConfig[theme]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.5, delay }}
      whileHover={{
        y: -10,
        boxShadow: `0 20px 40px ${theme === 'dark' ? 'rgba(59, 130, 246, 0.2)' : 'rgba(59, 130, 246, 0.1)'}`,
      }}
      className={`rounded-xl p-6 border transition-all duration-300 ${className}`}
      style={{
        backgroundColor: colors.bgSecondary,
        borderColor: colors.borderLight,
      }}
    >
      {children}
    </motion.div>
  )
}
