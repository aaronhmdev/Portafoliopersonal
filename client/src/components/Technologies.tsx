export function Technologies() {
  const technologies = [
    { name: 'JavaScript', icon: '⚡', color: '#F7DF1E' },
    { name: 'TypeScript', icon: '🔷', color: '#3178C6' },
    { name: 'React', icon: '⚛️', color: '#61DAFB' },
    { name: 'Node.js', icon: '🟩', color: '#339933' },
    { name: 'Express', icon: '🚂', color: '#90C53F' },
    { name: 'MongoDB', icon: '🍃', color: '#13AA52' },
    { name: 'PostgreSQL', icon: '🐘', color: '#336791' },
    { name: 'Firebase', icon: '🔥', color: '#FFCA28' },
    { name: 'Tailwind CSS', icon: '🎨', color: '#38B2AC' },
    { name: 'Git', icon: '🌳', color: '#F1502F' },
    { name: 'GitHub', icon: '🐙', color: '#181717' },
    { name: 'Docker', icon: '🐳', color: '#2496ED' },
    { name: 'Python', icon: '🐍', color: '#3776AB' },
    { name: 'REST API', icon: '🔗', color: '#38BDF8' },
    { name: 'GraphQL', icon: '💠', color: '#E10098' },
    { name: 'Socket.io', icon: '⚙️', color: '#010101' },
  ]

  const learning = [
    { name: 'Next.js', icon: '▲', color: '#000000' },
    { name: 'React Native', icon: '📱', color: '#61DAFB' },
    { name: 'AWS', icon: '☁️', color: '#FF9900' },
    { name: 'Kubernetes', icon: '⛵', color: '#326CE5' },
  ]

  return (
    <section id="technologies" style={{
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
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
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
          Tecnologías & Lenguajes 🛠️
        </h2>

        <p style={{
          textAlign: 'center',
          color: '#BBBBBB',
          fontSize: '1.1rem',
          marginBottom: '3rem',
          maxWidth: '600px',
          margin: '0 auto 3rem'
        }}>
          Soy estudiante de Ingeniería de Sistemas en proceso de aprendizaje constante. Aquí están las tecnologías que estoy dominando y las que estoy estudiando.
        </p>

        {/* Tecnologías Dominadas */}
        <div style={{ marginBottom: '4rem' }}>
          <h3 style={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
            color: '#38BDF8',
            marginBottom: '2rem',
            textAlign: 'center'
          }}>
            ✅ Tecnologías que Domino
          </h3>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
            gap: '1.5rem'
          }}>
            {technologies.map((tech, i) => (
              <div
                key={i}
                style={{
                  padding: '1.5rem',
                  background: 'linear-gradient(135deg, rgba(30, 30, 50, 0.8), rgba(40, 40, 60, 0.8))',
                  borderRadius: '1rem',
                  border: '1px solid rgba(56, 189, 248, 0.2)',
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  animation: `slideUp 0.8s ease-out ${0.05 + i * 0.05}s both`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(56, 189, 248, 0.6)'
                  e.currentTarget.style.boxShadow = '0 0 30px rgba(56, 189, 248, 0.3)'
                  e.currentTarget.style.transform = 'translateY(-15px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(56, 189, 248, 0.2)'
                  e.currentTarget.style.boxShadow = 'none'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                <div style={{
                  fontSize: '2.5rem',
                  marginBottom: '0.5rem'
                }}>
                  {tech.icon}
                </div>
                <p style={{
                  color: '#FFFFFF',
                  fontWeight: '600',
                  fontSize: '0.9rem',
                  margin: 0
                }}>
                  {tech.name}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Tecnologías en Aprendizaje */}
        <div style={{
          padding: '2rem',
          background: 'rgba(56, 189, 248, 0.05)',
          borderRadius: '1.5rem',
          border: '2px dashed rgba(56, 189, 248, 0.3)',
        }}>
          <h3 style={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
            color: '#00D9FF',
            marginBottom: '2rem',
            textAlign: 'center'
          }}>
            📚 Actualmente Aprendiendo
          </h3>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
            gap: '1.5rem'
          }}>
            {learning.map((tech, i) => (
              <div
                key={i}
                style={{
                  padding: '1.5rem',
                  background: 'linear-gradient(135deg, rgba(0, 217, 255, 0.1), rgba(56, 189, 248, 0.1))',
                  borderRadius: '1rem',
                  border: '1px solid rgba(0, 217, 255, 0.4)',
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(0, 217, 255, 0.8)'
                  e.currentTarget.style.boxShadow = '0 0 30px rgba(0, 217, 255, 0.3)'
                  e.currentTarget.style.transform = 'translateY(-10px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(0, 217, 255, 0.4)'
                  e.currentTarget.style.boxShadow = 'none'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                <div style={{
                  position: 'absolute',
                  top: '5px',
                  right: '5px',
                  width: '20px',
                  height: '20px',
                  background: '#FFD700',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.7rem',
                  fontWeight: 'bold',
                  color: '#000'
                }}>
                  ⭐
                </div>
                <div style={{
                  fontSize: '2.5rem',
                  marginBottom: '0.5rem'
                }}>
                  {tech.icon}
                </div>
                <p style={{
                  color: '#00D9FF',
                  fontWeight: '600',
                  fontSize: '0.9rem',
                  margin: 0
                }}>
                  {tech.name}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Skills Summary */}
        <div style={{
          marginTop: '4rem',
          padding: '2rem',
          background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.1), rgba(0, 217, 255, 0.1))',
          borderRadius: '1.5rem',
          border: '1px solid rgba(56, 189, 248, 0.2)',
          textAlign: 'center'
        }}>
          <h3 style={{
            fontSize: '1.3rem',
            fontWeight: 'bold',
            color: '#38BDF8',
            marginBottom: '1rem'
          }}>
            Mi Especialidad
          </h3>
          <p style={{
            color: '#BBBBBB',
            lineHeight: 1.8,
            fontSize: '1rem'
          }}>
            🎯 <strong>Full Stack Development</strong> • Diseño responsivo • Aplicaciones escalables • Bases de datos relacionales y NoSQL • Arquitectura de microservicios • CI/CD pipelines
          </p>
        </div>
      </div>
    </section>
  )
}
