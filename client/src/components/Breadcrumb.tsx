import { motion } from 'framer-motion'
import { FiChevronRight } from 'react-icons/fi'

interface BreadcrumbItem {
  label: string
  href?: string
}

interface BreadcrumbProps {
  items: BreadcrumbItem[]
  onNavigate?: (href: string) => void
}

export function Breadcrumb({ items, onNavigate }: BreadcrumbProps) {
  return (
    <nav className="flex items-center gap-2 text-sm text-gray-400 mb-6">
      {items.map((item, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: idx * 0.1 }}
          className="flex items-center gap-2"
        >
          {item.href ? (
            <motion.a
              href={item.href}
              onClick={(e) => {
                e.preventDefault()
                onNavigate?.(item.href!)
              }}
              whileHover={{ color: '#38BDF8' }}
              className="hover:text-secondary transition-colors cursor-pointer"
            >
              {item.label}
            </motion.a>
          ) : (
            <span className="text-white font-semibold">{item.label}</span>
          )}

          {idx < items.length - 1 && <FiChevronRight size={16} />}
        </motion.div>
      ))}
    </nav>
  )
}
