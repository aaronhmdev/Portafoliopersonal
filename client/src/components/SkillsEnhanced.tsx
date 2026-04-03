import React, { useState } from 'react'
import { useTheme } from '@hooks/useTheme'
import { ChevronDown } from 'lucide-react'

interface Skill {
  name: string
  level: number
  icon: string
  category: string
  description?: string
}

const SKILLS: Skill[] = [
  // Frontend
  { name: 'React', level: 95, icon: '⚛️', category: 'Frontend', description: 'Componentes y Hooks' },
  { name: 'TypeScript', level: 92, icon: '📘', category: 'Frontend', description: 'Type Safety' },
  { name: 'Tailwind CSS', level: 94, icon: '🎨', category: 'Frontend', description: 'Diseño Responsivo' },
  { name: 'JavaScript', level: 96, icon: '💛', category: 'Frontend', description: 'ES6+' },
  { name: 'Vite', level: 88, icon: '⚡', category: 'Frontend', description: 'Build Tool' },
  
  // Backend
  { name: 'Node.js', level: 90, icon: '🟢', category: 'Backend', description: 'Runtime' },
  { name: 'Express.js', level: 88, icon: '🚂', category: 'Backend', description: 'Framework' },
  { name: 'Python', level: 85, icon: '🐍', category: 'Backend', description: 'Backend Dev' },
  { name: 'SQL', level: 87, icon: '🗄️', category: 'Backend', description: 'Databases' },
  
  // Tools & Devops
  { name: 'Git', level: 93, icon: '🔧', category: 'Tools', description: 'Version Control' },
  { name: 'Docker', level: 80, icon: '🐳', category: 'Tools', description: 'Containerization' },
  { name: 'Figma', level: 85, icon: '🎯', category: 'Tools', description: 'UI Design' },
  { name: 'MongoDB', level: 82, icon: '🍃', category: 'Databases', description: 'NoSQL' },
  { name: 'PostgreSQL', level: 84, icon: '🐘', category: 'Databases', description: 'SQL DB' },
]

export const SkillsEnhanced: React.FC = () => {
  const { theme } = useTheme()
  const [expandedCategory, setExpandedCategory] = useState<string | null>('Frontend')
  
  const categories = [...new Set(SKILLS.map(s => s.category))]
  const isDark = theme === 'dark'

  const bgClass = isDark ? 'bg-black text-white' : 'bg-white text-black'
  const cardBg = isDark ? 'bg-gray-900 border-gray-700 hover:border-blue-500' : 'bg-gray-50 border-gray-300 hover:border-blue-500'
  const categoryBg = isDark ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'

  return (
    <section className={`relative py-24 px-4 transition-colors ${bgClass}`}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">
            <span className={`bg-gradient-to-r ${isDark ? 'from-blue-400 to-purple-500' : 'from-blue-600 to-purple-600'} bg-clip-text text-transparent`}>
              Habilidades & Tecnologías
            </span>
          </h2>
          <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>
            Más de 5 años de experiencia en desarrollo fullstack
          </p>
        </div>

        <div className="space-y-4">
          {categories.map(category => (
            <div key={category} className="rounded-lg overflow-hidden">
              <button
                onClick={() => setExpandedCategory(expandedCategory === category ? null : category)}
                className={`w-full p-4 flex items-center justify-between transition-all border ${categoryBg} border-gray-700`}
              >
                <h3 className={`text-xl font-bold ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                  {category}
                </h3>
                <ChevronDown
                  className={`transition-transform ${expandedCategory === category ? 'rotate-180' : ''}`}
                />
              </button>

              {expandedCategory === category && (
                <div className={`p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
                  {SKILLS.filter(s => s.category === category).map(skill => (
                    <div
                      key={skill.name}
                      className={`p-4 rounded-lg border transition-all hover:scale-105 hover:shadow-lg cursor-pointer group ${cardBg}`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3 flex-1">
                          <span className="text-3xl group-hover:scale-125 transition-transform">{skill.icon}</span>
                          <div>
                            <p className="font-semibold text-sm">{skill.name}</p>
                            {skill.description && (
                              <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>
                                {skill.description}
                              </p>
                            )}
                          </div>
                        </div>
                        <span className="text-xs font-bold bg-blue-500 text-white px-2 py-1 rounded-full">
                          {skill.level}%
                        </span>
                      </div>
                      <div className={`w-full h-2 rounded-full overflow-hidden ${isDark ? 'bg-gray-700' : 'bg-gray-300'}`}>
                        <div
                          className="h-full bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-3 gap-4 mt-12">
          {[
            { label: 'Habilidades', value: SKILLS.length },
            { label: 'Promedio', value: Math.round(SKILLS.reduce((a, b) => a + b.level, 0) / SKILLS.length) + '%' },
            { label: 'Categorías', value: categories.length },
          ].map((stat, i) => (
            <div
              key={i}
              className={`p-4 rounded-lg text-center border transition-all hover:scale-105 ${cardBg}`}
            >
              <p className="text-2xl font-bold text-blue-400">{stat.value}</p>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
