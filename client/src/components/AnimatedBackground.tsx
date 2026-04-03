import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useThemeStore, themeConfig } from '@store/themeStore'

export const AnimatedBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const theme = useThemeStore((state) => state.theme)
  const colors = themeConfig[theme]

  useEffect(() => {
    if (!containerRef.current) return

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e
      const element = containerRef.current

      if (element) {
        element.style.setProperty('--mouse-x', `${clientX}px`)
        element.style.setProperty('--mouse-y', `${clientY}px`)
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 -z-50 transition-colors duration-500`}
      style={{
        backgroundColor: colors.bg,
      }}
    >
      {/* Animated gradient orbs */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          x: [0, 10, 0],
        }}
        transition={{ duration: 8, repeat: Infinity }}
        className={`absolute -top-40 -left-40 w-80 h-80 rounded-full opacity-30 blur-3xl`}
        style={{
          background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`,
        }}
      />

      <motion.div
        animate={{
          y: [0, 20, 0],
          x: [0, -10, 0],
        }}
        transition={{ duration: 10, repeat: Infinity }}
        className={`absolute -bottom-40 -right-40 w-80 h-80 rounded-full opacity-20 blur-3xl`}
        style={{
          background: `linear-gradient(135deg, ${colors.accent}, ${colors.primary})`,
        }}
      />

      {/* Cursor glow */}
      <motion.div
        className="fixed w-64 h-64 rounded-full blur-3xl pointer-events-none mix-blend-screen"
        style={{
          background: `radial-gradient(circle, ${colors.primaryLight}40, transparent)`,
          left: 'var(--mouse-x, 0px)',
          top: 'var(--mouse-y, 0px)',
          transform: 'translate(-50%, -50%)',
        }}
      />
    </div>
  )
}
