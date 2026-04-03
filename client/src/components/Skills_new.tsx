export function Skills() {
  const skills = [
    { category: 'Frontend', items: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Next.js', 'Vue.js'] },
    { category: 'Backend', items: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'REST API', 'GraphQL'] },
    { category: 'Tools', items: ['Git', 'Docker', 'Vercel', 'AWS', 'Figma', 'VS Code'] },
  ]

  return (
    <section id="skills" style={{
      padding: '5rem 2rem',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #000000 100%)',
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
        .skill-item {
          transition: all 0.3s ease;
        }
        .skill-item:hover {
          transform: translateX(5px);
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
          Habilidades
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2rem'
        }}>
          {skills.map((skillGroup, index) => (
            <div
              key={index}
              style={{
                padding: '2rem',
                background: 'linear-gradient(135deg, rgba(30, 30, 50, 0.8), rgba(40, 40, 60, 0.8))',
                borderRadius: '1rem',
                border: '1px solid rgba(56, 189, 248, 0.2)',
                backdropFilter: 'blur(10px)',
                animation: `slideUp 0.8s ease-out ${0.1 + index * 0.1}s both`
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
              <h3 style={{
                fontSize: '1.3rem',
                fontWeight: 'bold',
                color: '#38BDF8',
                marginBottom: '1.5rem'
              }}>
                {skillGroup.category}
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {skillGroup.items.map((item, i) => (
                  <div
                    key={i}
                    className="skill-item"
                    style={{
                      padding: '0.75rem 1rem',
                      background: 'rgba(56, 189, 248, 0.1)',
                      borderRadius: '0.5rem',
                      border: '1px solid rgba(56, 189, 248, 0.2)',
                      color: '#CCCCCC',
                      cursor: 'pointer'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(56, 189, 248, 0.2)'
                      e.currentTarget.style.borderColor = 'rgba(56, 189, 248, 0.6)'
                      e.currentTarget.style.color = '#38BDF8'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(56, 189, 248, 0.1)'
                      e.currentTarget.style.borderColor = 'rgba(56, 189, 248, 0.2)'
                      e.currentTarget.style.color = '#CCCCCC'
                    }}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
