import { motion } from 'framer-motion'
import CountUp from 'react-countup'
import { useInView } from 'react-intersection-observer'
import { fadeInUp, staggerContainer } from '@animations/variants'

export function AchievementsSection() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })

  const achievements = [
    {
      icon: '⭐',
      label: 'Rating Promedio',
      value: 4.9,
      suffix: '/5.0',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: '🚀',
      label: 'Proyectos Exitosos',
      value: 50,
      suffix: '+',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: '⚡',
      label: 'Optimizaciones',
      value: 120,
      suffix: '+%',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: '🏆',
      label: 'Premios & Reconocimientos',
      value: 15,
      suffix: '',
      color: 'from-green-500 to-emerald-500',
    },
  ]

  return (
    <section ref={ref} className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-40 -right-40 w-80 h-80 bg-secondary/5 rounded-full blur-3xl"
        />
      </div>

      <motion.div
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={staggerContainer}
        className="max-w-6xl mx-auto relative z-10"
      >
        <motion.h2
          variants={fadeInUp}
          className="text-4xl sm:text-5xl font-bold text-center mb-16 text-white"
        >
          Logros & Reconocimientos
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {achievements.map((achievement, idx) => (
            <motion.div
              key={idx}
              variants={fadeInUp}
              whileHover={{ scale: 1.05 }}
              className={`relative group p-6 rounded-xl bg-gradient-to-br ${achievement.color} bg-opacity-10 border border-white/10 hover:border-white/30 transition`}
            >
              {/* Glow effect on hover */}
              <motion.div
                className={`absolute inset-0 rounded-xl bg-gradient-to-br ${achievement.color} opacity-0 group-hover:opacity-10 blur-xl transition`}
              />

              <div className="relative z-10 text-center">
                <div className="text-4xl mb-3">{achievement.icon}</div>

                {/* Contador animado */}
                <motion.div
                  className="text-3xl font-bold text-white mb-2"
                  key={inView ? 'counting' : 'waiting'}
                >
                  {inView ? (
                    <>
                      <CountUp
                        end={achievement.value}
                        duration={2.5}
                        decimals={achievement.value % 1 !== 0 ? 1 : 0}
                      />
                      <span className="text-lg text-gray-400">{achievement.suffix}</span>
                    </>
                  ) : (
                    <>0<span className="text-lg text-gray-400">{achievement.suffix}</span></>
                  )}
                </motion.div>

                <p className="text-sm text-gray-400">{achievement.label}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom accent line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-16 h-1 bg-gradient-to-r from-secondary via-accent to-secondary origin-left"
        />
      </motion.div>
    </section>
  )
}
