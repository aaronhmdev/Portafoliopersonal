import { useState } from 'react'
import { FiExternalLink, FiGithub } from 'react-icons/fi'

interface ProjectDetail {
  id: number
  title: string
  description: string
  fullDescription: string
  technologies: string[]
  icon: string
  rating: number
  features: string[]
  demoUrl?: string
  codeUrl?: string
  featured?: boolean
}

const projectsData: ProjectDetail[] = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'Plataforma de compras con carrito, checkout seguro e integración Stripe',
    fullDescription: 'Plataforma de e-commerce completa desarrollada con tecnología moderna. Incluye sistema de pagos, carrito de compras, administración de inventario y análisis en tiempo real.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'TypeScript', 'Tailwind CSS'],
    icon: '🛍️',
    rating: 4.9,
    features: [
      'Sistema de autenticación y autorización',
      'Carrito de compras avanzado',
      'Pasarela de pagos integrada (Stripe)',
      'Dashboard administrativo',
      'Panel de análisis en tiempo real',
      'Notificaciones por email',
      'Búsqueda y filtrado avanzado',
      'Reseñas y calificaciones de productos'
    ],
    demoUrl: '#',
    codeUrl: '#',
    featured: true,
  },
  {
    id: 2,
    title: 'Task Management App',
    description: 'Gestor de tareas con sincronización real-time y colaboración',
    fullDescription: 'Aplicación de gestión de tareas con sincronización en tiempo real. Permite trabajar en equipo, asignar tareas, establecer prioridades y hacer seguimiento del progreso.',
    technologies: ['React', 'Firebase', 'TypeScript', 'Firestore', 'Material-UI'],
    icon: '✅',
    rating: 4.8,
    features: [
      'Sincronización real-time con Firebase',
      'Colaboración en equipo',
      'Asignación de tareas',
      'Sistema de prioridades',
      'Recordatorios automáticos',
      'Comentarios en tareas',
      'Historial de cambios',
      'Exportar reportes'
    ],
    demoUrl: '#',
    codeUrl: '#',
  },
  {
    id: 3,
    title: 'Analytics Dashboard',
    description: 'Dashboard interactivo con gráficos y exportación de reportes',
    fullDescription: 'Dashboard analítico completo con visualización de datos en tiempo real, gráficos interactivos y generación de reportes personalizados.',
    technologies: ['React', 'Chart.js', 'Express', 'PostgreSQL', 'Redux', 'D3.js'],
    icon: '📊',
    rating: 4.7,
    features: [
      'Gráficos interactivos y dinámicos',
      'Datos en tiempo real',
      'Exportación a PDF/Excel',
      'Filtros avanzados',
      'Dashboards personalizables',
      'Sistema de alertas',
      'Análisis predictivo',
      'Integración de APIs externas'
    ],
    demoUrl: '#',
    codeUrl: '#',
  },
  {
    id: 4,
    title: 'Social Media Feed',
    description: 'Red social con feeds, likes, comentarios y notificaciones',
    fullDescription: 'Red social interactiva con funciones de publicación, interacción social, notificaciones en tiempo real y mensajería directa.',
    technologies: ['React Native', 'Node.js', 'WebSocket', 'Redis', 'MongoDB', 'Socket.io'],
    icon: '📱',
    rating: 4.6,
    features: [
      'Feed de noticias personalizado',
      'Sistema de likes y comentarios',
      'Notificaciones push en tiempo real',
      'Mensajería directa',
      'Sistema de seguidores',
      'Búsqueda de usuarios',
      'Hashtags y tendencias',
      'Privacidad y controles'
    ],
    demoUrl: '#',
    codeUrl: '#',
  },
  {
    id: 5,
    title: 'AI Chat Assistant',
    description: 'Chatbot inteligente con NLP y respuestas contextuales',
    fullDescription: 'Asistente de chat impulsado por inteligencia artificial con procesamiento de lenguaje natural avanzado y respuestas contextuales inteligentes.',
    technologies: ['Python', 'TensorFlow', 'React', 'WebSocket', 'Node.js', 'OpenAI API'],
    icon: '🤖',
    rating: 4.9,
    features: [
      'Procesamiento de lenguaje natural',
      'Respuestas contextuales inteligentes',
      'Aprendizaje continuo',
      'Soporte multiidioma',
      'Integración con APIs externas',
      'Historial de conversaciones',
      'Análisis de sentimientos',
      'Generación de resúmenes'
    ],
    demoUrl: '#',
    codeUrl: '#',
    featured: true,
  },
]

