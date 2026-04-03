import { motion } from 'framer-motion'

interface BadgeProps {
  label: string
  variant?: 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'error'
  animated?: boolean
  pulse?: boolean
}

const variantStyles = {
  primary: 'bg-primary/80 text-white',
  secondary: 'bg-secondary/80 text-primary',
  accent: 'bg-accent/80 text-primary',
  success: 'bg-green-500/80 text-white',
  warning: 'bg-yellow-500/80 text-primary',
  error: 'bg-red-500/80 text-white',
}

export function Badge({ label, variant = 'secondary', animated = true, pulse = false }: BadgeProps) {
  const animationVariants = animated
    ? {
        initial: { scale: 0, opacity: 0 },
        animate: { scale: 1, opacity: 1 },
      }
    : {}

  return (
    <motion.span
      {...animationVariants}
      animate={pulse ? { scale: [1, 1.05, 1] } : animationVariants.animate}
      transition={pulse ? { duration: 2, repeat: Infinity } : { type: 'spring' }}
      className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${variantStyles[variant]}`}
    >
      {label}
    </motion.span>
  )
}
