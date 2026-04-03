import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  gradient?: string
  onClick?: () => void
}

export function Card({
  children,
  className = '',
  hover = true,
  gradient = 'from-slate-800/50 to-slate-700/50',
  onClick,
}: CardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -5, boxShadow: '0 20px 40px rgba(56, 189, 248, 0.1)' } : {}}
      whileTap={onClick ? { scale: 0.98 } : {}}
      onClick={onClick}
      className={`relative group rounded-xl bg-gradient-to-br ${gradient} border border-white/10 hover:border-white/30 transition-all cursor-pointer overflow-hidden ${className}`}
    >
      {/* Glow effect */}
      <motion.div className="absolute inset-0 bg-gradient-to-r from-secondary/0 via-secondary/10 to-accent/0 opacity-0 group-hover:opacity-100 transition-opacity" />

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </motion.div>
  )
}
