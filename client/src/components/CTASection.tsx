import { useState } from 'react'
import { FiArrowRight, FiMail } from 'react-icons/fi'

export function CTASection() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')

    try {
      // Simulate subscription
      await new Promise(resolve => setTimeout(resolve, 1500))
      setStatus('success')
      setEmail('')
      setTimeout(() => setStatus('idle'), 3000)
    } catch (error) {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 3000)
    }
  }

  const containerStyle = {
    minHeight: '100vh',
    display: 'flex' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    background: 'linear-gradient(135deg, #000000 0%, #0a0a0a 50%, #1a1a2e 100%)',
    padding: '2rem',
    position: 'relative' as const,
    overflow: 'hidden',
  }

  const contentStyle = {
    maxWidth: '800px',
    width: '100%',
    textAlign: 'center' as const,
  }

  const titleStyle = {
    fontSize: '3rem',
    fontWeight: 'bold',
    marginBottom: '1rem',
    background: 'linear-gradient(to right, #ffffff, #38BDF8)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text' as const,
  }

  const descriptionStyle = {
    fontSize: '1.1rem',
    color: '#b0b0b0',
    marginBottom: '2.5rem',
    lineHeight: '1.6',
  }

  const buttonsContainerStyle = {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '1.5rem',
    marginBottom: '2rem',
    justifyContent: 'center',
    alignItems: 'center',
  }

  const primaryButtonStyle = {
    padding: '0.75rem 2rem',
    background: 'linear-gradient(to right, #38BDF8, #00D9FF)',
    color: '#000',
    fontWeight: 'bold',
    border: 'none',
    borderRadius: '0.5rem',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    fontSize: '1rem',
  }

  const secondaryButtonStyle = {
    padding: '0.75rem 2rem',
    background: 'transparent',
    color: '#38BDF8',
    fontWeight: 'bold',
    border: '2px solid #38BDF8',
    borderRadius: '0.5rem',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    fontSize: '1rem',
  }

  const formContainerStyle = {
    maxWidth: '500px',
    margin: '0 auto',
  }

  const formStyle = {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '1rem',
  }

  const inputContainerStyle = {
    display: 'flex',
    gap: '0.75rem',
    flexWrap: 'wrap' as const,
    justifyContent: 'center',
  }

  const inputStyle = {
    flex: '1 1 200px',
    padding: '0.75rem 1rem 0.75rem 2.5rem',
    background: 'rgba(30, 30, 50, 0.6)',
    border: '1px solid rgba(56, 189, 248, 0.2)',
    borderRadius: '0.5rem',
    color: '#fff',
    fontSize: '0.95rem',
    transition: 'all 0.3s ease',
    outline: 'none',
    position: 'relative' as const,
  }

  const submitButtonStyle = {
    padding: '0.75rem 1.5rem',
    background: '#38BDF8',
    color: '#000',
    fontWeight: 'bold',
    border: 'none',
    borderRadius: '0.5rem',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    fontSize: '1rem',
  }

  const messageStyle = {
    fontSize: '0.9rem',
    color: '#b0b0b0',
    textAlign: 'center' as const,
    marginTop: '0.5rem',
  }

  const successStyle = {
    color: '#00D9FF',
    fontSize: '0.95rem',
  }

  return (
    <section style={containerStyle}>
      <style>{`
        @keyframes float-bg {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.5; }
          50% { transform: translate(-50px, -50px) scale(1.2); opacity: 0.8; }
        }
        
        .cta-bg-element {
          animation: float-bg 6s ease-in-out infinite;
        }
      `}</style>

      {/* Background Animated Element */}
      <div
        className="cta-bg-element"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(56, 189, 248, 0.2), transparent)',
          borderRadius: '50%',
          filter: 'blur(80px)',
          pointerEvents: 'none',
        }}
      />

      <div style={contentStyle}>
        <h2 style={titleStyle}>¿Listo para Tu Próximo Proyecto?</h2>
        <p style={descriptionStyle}>
          Conectemos y exploremos cómo puedo ayudarte a transformar tu idea en una solución digital excepcional
        </p>

        {/* CTA Buttons */}
        <div style={buttonsContainerStyle}>
          <button
            style={primaryButtonStyle}
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)'
              e.currentTarget.style.boxShadow = '0 0 30px rgba(56, 189, 248, 0.5)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)'
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            Comenzar Proyecto
            <FiArrowRight />
          </button>

          <button
            style={secondaryButtonStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(56, 189, 248, 0.1)'
              e.currentTarget.style.transform = 'scale(1.05)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent'
              e.currentTarget.style.transform = 'scale(1)'
            }}
          >
            📅 Agendar Reunión
          </button>
        </div>

        {/* Newsletter Subscription */}
        <div style={formContainerStyle}>
          <form style={formStyle} onSubmit={handleSubscribe}>
            <div style={inputContainerStyle}>
              <div style={{ position: 'relative', flex: '1 1 200px' }}>
                <FiMail style={{
                  position: 'absolute',
                  left: '1rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#909090',
                }} />
                <input
                  type="email"
                  placeholder="tu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={inputStyle}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#38BDF8'
                    e.currentTarget.style.boxShadow = '0 0 10px rgba(56, 189, 248, 0.2)'
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(56, 189, 248, 0.2)'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                />
              </div>
              <button
                type="submit"
                disabled={status === 'loading'}
                style={{
                  ...submitButtonStyle,
                  opacity: status === 'loading' ? 0.5 : 1,
                  cursor: status === 'loading' ? 'not-allowed' : 'pointer',
                }}
                onMouseEnter={(e) => {
                  if (status !== 'loading') {
                    e.currentTarget.style.background = '#00D9FF'
                    e.currentTarget.style.transform = 'scale(1.05)'
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#38BDF8'
                  e.currentTarget.style.transform = 'scale(1)'
                }}
              >
                {status === 'loading' ? '⏳' : '→'}
              </button>
            </div>

            {status === 'success' && (
              <p style={{ ...messageStyle, ...successStyle }}>
                ✅ ¡Gracias! Te enviamos confirmación.
              </p>
            )}

            <p style={messageStyle}>
              No spam, solo actualizaciones sobre nuevos proyectos
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
