export function About() {
  const features = [
    { icon: '💡', label: 'Innovación', desc: 'Siempre buscando nuevas soluciones' },
    { icon: '🎯', label: 'Precisión', desc: 'Atención al detalle en cada proyecto' },
    { icon: '🚀', label: 'Performance', desc: 'Código rápido y optimizado' },
    { icon: '🤝', label: 'Colaboración', desc: 'Trabajando en equipo' },
  ]

  return (
    <section id="about" style={{
      padding: '5rem 2rem',
      background: 'linear-gradient(135deg, #000000 0%, #1a1a2e 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .feature-card {
          transition: all 0.3s ease;
        }
        .feature-card:hover {
          transform: translateY(-10px);
        }
      `}</style>

      {/* Background Orbs */}
      <div style={{
        position: 'absolute',
        top: '20%',
        left: '5%',
        width: '300px',
        height: '300px',
        background: 'radial-gradient(circle, rgba(56, 189, 248, 0.05), transparent)',
        borderRadius: '50%',
        filter: 'blur(40px)'
      }} />

      <div style={{ maxWidth: '80rem', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        <h2 style={{
          fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          fontWeight: 'bold',
          marginBottom: '3rem',
          textAlign: 'center',
          color: '#FFFFFF',
          animation: 'slideUp 0.8s ease-out'
        }}>
          Sobre Mí
        </h2>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '2rem',
          marginBottom: '3rem',
          animation: 'slideUp 0.8s ease-out 0.1s both'
        }}>
          <p style={{
            color: '#BBBBBB',
            fontSize: '1.1rem',
            lineHeight: 1.8,
            maxWidth: '50rem',
            margin: '0 auto',
            textAlign: 'center'
          }}>
            Soy un Ingeniero de Sistemas apasionado por transformar ideas complejas en soluciones digitales elegantes y funcionales.
            Con más de 5 años de experiencia en desarrollo full stack, he trabajado en proyectos de todas las escalas.
          </p>
          <p style={{
            color: '#BBBBBB',
            fontSize: '1rem',
            lineHeight: 1.8,
            maxWidth: '50rem',
            margin: '0 auto',
            textAlign: 'center'
          }}>
            Mi enfoque se centra en entender profundamente los problemas del cliente para crear soluciones que no solo funcionen,
            sino que también impulsen crecimiento. Creo en la importancia del código limpio, la arquitectura escalable
            y las experiencias de usuario excepcionales.
          </p>
        </div>

        {/* Features Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '2rem'
        }}>
          {features.map((feature, index) => (
            <div
              key={index}
              className="feature-card"
              style={{
                padding: '2rem',
                background: 'linear-gradient(135deg, rgba(30, 30, 50, 0.8), rgba(40, 40, 60, 0.8))',
                borderRadius: '1rem',
                border: '1px solid rgba(56, 189, 248, 0.2)',
                textAlign: 'center',
                animation: `slideUp 0.8s ease-out ${0.2 + index * 0.1}s both`
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(56, 189, 248, 0.6)'
                e.currentTarget.style.boxShadow = '0 0 30px rgba(56, 189, 248, 0.2)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(56, 189, 248, 0.2)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{feature.icon}</div>
              <h3 style={{
                fontSize: '1.3rem',
                fontWeight: 'bold',
                color: '#38BDF8',
                marginBottom: '0.5rem'
              }}>
                {feature.label}
              </h3>
              <p style={{ color: '#999999', fontSize: '0.95rem' }}>
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
