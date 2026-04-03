export function Opportunities() {
  const opportunities = [
    {
      title: 'Oportunidades de Práctica',
      description: 'Busco proyectos freelance y colaboraciones para ganar experiencia real',
      icon: '🚀',
      action: 'Proponer Proyecto'
    },
    {
      title: 'Internships',
      description: 'Interesado en internships en empresas tech para aplicar mis conocimientos',
      icon: '💼',
      action: 'Enviar CV'
    },
    {
      title: 'Colaboraciones Open Source',
      description: 'Contribuyo a proyectos open source para aprender de la comunidad',
      icon: '🤝',
      action: 'Ver GitHub'
    },
  ]

  return (
    <section style={{
      padding: '5rem 2rem',
      background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>

      <div style={{ maxWidth: '80rem', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        <h2 style={{
          fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          fontWeight: 'bold',
          marginBottom: '1rem',
          textAlign: 'center',
          color: '#FFFFFF',
          animation: 'slideUp 0.8s ease-out'
        }}>
          Oportunidades de Colaboración 🌟
        </h2>

        <p style={{
          textAlign: 'center',
          color: '#BBBBBB',
          fontSize: '1.1rem',
          marginBottom: '3rem',
          maxWidth: '600px',
          margin: '0 auto 3rem'
        }}>
          Estoy abierto a diferentes tipos de oportunidades para crecer como desarrollador. ¿Podemos trabajar juntos?
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          marginBottom: '3rem'
        }}>
          {opportunities.map((opp, i) => (
            <div
              key={i}
              style={{
                padding: '2rem',
                background: 'linear-gradient(135deg, rgba(30, 30, 50, 0.8), rgba(40, 40, 60, 0.8))',
                borderRadius: '1rem',
                border: '1px solid rgba(56, 189, 248, 0.2)',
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
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
                {opp.icon}
              </div>
              <h3 style={{
                fontSize: '1.3rem',
                fontWeight: 'bold',
                color: '#38BDF8',
                marginBottom: '0.5rem'
              }}>
                {opp.title}
              </h3>
              <p style={{
                color: '#BBBBBB',
                marginBottom: '1.5rem',
                lineHeight: 1.6,
                fontSize: '0.95rem'
              }}>
                {opp.description}
              </p>
              <button
                style={{
                  padding: '0.75rem 1.5rem',
                  background: 'rgba(56, 189, 248, 0.1)',
                  color: '#38BDF8',
                  border: '1px solid rgba(56, 189, 248, 0.4)',
                  borderRadius: '0.5rem',
                  cursor: 'pointer',
                  fontWeight: '600',
                  transition: 'all 0.3s ease',
                  width: '100%'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(56, 189, 248, 0.2)'
                  e.currentTarget.style.borderColor = 'rgba(56, 189, 248, 0.7)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(56, 189, 248, 0.1)'
                  e.currentTarget.style.borderColor = 'rgba(56, 189, 248, 0.4)'
                }}
              >
                {opp.action}
              </button>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div style={{
          padding: '3rem',
          background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.15), rgba(0, 217, 255, 0.15))',
          borderRadius: '1.5rem',
          border: '2px solid rgba(56, 189, 248, 0.3)',
          textAlign: 'center'
        }}>
          <h3 style={{
            fontSize: '1.8rem',
            fontWeight: 'bold',
            color: '#38BDF8',
            marginBottom: '1rem'
          }}>
            ¿Listo para colaborar?
          </h3>
          <p style={{
            color: '#BBBBBB',
            fontSize: '1rem',
            marginBottom: '2rem',
            lineHeight: 1.6
          }}>
            Ya sea un proyecto pequeño, consultoría o una posición de internship, estaré encantado de hablar contigo. Conectemos y construyamos algo increíble juntos.
          </p>
          <button
            style={{
              padding: '1rem 2.5rem',
              background: 'linear-gradient(135deg, #38BDF8, #00D9FF)',
              color: '#000',
              fontWeight: 'bold',
              borderRadius: '0.5rem',
              border: 'none',
              cursor: 'pointer',
              fontSize: '1rem',
              transition: 'all 0.3s ease'
            }}
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)'
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(56, 189, 248, 0.4)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            Contactarme Ahora
          </button>
        </div>
      </div>
    </section>
  )
}
