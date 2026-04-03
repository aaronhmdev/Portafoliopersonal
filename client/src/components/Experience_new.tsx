export function Experience() {
  const experiences = [
    { title: 'Senior Developer', company: 'Tech Company', date: '2023 - Present', desc: 'Liderando desarrollo de aplicaciones web' },
    { title: 'Full Stack Developer', company: 'Startup', date: '2021 - 2023', desc: 'Desarrollo de plataforma SaaS' },
    { title: 'Junior Developer', company: 'Agency', date: '2020 - 2021', desc: 'Creación de sitios web' },
  ]

  return (
    <section id="experience" style={{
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

      <div style={{ maxWidth: '60rem', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        <h2 style={{
          fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          fontWeight: 'bold',
          marginBottom: '3rem',
          textAlign: 'center',
          color: '#FFFFFF',
          animation: 'slideUp 0.8s ease-out'
        }}>
          Experiencia
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {experiences.map((exp, i) => (
            <div
              key={i}
              style={{
                padding: '2rem',
                background: 'linear-gradient(135deg, rgba(30, 30, 50, 0.8), rgba(40, 40, 60, 0.8))',
                borderRadius: '1rem',
                border: '1px solid rgba(56, 189, 248, 0.2)',
                borderLeft: '4px solid #38BDF8',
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
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.75rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: 'bold', color: '#38BDF8' }}>{exp.title}</h3>
                  <p style={{ color: '#888888', marginTop: '0.25rem' }}>{exp.company}</p>
                </div>
                <span style={{ color: '#38BDF8', fontSize: '0.9rem', fontWeight: 'bold' }}>{exp.date}</span>
              </div>
              <p style={{ color: '#BBBBBB', lineHeight: 1.6 }}>{exp.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
