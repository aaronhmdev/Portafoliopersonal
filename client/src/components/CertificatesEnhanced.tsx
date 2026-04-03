import React, { useState } from 'react'
import { useTheme } from '@hooks/useTheme'
import { X, Award, Calendar, Building2 } from 'lucide-react'

interface Certificate {
  id: string
  title: string
  issuer: string
  date: string
  image: string
  url?: string
  category: string
}

const CERTIFICATES: Certificate[] = [
  {
    id: '1',
    title: 'Advanced React Development',
    issuer: 'Udemy',
    date: '2024',
    image: '/certificates/react.jpg',
    url: '#',
    category: 'Frontend'
  },
  {
    id: '2',
    title: 'Full Stack Developer',
    issuer: 'Coursera',
    date: '2024',
    image: '/certificates/fullstack.jpg',
    url: '#',
    category: 'Fullstack'
  },
  {
    id: '3',
    title: 'JavaScript Mastery',
    issuer: 'FreeCodeCamp',
    date: '2023',
    image: '/certificates/javascript.jpg',
    url: '#',
    category: 'JavaScript'
  },
  {
    id: '4',
    title: 'Web Design Fundamentals',
    issuer: 'Treehouse',
    date: '2023',
    image: '/certificates/design.jpg',
    url: '#',
    category: 'Design'
  },
]

export const CertificatesEnhanced: React.FC = () => {
  const { theme } = useTheme()
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null)
  const [filter, setFilter] = useState<string>('All')
  
  const isDark = theme === 'dark'
  const categories = ['All', ...new Set(CERTIFICATES.map(c => c.category))]
  
  const filteredCerts = filter === 'All' 
    ? CERTIFICATES 
    : CERTIFICATES.filter(c => c.category === filter)

  const bgClass = isDark ? 'bg-gray-900 text-white' : 'bg-gray-50 text-black'
  const cardBg = isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'

  return (
    <section className={`relative py-24 px-4 transition-colors ${bgClass}`}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">
            <span className={`bg-gradient-to-r ${isDark ? 'from-green-400 to-blue-500' : 'from-green-600 to-blue-600'} bg-clip-text text-transparent`}>
              Certificaciones
            </span>
          </h2>
          <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>
            Certificados profesionales y validaciones de habilidades
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full font-semibold transition-all ${
                filter === cat
                  ? 'bg-gradient-to-r from-green-400 to-blue-500 text-white shadow-lg scale-105'
                  : isDark
                  ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  : 'bg-gray-300 text-gray-700 hover:bg-gray-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCerts.map((cert, idx) => (
            <div
              key={cert.id}
              onClick={() => setSelectedCert(cert)}
              className={`rounded-lg overflow-hidden border transition-all hover:scale-105 hover:shadow-2xl cursor-pointer group ${cardBg} animate-in fade-in slide-in-from-bottom-4`}
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              {/* Placeholder Image */}
              <div className={`w-full h-48 bg-gradient-to-br ${isDark ? 'from-green-900 to-gray-900' : 'from-green-100 to-gray-100'} flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                <div className="relative z-10 text-center">
                  <Award className="w-12 h-12 mx-auto mb-2 text-green-400 group-hover:scale-125 transition-transform" />
                  <p className={`text-sm font-semibold ${isDark ? 'text-green-300' : 'text-green-700'}`}>
                    {cert.category}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">🖼️ Tu imagen aquí</p>
                </div>
              </div>

              {/* Certificate Info */}
              <div className="p-5">
                <h3 className="font-bold text-lg mb-2 line-clamp-2">{cert.title}</h3>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-blue-400" />
                    <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>{cert.issuer}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-purple-400" />
                    <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>{cert.date}</span>
                  </div>
                </div>

                <button className="mt-4 w-full py-2 px-3 rounded-lg bg-gradient-to-r from-green-400 to-blue-500 text-white font-semibold hover:shadow-lg transition-all text-sm">
                  Ver Detalles
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredCerts.length === 0 && (
          <div className="text-center py-12">
            <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>
              No hay certificados en esta categoría
            </p>
          </div>
        )}
      </div>

      {/* Modal */}
      {selectedCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className={`rounded-lg overflow-hidden max-w-2xl w-full ${isDark ? 'bg-gray-800' : 'bg-white'} relative animate-in zoom-in`}>
            <button
              onClick={() => setSelectedCert(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-red-500 hover:bg-red-600 transition-colors"
            >
              <X className="w-5 h-5 text-white" />
            </button>

            {/* Image Placeholder */}
            <div className={`w-full h-64 bg-gradient-to-br ${isDark ? 'from-green-900 to-gray-900' : 'from-green-100 to-gray-100'} flex items-center justify-center`}>
              <div className="text-center">
                <Award className="w-16 h-16 mx-auto mb-2 text-green-400" />
                <p className="text-gray-400">Tu certificado aquí</p>
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-3xl font-bold mb-2">{selectedCert.title}</h3>
              <p className={`mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                {selectedCert.issuer} • {selectedCert.date}
              </p>
              <p className={`mb-6 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Categoría: <span className="font-semibold text-green-400">{selectedCert.category}</span>
              </p>
              
              <div className="flex gap-3">
                {selectedCert.url && (
                  <a
                    href={selectedCert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-4 py-3 bg-gradient-to-r from-green-400 to-blue-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
                  >
                    Ver Certificado Original
                  </a>
                )}
                <button
                  onClick={() => setSelectedCert(null)}
                  className={`flex-1 px-4 py-3 rounded-lg font-semibold transition-all ${isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-300 hover:bg-gray-400'}`}
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
