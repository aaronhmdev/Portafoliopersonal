import { motion } from 'framer-motion'
import { FiX } from 'react-icons/fi'

interface TagProps {
  label: string
  variant?: 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'error'
  size?: 'sm' | 'md' | 'lg'
  removable?: boolean
  onRemove?: () => void
  icon?: React.ReactNode
}

const variantStyles = {
  primary: 'bg-primary/50 text-white border-primary/50 hover:border-primary',
  secondary: 'bg-secondary/20 text-secondary border-secondary/30 hover:border-secondary',
  accent: 'bg-accent/20 text-accent border-accent/30 hover:border-accent',
  success: 'bg-green-500/20 text-green-400 border-green-500/30 hover:border-green-500',
  warning: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30 hover:border-yellow-500',
  error: 'bg-red-500/20 text-red-400 border-red-500/30 hover:border-red-500',
}

const sizeStyles = {
  sm: 'px-2 py-1 text-xs',
  md: 'px-3 py-2 text-sm',
  lg: 'px-4 py-2 text-base',
}

export function Tag({
  label,
  variant = 'secondary',
  size = 'md',
  removable = false,
  onRemove,
  icon,
}: TagProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`inline-flex items-center gap-2 rounded-full border transition ${variantStyles[variant]} ${sizeStyles[size]}`}
    >
      {icon && <span>{icon}</span>}
      <span>{label}</span>
      {removable && (
        <button
          onClick={onRemove}
          className="ml-1 hover:opacity-70 transition"
          aria-label="Remover tag"
        >
          <FiX size={14} />
        </button>
      )}
    </motion.div>
  )
}
