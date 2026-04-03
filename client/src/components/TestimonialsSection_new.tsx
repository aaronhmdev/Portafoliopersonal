export function TestimonialsSection() {
  const testimonials = [
    { name: 'Juan Pérez', role: 'CEO Tech Startup', text: 'Excelente desarrollador, muy profesional' },
    { name: 'María García', role: 'Product Manager', text: 'Entrega siempre a tiempo y de calidad' },
    { name: 'Carlos López', role: 'CTO', text: 'Uno de los mejores en su equipo' },
  ]

  return (
    <section style={{
      padding: '5rem 2rem',
      background: 'linear-gradient(135deg, #000000 0%, #1a1a2e 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div style={{ maxWidth: '80rem', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        <h2 style={{
          fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          fontWeight: 'bold',
          marginBottom: '3rem',
          textAlign: 'center',
          color: '#FFFFFF',
          animation: 'slideUp 0.8s ease-out'
        }}>
          Testimonios
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem'
        }}>
          {testimonials.map((t, i) => (
            <div
              key={i}
              style={{
                padding: '2rem',
                background: 'linear-gradient(135deg, rgba(30, 30, 50, 0.8), rgba(40, 40, 60, 0.8))',
                borderRadius: '1rem',
                border: '1px solid rgba(56, 189, 248, 0.2)',
                animation: `slideUp 0.8s ease-out ${0.1 + i * 0.1}s both`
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
              <p style={{ color: '#BBBBBB', marginBottom: '1rem', fontStyle: 'italic', lineHeight: 1.6 }}>
                "{t.text}"
              </p>
              <div>
                <p style={{ fontWeight: 'bold', color: '#38BDF8' }}>{t.name}</p>
                <p style={{ color: '#888888', fontSize: '0.9rem' }}>{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
