import { useState } from 'react'
import { FiSend, FiPhone, FiMail as FiMailIcon, FiMapPin } from 'react-icons/fi'

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')

    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 1500))
      setStatus('success')
      setFormData({ name: '', email: '', subject: '', message: '' })
      setTimeout(() => setStatus('idle'), 3000)
    } catch (error) {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 3000)
    }
  }

  const contactInfo = [
    { icon: FiMailIcon, label: 'Email', value: 'tu@email.com', href: 'mailto:tu@email.com' },
    { icon: FiPhone, label: 'Teléfono', value: '+57 123 456 7890', href: 'tel:+571234567890' },
    { icon: FiMapPin, label: 'Ubicación', value: 'Disponible Globalmente', href: '#' },
  ]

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
    maxWidth: '1000px',
    width: '100%',
  }

  const titleStyle = {
    fontSize: '3rem',
    fontWeight: 'bold',
    textAlign: 'center' as const,
    marginBottom: '1rem',
    background: 'linear-gradient(to right, #ffffff, #38BDF8)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text' as const,
  }

  const subtitleStyle = {
    textAlign: 'center' as const,
    color: '#b0b0b0',
    marginBottom: '2.5rem',
    fontSize: '1rem',
    maxWidth: '600px',
    margin: '0 auto 2.5rem',
  }

  const contactCardsStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1.5rem',
    marginBottom: '3rem',
  }

  const contactCardStyle = {
    background: 'rgba(30, 30, 50, 0.6)',
    border: '1px solid rgba(56, 189, 248, 0.2)',
    borderRadius: '1rem',
    padding: '1.5rem',
    textAlign: 'center' as const,
    transition: 'all 0.3s ease',
    cursor: 'pointer',
  }

  const contactCardHoverStyle = {
    background: 'rgba(30, 30, 50, 0.9)',
    borderColor: '#38BDF8',
    boxShadow: '0 0 20px rgba(56, 189, 248, 0.3)',
    transform: 'translateY(-10px)',
  }

  const contactCardIconStyle = {
    fontSize: '2.5rem',
    color: '#38BDF8',
    marginBottom: '0.75rem',
  }

  const contactCardLabelStyle = {
    fontSize: '0.95rem',
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: '0.5rem',
  }

  const contactCardValueStyle = {
    color: '#b0b0b0',
    fontSize: '0.9rem',
  }

  const formStyle = {
    background: 'rgba(30, 30, 50, 0.6)',
    border: '1px solid rgba(56, 189, 248, 0.2)',
    borderRadius: '1rem',
    padding: '2rem',
  }

  const formGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1.5rem',
    marginBottom: '1.5rem',
  }

  const labelStyle = {
    display: 'block',
    fontSize: '0.9rem',
    fontWeight: 'bold',
    color: '#b0b0b0',
    marginBottom: '0.5rem',
  }

  const inputStyle = {
    width: '100%',
    padding: '0.75rem 1rem',
    background: 'rgba(10, 10, 10, 0.5)',
    border: '1px solid rgba(56, 189, 248, 0.2)',
    borderRadius: '0.5rem',
    color: '#fff',
    fontSize: '0.95rem',
    transition: 'all 0.3s ease',
    outline: 'none' as const,
  }

  const textareaStyle = {
    ...inputStyle,
    resize: 'vertical' as const,
    minHeight: '150px',
    fontFamily: 'inherit',
  }

  const submitButtonStyle = {
    width: '100%',
    padding: '1rem',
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

  const infoBoxStyle = {
    background: 'rgba(56, 189, 248, 0.1)',
    border: '1px solid rgba(56, 189, 248, 0.2)',
    borderRadius: '1rem',
    padding: '1.5rem',
    textAlign: 'center' as const,
    marginTop: '2rem',
  }

  const infoBoxTitleStyle = {
    fontSize: '1.1rem',
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: '0.5rem',
  }

  const infoBoxTextStyle = {
    color: '#b0b0b0',
    fontSize: '0.95rem',
  }

  return (
    <section id="contact" style={containerStyle}>
      <style>{`
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(56, 189, 248, 0.3); }
          50% { box-shadow: 0 0 30px rgba(56, 189, 248, 0.5); }
        }
      `}</style>

      <div style={contentStyle}>
        <h2 style={titleStyle}>Trabajemos Juntos</h2>
        <p style={subtitleStyle}>
          ¿Tienes un proyecto en mente? Me encantaría escucharte y explorar cómo podemos colaborar.
        </p>

        {/* Contact Info Cards */}
        <div style={contactCardsStyle}>
          {contactInfo.map((info, idx) => {
            const Icon = info.icon
            return (
              <a
                key={idx}
                href={info.href}
                style={{
                  ...contactCardStyle,
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => {
                  Object.assign(e.currentTarget.style, contactCardHoverStyle)
                }}
                onMouseLeave={(e) => {
                  Object.assign(e.currentTarget.style, {
                    background: 'rgba(30, 30, 50, 0.6)',
                    borderColor: 'rgba(56, 189, 248, 0.2)',
                    boxShadow: 'none',
                    transform: 'translateY(0)',
                  })
                }}
              >
                <div style={contactCardIconStyle}>
                  <Icon size={40} />
                </div>
                <div style={contactCardLabelStyle}>{info.label}</div>
                <div style={contactCardValueStyle}>{info.value}</div>
              </a>
            )
          })}
        </div>

        {/* Contact Form */}
        <form style={formStyle} onSubmit={handleSubmit}>
          <div style={formGridStyle}>
            {/* Name */}
            <div>
              <label style={labelStyle}>Nombre Completo *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Tu nombre"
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

            {/* Email */}
            <div>
              <label style={labelStyle}>Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="tu@email.com"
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
          </div>

          {/* Subject */}
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={labelStyle}>Asunto *</label>
            <select
              name="subject"
              value={formData.subject}
              onChange={handleChange}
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
            >
              <option value="">Selecciona un asunto</option>
              <option value="Nuevo Proyecto">🚀 Nuevo Proyecto</option>
              <option value="Consulta">💡 Consulta</option>
              <option value="Colaboración">🤝 Colaboración</option>
              <option value="Otro">📝 Otro</option>
            </select>
          </div>

          {/* Message */}
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={labelStyle}>Mensaje *</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              placeholder="Cuéntame sobre tu proyecto..."
              style={textareaStyle}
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

          {/* Submit Button */}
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
                e.currentTarget.style.transform = 'scale(1.02)'
                e.currentTarget.style.boxShadow = '0 0 30px rgba(56, 189, 248, 0.5)'
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)'
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            {status === 'loading' ? (
              <>
                <span style={{ animation: 'spin 1s linear infinite' }}>⏳</span>
                Enviando...
              </>
            ) : (
              <>
                <FiSend size={20} />
                Enviar Mensaje
              </>
            )}
          </button>

          {status === 'success' && (
            <p style={{
              marginTop: '1rem',
              color: '#00D9FF',
              textAlign: 'center',
              fontSize: '0.95rem',
            }}>
              ✅ ¡Mensaje enviado correctamente! Responderé pronto.
            </p>
          )}

          <p style={{
            fontSize: '0.8rem',
            color: '#909090',
            textAlign: 'center',
            marginTop: '1rem',
          }}>
            Responderé tu mensaje lo antes posible
          </p>
        </form>

        {/* Info Box */}
        <div style={infoBoxStyle}>
          <div style={infoBoxTitleStyle}>📍 Disponible Globalmente</div>
          <p style={infoBoxTextStyle}>
            Trabajamos con clientes de todo el mundo. La zona horaria no es limitante para proyectos emocionantes.
          </p>
        </div>
      </div>
    </section>
  )
}
