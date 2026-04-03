import { useState } from 'react'

interface ExperienceItem {
  role: string
  company: string
  period: string
  icon: string
  achievements: string[]
}

const experienceData: ExperienceItem[] = [
  {
    role: 'Desarrollador Full Stack Sr.',
    company: 'Tech Solutions Inc',
    period: '2023 - Presente',
    icon: '🚀',
    achievements: [
      'Lideré la arquitectura de 3+ aplicaciones React de alta escala',
      'Optimicé performance en 40% - Lighthouse score 95+',
      'Mentoricé a 4 desarrolladores junior',
    ],
  },
  {
    role: 'Desarrollador Full Stack',
    company: 'Digital Agency',
    period: '2022 - 2023',
    icon: '💻',
    achievements: [
      'Diseñé y desarrollé 15+ sitios web responsivos',
      'Implementé sistema de autenticación seguro con JWT',
      'Reducí tiempo de carga en 50% con optimizaciones',
    ],
  },
  {
    role: 'Desarrollador Frontend',
    company: 'WebDev Studio',
    period: '2021 - 2022',
    icon: '🎨',
    achievements: [
      'Desarrollé 20+ componentes React reutilizables',
      'Mejoré UX con animaciones interactivas',
      'Implementé tests con +80% coverage',
    ],
  },
]

export function Experience() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)

  const containerStyle = {
    minHeight: '100vh',
    display: 'flex' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    background: 'linear-gradient(135deg, #000000 0%, #0a0a0a 50%, #1a1a2e 100%)',
    padding: '2rem',
  }

  const contentStyle = {
    maxWidth: '900px',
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

  const timelineStyle = {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '2rem',
  }

  const timelineItemStyle = {
    position: 'relative' as const,
    paddingLeft: '3rem',
  }

  const timelineIndicatorStyle = {
    position: 'absolute' as const,
    left: '-1.5rem',
    top: 0,
    width: '1.5rem',
    height: '1.5rem',
    background: 'linear-gradient(to right, #38BDF8, #00D9FF)',
    borderRadius: '50%',
    border: '4px solid #000',
    cursor: 'pointer',
  }

  const timelineConnectorStyle = {
    position: 'absolute' as const,
    left: '-0.75rem',
    top: '2rem',
    width: '2px',
    height: 'calc(100% + 2rem)',
    background: 'linear-gradient(to bottom, #38BDF8, transparent)',
  }

  const cardStyle = {
    background: 'rgba(30, 30, 50, 0.6)',
    border: '1px solid rgba(56, 189, 248, 0.2)',
    borderRadius: '1rem',
    padding: '1.5rem',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
  }

  const cardHoverStyle = {
    background: 'rgba(30, 30, 50, 0.9)',
    borderColor: '#38BDF8',
    boxShadow: '0 0 20px rgba(56, 189, 248, 0.3)',
    transform: 'translateX(10px)',
  }

  const cardHeaderStyle = {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: '1rem',
  }

  const cardTitleSectionStyle = {
    flex: 1,
  }

  const roleStyle = {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: '0.25rem',
  }

  const companyStyle = {
    fontSize: '1rem',
    color: '#38BDF8',
    marginBottom: '0.25rem',
  }

  const periodStyle = {
    fontSize: '0.9rem',
    color: '#909090',
  }

  const iconStyle = {
    fontSize: '2rem',
    marginLeft: '1rem',
  }

  const achievementsStyle = {
    marginTop: '1rem',
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '0.75rem',
  }

  const achievementItemStyle = {
    display: 'flex',
    gap: '0.75rem',
    alignItems: 'flex-start',
    color: '#b0b0b0',
    fontSize: '0.95rem',
  }

  const bulletStyle = {
    color: '#38BDF8',
    fontWeight: 'bold',
    flexShrink: 0,
  }

  return (
    <section id="experience" style={containerStyle}>
      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>

      <div style={contentStyle}>
        <h2 style={titleStyle}>Experiencia Laboral</h2>
        <p style={subtitleStyle}>5+ años construyendo soluciones digitales de alto impacto</p>

        <div style={timelineStyle}>
          {experienceData.map((exp, index) => (
            <div key={index} style={timelineItemStyle}>
              {index < experienceData.length - 1 && <div style={timelineConnectorStyle} />}

              <div style={timelineIndicatorStyle} />

              <div
                style={expandedIndex === index ? { ...cardStyle, ...cardHoverStyle } : cardStyle}
                onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                onMouseEnter={(e) => {
                  if (expandedIndex !== index) {
                    Object.assign(e.currentTarget.style, cardHoverStyle)
                  }
                }}
                onMouseLeave={(e) => {
                  if (expandedIndex !== index) {
                    Object.assign(e.currentTarget.style, {
                      background: cardStyle.background,
                      borderColor: 'rgba(56, 189, 248, 0.2)',
                      boxShadow: 'none',
                      transform: 'translateX(0)',
                    })
                  }
                }}
              >
                <div style={cardHeaderStyle}>
                  <div style={cardTitleSectionStyle}>
                    <div style={roleStyle}>{exp.role}</div>
                    <div style={companyStyle}>{exp.company}</div>
                    <div style={periodStyle}>{exp.period}</div>
                  </div>
                  <div style={iconStyle}>{exp.icon}</div>
                </div>

                {(expandedIndex === index) && (
                  <div style={achievementsStyle}>
                    {exp.achievements.map((achievement, idx) => (
                      <div key={idx} style={achievementItemStyle}>
                        <span style={bulletStyle}>✓</span>
                        <span>{achievement}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
