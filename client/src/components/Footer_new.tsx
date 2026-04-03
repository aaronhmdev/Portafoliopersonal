export function Footer() {
  return (
    <footer style={{
      padding: '3rem 2rem',
      background: '#000000',
      borderTop: '1px solid rgba(56, 189, 248, 0.2)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{ maxWidth: '80rem', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '2rem',
          marginBottom: '2rem'
        }}>
          {/* About */}
          <div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#38BDF8', marginBottom: '1rem' }}>
              Portfolio
            </h3>
            <p style={{ color: '#999999', fontSize: '0.95rem', lineHeight: 1.6 }}>
              Desarrollador full stack apasionado por crear soluciones digitales innovadoras
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#38BDF8', marginBottom: '1rem' }}>
              Enlaces
            </h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {['Inicio', 'Proyectos', 'Sobre Mí', 'Contacto'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} style={{
                    color: '#999999',
                    textDecoration: 'none',
                    fontSize: '0.95rem',
                    transition: 'color 0.3s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#38BDF8'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#999999'}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#38BDF8', marginBottom: '1rem' }}>
              Social
            </h3>
            <div style={{ display: 'flex', gap: '1rem' }}>
              {['GitHub', 'LinkedIn', 'Twitter'].map((social) => (
                <a
                  key={social}
                  href="#"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: 'rgba(56, 189, 248, 0.1)',
                    border: '1px solid rgba(56, 189, 248, 0.3)',
                    color: '#38BDF8',
                    textDecoration: 'none',
                    transition: 'all 0.3s',
                    fontSize: '0.9rem'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(56, 189, 248, 0.2)'
                    e.currentTarget.style.borderColor = 'rgba(56, 189, 248, 0.6)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(56, 189, 248, 0.1)'
                    e.currentTarget.style.borderColor = 'rgba(56, 189, 248, 0.3)'
                  }}
                >
                  {social[0]}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid rgba(56, 189, 248, 0.1)',
          paddingTop: '2rem',
          textAlign: 'center',
          color: '#666666',
          fontSize: '0.9rem'
        }}>
          <p>© 2024 Tu Nombre. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
