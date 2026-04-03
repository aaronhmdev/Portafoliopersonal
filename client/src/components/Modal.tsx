import { motion, AnimatePresence } from 'framer-motion'
import { FiX } from 'react-icons/fi'
import { ReactNode } from 'react'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  children: ReactNode
  size?: 'sm' | 'md' | 'lg' | 'xl'
  closeButton?: boolean
}

const sizeStyles = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
}

export function Modal({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  closeButton = true,
}: ModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50"
          >
            <div className={`${sizeStyles[size]} w-screen max-w-full mx-auto`}>
              <div className="bg-slate-900 rounded-xl border border-secondary/30 overflow-hidden shadow-2xl shadow-secondary/20">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-secondary/20">
                  <h2 className="text-2xl font-bold text-white">{title}</h2>
                  {closeButton && (
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      onClick={onClose}
                      className="p-2 hover:bg-slate-800 rounded-lg transition"
                    >
                      <FiX size={24} />
                    </motion.button>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 max-h-96 overflow-y-auto">{children}</div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
