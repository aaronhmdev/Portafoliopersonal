import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { themeConfig } from '@store/themeStore'
import { Award, BookOpen, Users, MessageSquare, X } from 'lucide-react'

interface Certificate {
  id: number
  title: string
  issuer: string
  date: string
  description: string
  category: 'certificacion' | 'taller' | 'charla'
  image?: string
  credentialLink?: string
  attendees?: number
  duration?: string
}

const certificatesData: Certificate[] = [
  // Certificaciones
  {
    id: 1,
    title: 'Full Stack Developer',
    issuer: 'Udemy',
    date: '2024',
    description: 'Certificación completa en desarrollo web full stack con React, Node.js y MongoDB',
    category: 'certificacion',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=300&h=200&fit=crop',
  },
  {
    id: 2,
    title: 'React Advanced Patterns',
    issuer: 'Platzi',
    date: '2023',
    description: 'Patrones avanzados y optimización en React 18',
    category: 'certificacion',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=300&h=200&fit=crop',
  },
  {
    id: 3,
    title: 'TypeScript Masterclass',
    issuer: 'Frontend Masters',
    date: '2023',
    description: 'TypeScript avanzado para aplicaciones escalables',
    category: 'certificacion',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=300&h=200&fit=crop',
  },

  // Talleres Impartidos
  {
    id: 4,
    title: 'Introducción a React',
    issuer: 'Universidad Nacional',
    date: '2024',
    description: 'Taller sobre fundamentos de React y hooks para 40 estudiantes',
    category: 'taller',
    attendees: 40,
    duration: '3 horas',
  },
  {
    id: 5,
    title: 'Web Development con Vite',
    issuer: 'Tech Community',
    date: '2024',
    description: 'Taller práctico de build tools modernos y Vite',
    category: 'taller',
    attendees: 25,
    duration: '2 horas',
  },
  {
    id: 6,
    title: 'CSS Avanzado & Tailwind',
    issuer: 'Comunidad Dev',
    date: '2023',
    description: 'Workshop sobre estilización moderna con Tailwind CSS',
    category: 'taller',
    attendees: 35,
    duration: '2.5 horas',
  },

  // Charlas
  {
    id: 7,
    title: 'El Futuro de JavaScript',
    issuer: 'Dev Conference 2024',
    date: '2024',
    description: 'Charla sobre las tendencias y nuevas características de JavaScript',
    category: 'charla',
    duration: '45 minutos',
  },
  {
    id: 8,
    title: 'Scalable Architecture',
    issuer: 'Tech Talks Series',
    date: '2024',
    description: 'Arquitectura escalable en aplicaciones web modernas',
    category: 'charla',
    duration: '1 hora',
  },
]

const categories = [
  {
    id: 'certificacion',
    label: 'Certificaciones',
    icon: Award,
    color: '#3b82f6',
  },
  {
    id: 'taller',
    label: 'Talleres Impartidos',
    icon: BookOpen,
    color: '#a855f7',
  },
  {
    id: 'charla',
    label: 'Charlas & Conferencias',
    icon: MessageSquare,
    color: '#ec4899',
  },
]

