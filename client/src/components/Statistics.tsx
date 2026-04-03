export function Statistics() {
  const stats = [
    {
      title: 'Repositorios Públicos',
      value: '8+',
      icon: '📦',
      description: 'Proyectos en GitHub'
    },
    {
      title: 'Contribuciones',
      value: '200+',
      icon: '✅',
      description: 'Commits este año'
    },
    {
      title: 'Lenguajes Dominados',
      value: '8',
      icon: '💻',
      description: 'Tecnologías principales'
    },
    {
      title: 'Proyectos Completados',
      value: '12',
      icon: '🎯',
      description: 'Proyectos de portafolio'
    },
  ]

  return (
    <section style={{
      padding: '4rem 2rem',
      background: 'linear-gradient(135deg, #000000 0%, #0a0a0a 50%, #1a1a2e 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes counter {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>

      <div style={{ maxWidth: '80rem', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '2rem'
        }}>
          {stats.map((stat, i) => (
            <div
              key={i}
              style={{
                padding: '2rem',
                background: 'linear-gradient(135deg, rgba(30, 30, 50, 0.8), rgba(40, 40, 60, 0.8))',
                borderRadius: '1rem',
                border: '1px solid rgba(56, 189, 248, 0.2)',
                textAlign: 'center',
                animation: `slideUp 0.8s ease-out ${0.1 + i * 0.1}s both`,
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(56, 189, 248, 0.6)'
                e.currentTarget.style.boxShadow = '0 0 30px rgba(56, 189, 248, 0.3)'
                e.currentTarget.style.transform = 'translateY(-10px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(56, 189, 248, 0.2)'
                e.currentTarget.style.boxShadow = 'none'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>
                {stat.icon}
              </div>
              <div style={{
                fontSize: '2rem',
                fontWeight: 'bold',
                background: 'linear-gradient(to right, #38BDF8, #00D9FF)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                marginBottom: '0.5rem'
              }}>
                {stat.value}
              </div>
              <h3 style={{
                fontSize: '1.1rem',
                fontWeight: '600',
                color: '#FFFFFF',
                margin: '0.5rem 0 0.25rem 0'
              }}>
                {stat.title}
              </h3>
              <p style={{
                fontSize: '0.9rem',
                color: '#BBBBBB',
                margin: '0'
              }}>
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
