import { FiGithub, FiLinkedin, FiMail, FiArrowUp, FiPhone, FiMapPin } from 'react-icons/fi'
import { SiTwitter, SiInstagram } from 'react-icons/si'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: FiGithub, url: 'https://github.com', label: 'GitHub', hoverColor: '#ffffff' },
    { icon: FiLinkedin, url: 'https://linkedin.com', label: 'LinkedIn', hoverColor: '#3b82f6' },
    { icon: SiTwitter, url: 'https://twitter.com', label: 'Twitter', hoverColor: '#60a5fa' },
    { icon: SiInstagram, url: 'https://instagram.com', label: 'Instagram', hoverColor: '#ec4899' },
    { icon: FiMail, url: 'mailto:tu@email.com', label: 'Email', hoverColor: '#38BDF8' },
  ]

  const quickLinks = [
    { label: 'Inicio', href: '#hero' },
    { label: 'Sobre Mí', href: '#about' },
    { label: 'Proyectos', href: '#projects' },
    { label: 'Contacto', href: '#contact' },
  ]

  const contactInfo = [
    { icon: FiMail, text: 'email@ejemplo.com' },
    { icon: FiPhone, text: '+34 123 456 789' },
    { icon: FiMapPin, text: 'España' },
  ]

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const footerStyle = {
    background: 'linear-gradient(135deg, #000000 0%, #0a0a0a 50%, #1a1a2e 100%)',
    position: 'relative' as const,
    overflow: 'hidden',
  }

  const containerStyle = {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '4rem 1rem',
    position: 'relative' as const,
    zIndex: 10,
  }

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '3rem',
    marginBottom: '3rem',
  }

  const sectionTitleStyle = {
    fontSize: '1.3rem',
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: '1rem',
  }

  const brandTitleStyle = {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    background: 'linear-gradient(to right, #38BDF8, #00D9FF)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text' as const,
  }

  const brandDescStyle = {
    color: '#b0b0b0',
    fontSize: '0.9rem',
    lineHeight: '1.6',
  }

  const socialContainerStyle = {
    display: 'flex',
    gap: '0.5rem',
    paddingTop: '1rem',
  }

  const socialIconStyle = {
    padding: '0.5rem',
    borderRadius: '0.5rem',
    background: 'rgba(30, 30, 50, 0.5)',
    color: '#38BDF8',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
  }

  const linksListStyle = {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '0.5rem',
  }

  const linkStyle = {
    color: '#b0b0b0',
    textDecoration: 'none',
    fontSize: '0.95rem',
    transition: 'all 0.3s ease',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  }

  const contactItemStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    color: '#b0b0b0',
    fontSize: '0.9rem',
    transition: 'all 0.3s ease',
  }

  const subscribeButtonStyle = {
    width: '100%',
    padding: '0.75rem 1rem',
    background: 'linear-gradient(to right, #38BDF8, #00D9FF)',
    color: '#000',
    fontWeight: 'bold',
    border: 'none',
    borderRadius: '0.5rem',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    fontSize: '0.95rem',
  }

  const dividerStyle = {
    height: '1px',
    background: 'linear-gradient(to right, transparent, rgba(56, 189, 248, 0.3), transparent)',
    margin: '3rem 0',
  }

  const bottomSectionStyle = {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '1.5rem',
    alignItems: 'center',
    justifyContent: 'space-between',
  }

  const copyrightStyle = {
    textAlign: 'center' as const,
  }

  const copyrightTextStyle = {
    color: '#b0b0b0',
    fontSize: '0.85rem',
  }

  const copyrightSubStyle = {
    color: '#909090',
    fontSize: '0.75rem',
    marginTop: '0.5rem',
  }

  const statsStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '2rem',
    textAlign: 'center' as const,
  }

  const statNumberStyle = {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#38BDF8',
  }

  const statLabelStyle = {
    fontSize: '0.75rem',
    color: '#909090',
    marginTop: '0.25rem',
  }

  const scrollToTopButtonStyle = {
    padding: '0.75rem',
    borderRadius: '0.5rem',
    background: 'linear-gradient(to right, #38BDF8, #00D9FF)',
    color: '#000',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }

  return (
    <footer style={footerStyle}>
      <style>{`
        @keyframes float-footer {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.3; }
          50% { transform: translate(50px, -50px) scale(1.1); opacity: 0.6; }
        }
        
        .footer-bg {
          animation: float-footer 8s ease-in-out infinite;
        }
      `}</style>

      {/* Background decoration */}
      <div
        className="footer-bg"
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(56, 189, 248, 0.1), transparent)',
          borderRadius: '50%',
          filter: 'blur(100px)',
          pointerEvents: 'none',
        }}
      />

      <div style={containerStyle}>
        {/* Main Grid */}
        <div style={gridStyle}>
          {/* Brand Section */}
          <div>
            <div style={brandTitleStyle}>PortaFolio</div>
            <p style={brandDescStyle}>
              Transformando ideas en soluciones digitales modernas y escalables.
            </p>
            <div style={socialContainerStyle}>
              {socialLinks.slice(0, 3).map((link) => {
                const Icon = link.icon
                return (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={socialIconStyle}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = link.hoverColor
                      e.currentTarget.style.transform = 'scale(1.2) translateY(-5px)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#38BDF8'
                      e.currentTarget.style.transform = 'scale(1) translateY(0)'
                    }}
                    aria-label={link.label}
                  >
                    <Icon size={18} />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={sectionTitleStyle}>Enlaces Rápidos</h4>
            <ul style={linksListStyle}>
              {quickLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  style={linkStyle}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#38BDF8'
                    e.currentTarget.style.transform = 'translateX(5px)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = '#b0b0b0'
                    e.currentTarget.style.transform = 'translateX(0)'
                  }}
                >
                  <span>→</span> {link.label}
                </a>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={sectionTitleStyle}>Contacto</h4>
            <ul style={linksListStyle}>
              {contactInfo.map((info, idx) => {
                const Icon = info.icon
                return (
                  <li key={idx} style={contactItemStyle}>
                    <Icon size={16} style={{ color: '#38BDF8', flexShrink: 0 }} />
                    <span>{info.text}</span>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 style={sectionTitleStyle}>Newsletter</h4>
            <p style={brandDescStyle}>
              Recibe actualizaciones sobre nuevos proyectos
            </p>
            <button
              style={subscribeButtonStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)'
                e.currentTarget.style.boxShadow = '0 0 30px rgba(56, 189, 248, 0.5)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              Suscribirse
            </button>
          </div>
        </div>

        {/* Divider */}
        <div style={dividerStyle} />

        {/* Bottom Section */}
        <div style={bottomSectionStyle}>
          <div style={copyrightStyle}>
            <p style={copyrightTextStyle}>
              © {currentYear} Tu Nombre. Todos los derechos reservados.
            </p>
            <p style={copyrightSubStyle}>
              Hecho con <span style={{ color: '#00D9FF' }}>❤️</span> en React • CSS-in-JS • TypeScript
            </p>
          </div>

          {/* Stats */}
          <div style={statsStyle}>
            <div>
              <div style={statNumberStyle}>50+</div>
              <p style={statLabelStyle}>Proyectos</p>
            </div>
            <div>
              <div style={statNumberStyle}>100%</div>
              <p style={statLabelStyle}>Satisfacción</p>
            </div>
            <div>
              <div style={statNumberStyle}>24/7</div>
              <p style={statLabelStyle}>Disponible</p>
            </div>
          </div>

          {/* Scroll to top */}
          <button
            onClick={scrollToTop}
            style={scrollToTopButtonStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px) scale(1.1)'
              e.currentTarget.style.boxShadow = '0 0 30px rgba(56, 189, 248, 0.5)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)'
              e.currentTarget.style.boxShadow = 'none'
            }}
            aria-label="Ir arriba"
          >
            <FiArrowUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  )
}
