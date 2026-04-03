import { useState, useEffect } from 'react'
import { FiArrowRight, FiMail } from 'react-icons/fi'

const roles = ['Estudiante de Ingeniería de Sistemas', 'Full Stack Developer en Formación', 'Frontend Developer', 'Backend Developer', 'Apasionado por la Tecnología']

export function Hero() {
  const [currentRole, setCurrentRole] = useState(0)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  const statsData = [
    { label: 'Proyectos Completados', value: 12 },
    { label: 'Cursos Activos', value: 4 },
    { label: 'Horas de Estudio', value: '100+' },
  ]

  const containerStyle = {
    minHeight: '100vh',
    display: 'flex' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    background: 'linear-gradient(135deg, #000000 0%, #0a0a0a 50%, #1a1a2e 100%)',
    position: 'relative' as const,
    overflow: 'hidden',
    padding: '2rem',
    marginTop: '64px',
  }

  const titleStyle = {
    fontSize: 'clamp(2rem, 5vw, 3.5rem)',
    fontWeight: 'bold' as const,
    marginBottom: '0.5rem',
    background: 'linear-gradient(to right, #ffffff, #38BDF8)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text' as const,
  }

  const badgeStyle = {
    display: 'inline-block',
    padding: '0.5rem 1.2rem',
    background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.2), rgba(0, 217, 255, 0.2))',
    border: '1px solid rgba(56, 189, 248, 0.5)',
    borderRadius: '25px',
    color: '#38BDF8',
    fontSize: '0.95rem',
    fontWeight: '600',
    marginBottom: '1.5rem',
    animation: 'pulse 2s ease-in-out infinite'
  }

  const roleStyle = {
    fontSize: '2rem',
    fontWeight: '600' as const,
    marginBottom: '2rem',
    background: 'linear-gradient(to right, #38BDF8, #00D9FF)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text' as const,
    minHeight: '60px',
  }

  const descriptionStyle = {
    fontSize: '1.125rem',
    color: '#b0b0b0',
    marginBottom: '2rem',
    lineHeight: '1.8',
  }

  const buttonStyle = {
    padding: '0.75rem 2rem',
    background: 'linear-gradient(to right, #38BDF8, #00D9FF)',
    color: '#000',
    fontWeight: 'bold',
    borderRadius: '0.5rem',
    border: 'none',
    cursor: 'pointer',
    fontSize: '1rem',
    transition: 'all 0.3s ease',
  }

  const statsContainerStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '2rem',
    marginTop: '3rem',
    paddingTop: '2rem',
    borderTop: '1px solid rgba(56, 189, 248, 0.2)',
  }

  const statValueStyle = {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    background: 'linear-gradient(to right, #38BDF8, #00D9FF)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text' as const,
  }

  return (
    <section id="hero" style={containerStyle}>
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.7; }
          50% { opacity: 1; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-30px); }
        }
      `}</style>

      <div style={{
        position: 'relative' as const,
        zIndex: 10,
        maxWidth: '1000px',
        textAlign: 'center' as const,
        animation: isVisible ? 'float 6s ease-in-out infinite' : 'none',
      }}>
        {/* Student Badge */}
        <div style={badgeStyle}>
          👨‍🎓 Estudiante de Ingeniería de Sistemas
        </div>

        <h1 style={titleStyle}>
          Aprendiendo a Ser Full Stack Developer
        </h1>

        <div style={roleStyle}>
          {roles[currentRole]}
        </div>

        <p style={descriptionStyle}>
          Soy un estudiante apasionado por la tecnología y el desarrollo web. Estoy completando mi carrera en Ingeniería de Sistemas mientras adquiero experiencia práctica con las últimas tecnologías del desarrollo full stack. Mi objetivo es crear soluciones escalables y de calidad que resuelvan problemas reales.
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          <button
            style={buttonStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)'
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(56, 189, 248, 0.4)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = 'none'
            }}
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center' }}>
              Contactarme
              <FiMail size={18} />
            </span>
          </button>

          <button
            style={{
              padding: '0.75rem 2rem',
              background: 'transparent',
              color: '#ffffff',
              fontWeight: 'bold',
              borderRadius: '0.5rem',
              border: '2px solid #38BDF8',
              cursor: 'pointer',
              fontSize: '1rem',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#00D9FF'
              e.currentTarget.style.color = '#38BDF8'
              e.currentTarget.style.boxShadow = '0 0 20px rgba(56, 189, 248, 0.3)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#38BDF8'
              e.currentTarget.style.color = '#ffffff'
              e.currentTarget.style.boxShadow = 'none'
            }}
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center' }}>
              Ver Proyectos
              <FiArrowRight size={18} />
            </span>
          </button>
        </div>

        <div style={statsContainerStyle}>
          {statsData.map((stat, index) => (
            <div key={index} style={{ textAlign: 'center' as const }}>
              <div style={statValueStyle}>{stat.value}</div>
              <div style={{ fontSize: '1rem', color: '#b0b0b0', marginTop: '0.5rem' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
