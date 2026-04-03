import { motion } from 'framer-motion'
import { fadeInUp, staggerContainer } from '@animations/variants'

interface TimelineItem {
  date: string
  title: string
  description: string
  icon: string
  color?: string
}

interface TimelineProps {
  items: TimelineItem[]
}

export function Timeline({ items }: TimelineProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={staggerContainer}
      className="relative"
    >
      {/* Vertical line */}
      <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-secondary via-accent to-transparent" />

      {/* Items */}
      <div className="space-y-8">
        {items.map((item, idx) => (
          <motion.div
            key={idx}
            variants={fadeInUp}
            className="relative pl-24"
          >
            {/* Dot */}
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ delay: idx * 0.2, duration: 2 }}
              className="absolute left-0 w-16 h-16 rounded-full bg-gradient-to-r from-secondary to-accent flex items-center justify-center text-2xl"
            >
              {item.icon}
            </motion.div>

            {/* Content */}
            <div className="p-4 rounded-lg bg-slate-800/50 border border-secondary/20 hover:border-secondary/50 transition">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-xl font-bold text-white">{item.title}</h3>
                <span className="text-sm text-secondary font-mono">{item.date}</span>
              </div>
              <p className="text-gray-400 text-sm">{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
