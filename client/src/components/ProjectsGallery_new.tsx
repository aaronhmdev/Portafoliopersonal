export function ProjectsGallery() {
  const projects = [
    { title: 'E-Commerce Platform', desc: 'Full stack SaaS platform', tags: ['React', 'Node.js', 'MongoDB'], icon: '🛍️' },
    { title: 'Portfolio Showcase', desc: 'Sitio dinámico con animaciones', tags: ['React', 'Framer Motion', 'Tailwind'], icon: '🎨' },
    { title: 'Real-time Chat App', desc: 'Aplicación de mensajería en tiempo real', tags: ['React', 'Socket.io', 'Express'], icon: '💬' },
  ]

  return (
    <section id="projects" style={{
      padding: '5rem 2rem',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #000000 100%)',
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
          Proyectos
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem'
        }}>
          {projects.map((project, i) => (
            <div
              key={i}
              style={{
                padding: '2rem',
                background: 'linear-gradient(135deg, rgba(30, 30, 50, 0.8), rgba(40, 40, 60, 0.8))',
                borderRadius: '1rem',
                border: '1px solid rgba(56, 189, 248, 0.2)',
                animation: `slideUp 0.8s ease-out ${0.1 + i * 0.1}s both`,
                cursor: 'pointer',
                transition: 'all 0.3s ease'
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
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{project.icon}</div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 'bold', color: '#38BDF8', marginBottom: '0.5rem' }}>
                {project.title}
              </h3>
              <p style={{ color: '#BBBBBB', marginBottom: '1rem', lineHeight: 1.6 }}>{project.desc}</p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {project.tags.map((tag, j) => (
                  <span
                    key={j}
                    style={{
                      padding: '0.25rem 0.75rem',
                      background: 'rgba(56, 189, 248, 0.1)',
                      borderRadius: '20px',
                      fontSize: '0.75rem',
                      color: '#38BDF8',
                      border: '1px solid rgba(56, 189, 248, 0.3)'
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
