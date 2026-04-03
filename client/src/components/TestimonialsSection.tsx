import { useState } from 'react'

interface Testimonial {
  id: number
  name: string
  role: string
  company: string
  content: string
  rating: number
  avatar: string
  featured?: boolean
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'María García',
    role: 'Product Manager',
    company: 'TechStartup Inc',
    content: 'Excelente trabajo en la plataforma e-commerce. El desarrollador entendió perfectamente nuestras necesidades y entregó un producto de calidad superior.',
    rating: 5,
    avatar: '👩‍💼',
    featured: true,
  },
  {
    id: 2,
    name: 'Carlos López',
    role: 'CEO',
    company: 'Digital Solutions',
    content: 'Profesional altamente capacitado. La implementación del dashboard analytics fue impeccable y mejoró significativamente nuestra operación.',
    rating: 5,
    avatar: '👨‍💼',
  },
  {
    id: 3,
    name: 'Sofia Martínez',
    role: 'Directora Técnica',
    company: 'WebAgency Pro',
    content: 'Excelente comunicación durante todo el proyecto. Siempre propuso soluciones innovadoras y el código fue limpio y mantenible.',
    rating: 4.9,
    avatar: '👩‍💻',
    featured: true,
  },
  {
    id: 4,
    name: 'Juan Rodríguez',
    role: 'Founder',
    company: 'Innovate Labs',
    content: 'Un desarrollo excepcional del sistema. El equipo mostró gran expertise en arquitectura de software y mejores prácticas.',
    rating: 5,
    avatar: '👨‍🚀',
  },
]

export function TestimonialsSection() {
  const [selectedIndex, setSelectedIndex] = useState(0)

  const containerStyle = {
    minHeight: '100vh',
    display: 'flex' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    background: 'linear-gradient(135deg, #000000 0%, #0a0a0a 50%, #1a1a2e 100%)',
    padding: '2rem',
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
    marginBottom: '3rem',
    fontSize: '1.1rem',
  }

  const testimonialsGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '2rem',
  }

  const testimonialCardStyle = {
    background: 'rgba(30, 30, 50, 0.6)',
    border: '1px solid rgba(56, 189, 248, 0.2)',
    borderRadius: '1rem',
    padding: '1.5rem',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    position: 'relative' as const,
  }

  const testimonialCardHoverStyle = {
    background: 'rgba(30, 30, 50, 0.9)',
    borderColor: '#38BDF8',
    boxShadow: '0 0 20px rgba(56, 189, 248, 0.3)',
    transform: 'translateY(-10px)',
  }

  const quoteMarkStyle = {
    fontSize: '3rem',
    color: 'rgba(56, 189, 248, 0.2)',
    marginBottom: '0.5rem',
  }

  const contentTextStyle = {
    color: '#b0b0b0',
    fontSize: '0.95rem',
    lineHeight: '1.6',
    marginBottom: '1rem',
    fontStyle: 'italic',
  }

  const ratingStyle = {
    display: 'flex',
    gap: '0.25rem',
    marginBottom: '1rem',
  }

  const authorStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    paddingTop: '1rem',
    borderTop: '1px solid rgba(56, 189, 248, 0.1)',
  }

  const avatarStyle = {
    fontSize: '2rem',
  }

  const authorInfoStyle = {
    flex: 1,
  }

  const nameStyle = {
    fontWeight: 'bold',
    color: '#ffffff',
    fontSize: '0.95rem',
  }

  const roleStyle = {
    fontSize: '0.8rem',
    color: '#909090',
  }

  return (
    <section id="testimonials" style={containerStyle}>
      <div style={contentStyle}>
        <h2 style={titleStyle}>Lo que Dicen Mis Clientes</h2>
        <p style={subtitleStyle}>Testimonios reales de empresas y clientes satisfechos</p>

        {/* Testimonials Grid */}
        <div style={testimonialsGridStyle}>
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              style={selectedIndex === index ? { ...testimonialCardStyle, ...testimonialCardHoverStyle } : testimonialCardStyle}
              onClick={() => setSelectedIndex(index)}
              onMouseEnter={(e) => {
                if (selectedIndex !== index) {
                  Object.assign(e.currentTarget.style, testimonialCardHoverStyle)
                }
              }}
              onMouseLeave={(e) => {
                if (selectedIndex !== index) {
                  Object.assign(e.currentTarget.style, {
                    background: testimonialCardStyle.background,
                    borderColor: 'rgba(56, 189, 248, 0.2)',
                    boxShadow: 'none',
                    transform: 'translateY(0)',
                  })
                }
              }}
            >
              {/* Featured Badge */}
              {testimonial.featured && (
                <div style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  background: '#00D9FF',
                  color: '#000',
                  padding: '0.25rem 0.75rem',
                  borderRadius: '1rem',
                  fontSize: '0.75rem',
                  fontWeight: 'bold',
                }}>
                  ⭐ Destacado
                </div>
              )}

              <div style={quoteMarkStyle}>"</div>

              <p style={contentTextStyle}>
                {testimonial.content}
              </p>

              <div style={ratingStyle}>
                {[...Array(5)].map((_, i) => (
                  <span key={i} style={{ color: i < testimonial.rating ? '#FFD700' : '#666' }}>
                    ★
                  </span>
                ))}
              </div>

              <div style={authorStyle}>
                <div style={avatarStyle}>{testimonial.avatar}</div>
                <div style={authorInfoStyle}>
                  <div style={nameStyle}>{testimonial.name}</div>
                  <div style={roleStyle}>
                    {testimonial.role} @ {testimonial.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