export function ProjectsGallery() {
  const [selectedProject, setSelectedProject] = useState<ProjectDetail | null>(null)
  const [filter, setFilter] = useState<'all' | 'featured'>('all')

  const containerStyle = {
    minHeight: '100vh',
    display: 'flex' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    background: 'linear-gradient(135deg, #000000 0%, #0a0a0a 50%, #1a1a2e 100%)',
    padding: '2rem',
  }

  const contentStyle = {
    maxWidth: '1200px',
    width: '100%',
  }

  const titleStyle = {
    fontSize: '3rem',
    fontWeight: 'bold',
    textAlign: 'center' as const,
    marginBottom: '1rem',
    background: 'linear-gradient(to right, #ffffff, #38BDF8)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text' as const,
  }

  const subtitleStyle = {
    textAlign: 'center' as const,
    color: '#b0b0b0',
    marginBottom: '3rem',
    fontSize: '1.1rem',
  }

  const filterButtonsStyle = {
    display: 'flex',
    justifyContent: 'center',
    gap: '1rem',
    marginBottom: '3rem',
  }

  const getFilterButtonStyle = (isActive: boolean) => ({
    padding: '0.75rem 1.5rem',
    background: isActive
      ? 'linear-gradient(to right, #38BDF8, #00D9FF)'
      : 'rgba(56, 189, 248, 0.1)',
    color: isActive ? '#000' : '#38BDF8',
    border: isActive ? 'none' : '2px solid #38BDF8',
    borderRadius: '0.5rem',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'all 0.3s ease',
  })

  const projectsGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem',
  }

  const projectCardStyle = {
    background: 'rgba(30, 30, 50, 0.6)',
    border: '1px solid rgba(56, 189, 248, 0.2)',
    borderRadius: '1rem',
    overflow: 'hidden',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
  }

  const projectCardHoverStyle = {
    background: 'rgba(30, 30, 50, 0.9)',
    borderColor: '#38BDF8',
    boxShadow: '0 0 20px rgba(56, 189, 248, 0.3)',
    transform: 'translateY(-10px)',
  }

  const projectIconStyle = {
    fontSize: '4rem',
    textAlign: 'center' as const,
    paddingTop: '1.5rem',
    paddingBottom: '1rem',
    background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.1), rgba(0, 217, 255, 0.1))',
  }

  const projectContentStyle = {
    padding: '1.5rem',
  }

  const projectTitleStyle = {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: '0.5rem',
  }

  const projectDescriptionStyle = {
    fontSize: '0.95rem',
    color: '#b0b0b0',
    marginBottom: '1rem',
  }

  const projectTechStyle = {
    display: 'flex',
    flexWrap: 'wrap' as const,
    gap: '0.5rem',
    marginBottom: '1rem',
  }

  const techTagStyle = {
    fontSize: '0.75rem',
    background: 'rgba(56, 189, 248, 0.15)',
    color: '#38BDF8',
    padding: '0.25rem 0.75rem',
    borderRadius: '1rem',
  }

  const projectFooterStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: '1rem',
    borderTop: '1px solid rgba(56, 189, 248, 0.1)',
  }

  const ratingStyle = {
    color: '#FFD700',
    fontWeight: 'bold',
  }

  const linksStyle = {
    display: 'flex',
    gap: '0.75rem',
  }

  const linkButtonStyle = {
    width: '32px',
    height: '32px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'rgba(56, 189, 248, 0.2)',
    color: '#38BDF8',
    borderRadius: '0.5rem',
    cursor: 'pointer',
    border: 'none',
    transition: 'all 0.3s ease',
  }

  const filteredProjects = filter === 'featured' ? projectsData.filter(p => p.featured) : projectsData

  return (
    <>
      <section id="projects" style={containerStyle}>
        <style>{`
          @keyframes slideIn {
            from {
              opacity: 0;
              transform: scale(0.9);
            }
            to {
              opacity: 1;
              transform: scale(1);
            }
          }
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          @keyframes slideUp {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}</style>

        <div style={contentStyle}>
          <h2 style={titleStyle}>Proyectos Destacados</h2>
          <p style={subtitleStyle}>Trabajos recientes que demuestran mis habilidades y experiencia</p>

          {/* Filter Buttons */}
          <div style={filterButtonsStyle}>
            <button
              style={getFilterButtonStyle(filter === 'all')}
              onClick={() => setFilter('all')}
              onMouseEnter={(e) => {
                if (filter !== 'all') {
                  e.currentTarget.style.background = 'rgba(56, 189, 248, 0.2)'
                }
              }}
              onMouseLeave={(e) => {
                if (filter !== 'all') {
                  e.currentTarget.style.background = 'rgba(56, 189, 248, 0.1)'
                }
              }}
            >
              Todos
            </button>
            <button
              style={getFilterButtonStyle(filter === 'featured')}
              onClick={() => setFilter('featured')}
              onMouseEnter={(e) => {
                if (filter !== 'featured') {
                  e.currentTarget.style.background = 'rgba(56, 189, 248, 0.2)'
                }
              }}
              onMouseLeave={(e) => {
                if (filter !== 'featured') {
                  e.currentTarget.style.background = 'rgba(56, 189, 248, 0.1)'
                }
              }}
            >
              ⭐ Destacados
            </button>
          </div>

          {/* Projects Grid */}
          <div style={projectsGridStyle}>
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                style={projectCardStyle}
                onClick={() => setSelectedProject(project)}
                onMouseEnter={(e) => {
                  Object.assign(e.currentTarget.style, projectCardHoverStyle)
                }}
                onMouseLeave={(e) => {
                  Object.assign(e.currentTarget.style, {
                    background: projectCardStyle.background,
                    borderColor: 'rgba(56, 189, 248, 0.2)',
                    boxShadow: 'none',
                    transform: 'translateY(0)',
                  })
                }}
              >
                <div style={projectIconStyle}>{project.icon}</div>

                <div style={projectContentStyle}>
                  <div style={projectTitleStyle}>{project.title}</div>
                  <div style={projectDescriptionStyle}>{project.description}</div>

                  <div style={projectTechStyle}>
                    {project.technologies.slice(0, 3).map((tech, idx) => (
                      <span key={idx} style={techTagStyle}>
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span style={techTagStyle}>
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>

                  <div style={projectFooterStyle}>
                    <div style={ratingStyle}>⭐ {project.rating}</div>
                    <div style={{...linksStyle, opacity: 0.7}}>
                      Ver Detalles →
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal de Detalles del Proyecto */}
      {selectedProject && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(0, 0, 0, 0.95)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '2rem',
            animation: 'fadeIn 0.3s ease-out',
            overflow: 'auto'
          }}
          onClick={() => setSelectedProject(null)}
        >
          <div
            style={{
              background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 100%)',
              borderRadius: '1.5rem',
              border: '1px solid rgba(56, 189, 248, 0.3)',
              padding: '2rem',
              maxWidth: '800px',
              width: '100%',
              animation: 'slideUp 0.4s ease-out',
              boxShadow: '0 0 60px rgba(56, 189, 248, 0.2)',
              position: 'relative',
              maxHeight: '90vh',
              overflow: 'auto'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedProject(null)}
              style={{
                position: 'sticky',
                top: '1rem',
                float: 'right',
                background: 'rgba(56, 189, 248, 0.1)',
                border: '1px solid rgba(56, 189, 248, 0.3)',
                color: '#38BDF8',
                width: '45px',
                height: '45px',
                borderRadius: '50%',
                fontSize: '1.5rem',
                cursor: 'pointer',
                transition: 'all 0.3s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(56, 189, 248, 0.2)'
                e.currentTarget.style.borderColor = 'rgba(56, 189, 248, 0.6)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(56, 189, 248, 0.1)'
                e.currentTarget.style.borderColor = 'rgba(56, 189, 248, 0.3)'
              }}
            >
              ✕
            </button>

            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem', paddingRight: '50px' }}>
              <div style={{ fontSize: '4rem' }}>{selectedProject.icon}</div>
              <div>
                <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#38BDF8', margin: '0 0 0.5rem 0' }}>
                  {selectedProject.title}
                </h2>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div style={{ color: '#FFD700', fontWeight: 'bold', fontSize: '1.1rem' }}>
                    ⭐ {selectedProject.rating}
                  </div>
                </div>
              </div>
            </div>

            {/* Full Description */}
            <p style={{ color: '#BBBBBB', lineHeight: 1.8, marginBottom: '2rem', fontSize: '1.05rem' }}>
              {selectedProject.fullDescription}
            </p>

            {/* Features */}
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 'bold', color: '#38BDF8', marginBottom: '1rem' }}>
                ✨ Características Principales
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
                {selectedProject.features.map((feature, i) => (
                  <div key={i} style={{ color: '#BBBBBB', display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                    <span style={{ color: '#38BDF8', fontWeight: 'bold', fontSize: '1.3rem', marginTop: '-3px' }}>✓</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technologies */}
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 'bold', color: '#38BDF8', marginBottom: '1rem' }}>
                🛠️ Tecnologías Utilizadas
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                {selectedProject.technologies.map((tech, i) => (
                  <span
                    key={i}
                    style={{
                      padding: '0.6rem 1.2rem',
                      background: 'rgba(56, 189, 248, 0.15)',
                      borderRadius: '25px',
                      color: '#38BDF8',
                      border: '1px solid rgba(56, 189, 248, 0.4)',
                      fontSize: '0.95rem',
                      fontWeight: '500'
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid rgba(56, 189, 248, 0.2)' }}>
              <button
                style={{
                  flex: 1,
                  padding: '1rem',
                  background: 'linear-gradient(135deg, #38BDF8, #00D9FF)',
                  color: '#000',
                  fontWeight: 'bold',
                  borderRadius: '0.5rem',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 0 30px rgba(56, 189, 248, 0.6)'
                  e.currentTarget.style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = 'none'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                Ver Demo en Vivo →
              </button>
              <button
                style={{
                  flex: 1,
                  padding: '1rem',
                  background: 'rgba(56, 189, 248, 0.1)',
                  color: '#38BDF8',
                  fontWeight: 'bold',
                  borderRadius: '0.5rem',
                  border: '2px solid rgba(56, 189, 248, 0.4)',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(56, 189, 248, 0.2)'
                  e.currentTarget.style.borderColor = 'rgba(56, 189, 248, 0.6)'
                  e.currentTarget.style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(56, 189, 248, 0.1)'
                  e.currentTarget.style.borderColor = 'rgba(56, 189, 248, 0.4)'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                Ver Código en GitHub →
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
