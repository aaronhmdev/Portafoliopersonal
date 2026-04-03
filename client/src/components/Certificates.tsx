export function Certificates() {
  const certificates = [
    {
      title: 'Full Stack Developer Path',
      issuer: 'Udemy / FreeCodeCamp',
      icon: '📜',
      color: '#38BDF8',
      date: 'En progreso',
      skills: ['React', 'Node.js', 'MongoDB', 'Full Stack Development']
    },
    {
      title: 'Responsive Web Design',
      issuer: 'FreeCodeCamp',
      icon: '🎨',
      color: '#38BDF8',
      date: '2024',
      skills: ['HTML5', 'CSS3', 'Responsive Design']
    },
    {
      title: 'JavaScript Fundamentals',
      issuer: 'Codecademy',
      icon: '⚡',
      color: '#F7DF1E',
      date: '2024',
      skills: ['JavaScript', 'ES6+', 'DOM API', 'Asincronía']
    },
    {
      title: 'React Developer',
      issuer: 'Udemy',
      icon: '⚛️',
      color: '#61DAFB',
      date: 'En progreso',
      skills: ['React Hooks', 'Context API', 'React Router', 'State Management']
    },
    {
      title: 'Node.js Backend Development',
      issuer: 'FreeCodeCamp',
      icon: '🟩',
      color: '#339933',
      date: 'En progreso',
      skills: ['Express', 'REST APIs', 'Database Design', 'Authentication']
    },
    {
      title: 'Git & GitHub Essentials',
      issuer: 'GitHub Learning',
      icon: '🌳',
      color: '#F1502F',
      date: '2024',
      skills: ['Git', 'GitHub', 'Version Control', 'Collaboration']
    },
  ]

  return (
    <section id="certificates" style={{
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
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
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
          Mi Camino de Aprendizaje 🎓
        </h2>

        <p style={{
          textAlign: 'center',
          color: '#BBBBBB',
          fontSize: '1.1rem',
          marginBottom: '3rem',
          maxWidth: '600px',
          margin: '0 auto 3rem'
        }}>
          Como estudiante de Ingeniería de Sistemas, estoy completando varios cursos y certificaciones en desarrollo web full stack.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem'
        }}>
          {certificates.map((cert, i) => {
            const isInProgress = cert.date === 'En progreso'

            return (
              <div
                key={i}
                style={{
                  padding: '2rem',
                  background: `linear-gradient(135deg, rgba(30, 30, 50, 0.8), rgba(40, 40, 60, 0.8))`,
                  borderRadius: '1rem',
                  border: isInProgress ? `2px solid ${cert.color}` : `1px solid rgba(56, 189, 248, 0.2)`,
                  animation: `slideUp 0.8s ease-out ${0.1 + i * 0.1}s both`,
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  position: 'relative'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = cert.color
                  e.currentTarget.style.boxShadow = `0 0 30px rgba(${cert.color === '#38BDF8' ? '56, 189, 248' : cert.color === '#61DAFB' ? '97, 218, 251' : '247, 223, 30'}, 0.4)`
                  e.currentTarget.style.transform = 'translateY(-10px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = isInProgress ? cert.color : 'rgba(56, 189, 248, 0.2)'
                  e.currentTarget.style.boxShadow = 'none'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                {/* In Progress Badge */}
                {isInProgress && (
                  <div style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    background: 'rgba(56, 189, 248, 0.2)',
                    color: '#38BDF8',
                    padding: '0.4rem 0.8rem',
                    borderRadius: '20px',
                    fontSize: '0.75rem',
                    fontWeight: 'bold',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    <span style={{
                      width: '8px',
                      height: '8px',
                      background: '#38BDF8',
                      borderRadius: '50%',
                      animation: 'fadeIn 1s ease-in-out infinite'
                    }}></span>
                    En progreso
                  </div>
                )}

                {/* Icon */}
                <div style={{
                  fontSize: '3rem',
                  marginBottom: '1rem',
                  display: 'inline-block'
                }}>
                  {cert.icon}
                </div>

                {/* Content */}
                <h3 style={{
                  fontSize: '1.3rem',
                  fontWeight: 'bold',
                  color: '#38BDF8',
                  marginBottom: '0.5rem',
                  marginTop: '1rem'
                }}>
                  {cert.title}
                </h3>

                <p style={{
                  color: '#BBBBBB',
                  marginBottom: '0.5rem',
                  fontSize: '0.95rem'
                }}>
                  {cert.issuer}
                </p>

                <p style={{
                  color: '#999999',
                  fontSize: '0.85rem',
                  marginBottom: '1.5rem'
                }}>
                  {cert.date}
                </p>

                {/* Skills */}
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.5rem'
                }}>
                  {cert.skills.map((skill, j) => (
                    <span
                      key={j}
                      style={{
                        padding: '0.3rem 0.7rem',
                        background: 'rgba(56, 189, 248, 0.1)',
                        borderRadius: '15px',
                        fontSize: '0.75rem',
                        color: '#38BDF8',
                        border: '1px solid rgba(56, 189, 248, 0.3)'
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Learning Stats */}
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
            marginBottom: '1.5rem'
          }}>
            Mi Dedicación al Aprendizaje
          </h3>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '2rem'
          }}>
            <div>
              <div style={{
                fontSize: '2rem',
                fontWeight: 'bold',
                color: '#38BDF8',
                marginBottom: '0.5rem'
              }}>
                100+
              </div>
              <p style={{ color: '#BBBBBB', margin: 0 }}>Horas de Estudio</p>
            </div>
            <div>
              <div style={{
                fontSize: '2rem',
                fontWeight: 'bold',
                color: '#00D9FF',
                marginBottom: '0.5rem'
              }}>
                6+
              </div>
              <p style={{ color: '#BBBBBB', margin: 0 }}>Cursos Completados</p>
            </div>
            <div>
              <div style={{
                fontSize: '2rem',
                fontWeight: 'bold',
                color: '#FFD700',
                marginBottom: '0.5rem'
              }}>
                4
              </div>
              <p style={{ color: '#BBBBBB', margin: 0 }}>En Progreso Ahora</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
