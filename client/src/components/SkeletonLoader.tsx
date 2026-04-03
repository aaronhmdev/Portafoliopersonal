import { motion } from 'framer-motion'

export function SkeletonLoader() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <motion.div
          key={i}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="h-48 bg-gradient-to-r from-slate-700 via-slate-600 to-slate-700 rounded-lg"
        />
      ))}
    </div>
  )
}
