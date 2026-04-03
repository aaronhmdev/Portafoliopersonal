import React from 'react'
import { motion } from 'framer-motion'
import { useThemeStore, themeConfig } from '@store/themeStore'
import { Sun, Moon } from 'lucide-react'

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useThemeStore()
  const colors = themeConfig[theme]

  return (
    <motion.button
      onClick={toggleTheme}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="p-3 rounded-full transition-all duration-300"
      style={{
        backgroundColor: colors.bgSecondary,
        border: `2px solid ${colors.borderLight}`,
      }}
    >
      <motion.div
        initial={false}
        animate={{ rotate: theme === 'dark' ? 0 : 180 }}
        transition={{ duration: 0.5 }}
      >
        {theme === 'dark' ? (
          <Sun size={20} color={colors.primary} />
        ) : (
          <Moon size={20} color={colors.secondary} />
        )}
      </motion.div>
    </motion.button>
  )
}