export const CertificationsModern: React.FC = () => {
  const colors = themeConfig.dark
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null)

  const filteredCerts = selectedCategory
    ? certificatesData.filter((c) => c.category === selectedCategory)
    : certificatesData

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section id="certificates" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2
            className="text-5xl font-bold mb-4"
            style={{
              fontFamily: 'Poppins, sans-serif',
              backgroundImage: 'linear-gradient(to right, #ec4899, #3b82f6)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Certificaciones, Talleres & Charlas
          </h2>
          <p style={{ color: colors.textSecondary }} className="text-lg mt-2">
            Aprendizaje continuo y compartiendo conocimiento
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          <motion.button
            onClick={() => setSelectedCategory(null)}
            whileHover={{ scale: 1.05 }}
            className="px-6 py-3 rounded-full font-semibold"
            style={{
              backgroundColor: !selectedCategory
                ? `linear-gradient(135deg, #3b82f6, #a855f7)`
                : colors.bgSecondary,
              color: !selectedCategory ? '#fff' : colors.text,
              border: `2px solid ${!selectedCategory ? 'transparent' : colors.borderLight}`,
              fontFamily: 'Outfit, sans-serif',
            }}
          >
            Todas ({certificatesData.length})
          </motion.button>

          {categories.map((cat) => {
            const Icon = cat.icon
            const count = certificatesData.filter((c) => c.category === cat.id).length
            return (
              <motion.button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                whileHover={{ scale: 1.05 }}
                className="px-6 py-3 rounded-full font-semibold flex items-center gap-2"
                style={{
                  backgroundColor: selectedCategory === cat.id
                    ? `linear-gradient(135deg, ${cat.color}, #a855f7)`
                    : colors.bgSecondary,
                  color: selectedCategory === cat.id ? '#fff' : colors.text,
                  border: `2px solid ${selectedCategory === cat.id ? 'transparent' : colors.borderLight}`,
                  fontFamily: 'Outfit, sans-serif',
                }}
              >
                <Icon size={18} />
                {cat.label} ({count})
              </motion.button>
            )
          })}
        </motion.div>

        {/* Certificates Grid */}
        <motion.div
          key={selectedCategory}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {filteredCerts.map((cert, idx) => {
            const category = categories.find((c) => c.id === cert.category)
            const Icon = category?.icon

            return (
              <motion.div
                key={cert.id}
                variants={itemVariants}
                onClick={() => setSelectedCert(cert)}
                whileHover={{ y: -12 }}
                className="cursor-pointer group rounded-2xl overflow-hidden transition-all"
                style={{
                  backgroundColor: colors.bgSecondary,
                  border: `2px solid ${colors.borderLight}`,
                }}
              >
                {/* Image */}
                {cert.image && (
                  <div className="relative h-40 overflow-hidden">
                    <motion.img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.1 }}
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-all"
                      style={{ background: `linear-gradient(to top, ${colors.bg}, transparent)` }}
                    />
                  </div>
                )}

                {/* Badge */}
                <div className="absolute top-4 right-4 z-10">
                  <motion.div
                    className="p-3 rounded-full"
                    style={{ backgroundColor: category?.color || colors.primary }}
                    whileHover={{ scale: 1.1 }}
                  >
                    {Icon && <Icon size={20} color="#fff" />}
                  </motion.div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3
                    className="text-xl font-bold mb-2 line-clamp-2"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    {cert.title}
                  </h3>

                  <p style={{ color: colors.textSecondary }} className="text-sm mb-4">
                    {cert.issuer}
                  </p>

                  <p style={{ color: colors.textTertiary }} className="text-sm mb-4 line-clamp-2">
                    {cert.description}
                  </p>

                  {/* Meta info */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    <span
                      className="text-xs px-3 py-1 rounded-full"
                      style={{
                        backgroundColor: colors.bgLight,
                        color: colors.primary,
                      }}
                    >
                      {cert.date}
                    </span>

                    {cert.attendees && (
                      <span
                        className="text-xs px-3 py-1 rounded-full flex items-center gap-1"
                        style={{
                          backgroundColor: colors.bgLight,
                          color: colors.secondary,
                        }}
                      >
                        <Users size={12} />
                        {cert.attendees} asistentes
                      </span>
                    )}

                    {cert.duration && (
                      <span
                        className="text-xs px-3 py-1 rounded-full"
                        style={{
                          backgroundColor: colors.bgLight,
                          color: colors.accent,
                        }}
                      >
                        ⏱️ {cert.duration}
                      </span>
                    )}
                  </div>

                  {/* CTA */}
                  <motion.button
                    onClick={() => setSelectedCert(cert)}
                    whileHover={{ scale: 1.05 }}
                    className="w-full mt-4 py-2 rounded-lg font-semibold transition-all text-sm"
                    style={{
                      backgroundColor: colors.primary,
                      color: '#fff',
                    }}
                  >
                    Ver Detalles
                  </motion.button>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Detail Modal */}
        <AnimatePresence>
          {selectedCert && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCert(null)}
            >
              {/* Backdrop */}
              <motion.div
                className="absolute inset-0"
                style={{ backgroundColor: 'rgba(0, 0, 0, 0.7)' }}
                onClick={() => setSelectedCert(null)}
              />

              {/* Modal */}
              <motion.div
                className="relative max-w-2xl w-full rounded-2xl p-8 max-h-96 overflow-y-auto"
                style={{ backgroundColor: colors.bg }}
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.5 }}
                onClick={(e) => e.stopPropagation()}
              >
                <motion.button
                  onClick={() => setSelectedCert(null)}
                  className="absolute top-4 right-4 p-2 rounded-lg"
                  style={{
                    backgroundColor: colors.bgSecondary,
                    color: colors.text,
                  }}
                >
                  <X size={24} />
                </motion.button>

                <h2
                  className="text-3xl font-bold mb-2"
                  style={{
                    fontFamily: 'Poppins, sans-serif',
                    color: colors.primary,
                  }}
                >
                  {selectedCert.title}
                </h2>

                <p style={{ color: colors.secondary }} className="text-lg font-semibold mb-4">
                  {selectedCert.issuer}
                </p>

                <p style={{ color: colors.textSecondary }} className="mb-6 leading-relaxed">
                  {selectedCert.description}
                </p>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div
                    className="p-4 rounded-lg"
                    style={{ backgroundColor: colors.bgSecondary }}
                  >
                    <p style={{ color: colors.textTertiary }} className="text-sm mb-1">
                      Fecha
                    </p>
                    <p className="font-semibold">{selectedCert.date}</p>
                  </div>

                  {selectedCert.attendees && (
                    <div
                      className="p-4 rounded-lg"
                      style={{ backgroundColor: colors.bgSecondary }}
                    >
                      <p style={{ color: colors.textTertiary }} className="text-sm mb-1">
                        Asistentes
                      </p>
                      <p className="font-semibold">{selectedCert.attendees}+</p>
                    </div>
                  )}

                  {selectedCert.duration && (
                    <div
                      className="p-4 rounded-lg"
                      style={{ backgroundColor: colors.bgSecondary }}
                    >
                      <p style={{ color: colors.textTertiary }} className="text-sm mb-1">
                        Duración
                      </p>
                      <p className="font-semibold">{selectedCert.duration}</p>
                    </div>
                  )}
                </div>

                {selectedCert.credentialLink && (
                  <motion.a
                    href={selectedCert.credentialLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    className="inline-block px-6 py-3 rounded-lg font-semibold"
                    style={{
                      backgroundColor: colors.primary,
                      color: '#fff',
                    }}
                  >
                    Ver Credencial →
                  </motion.a>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
