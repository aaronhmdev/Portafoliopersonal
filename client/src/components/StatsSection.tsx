import { motion } from 'framer-motion'
import { staggerContainer, fadeInUp } from '@animations/variants'
import { useInView } from 'react-intersection-observer'
import CountUp from 'react-countup'

interface StatItemProps {
  label: string
  value: number
  suffix?: string
  prefix?: string
  icon: string
}

const stats: StatItemProps[] = [
  { label: 'Proyectos Completados', value: 25, icon: '🚀', suffix: '+' },
  { label: 'Clientes Satisfechos', value: 30, icon: '😊', suffix: '+' },
  { label: 'Años de Experiencia', value: 5, icon: '⭐', suffix: '+' },
  { label: 'Líneas de Código', value: 150000, icon: '💻', prefix: '+' },
]

export function StatsSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-primary">
      <motion.div
        ref={ref as any}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={staggerContainer}
        className="max-w-6xl mx-auto"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              custom={index}
              whileHover={{ scale: 1.05, y: -5 }}
              className="group relative p-6 bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg border border-secondary/20 hover:border-secondary/50 overflow-hidden"
            >
              {/* Gradient Background */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-secondary/10 to-accent/10"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />

              <div className="relative z-10">
                <div className="text-4xl mb-3 group-hover:scale-110 transition">{stat.icon}</div>
                <div className="text-3xl sm:text-4xl font-bold text-secondary mb-2">
                  {inView && (
                    <>
                      {stat.prefix}
                      <CountUp end={stat.value} duration={2.5} />
                      {stat.suffix}
                    </>
                  )}
                </div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>

              {/* Bottom accent line */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-secondary to-accent"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
