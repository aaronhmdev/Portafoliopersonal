export function Contact() {
  return (
    <section id="contact" style={{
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
        .form-input {
          padding: 0.75rem 1rem;
          background: rgba(56, 189, 248, 0.1);
          border: 1px solid rgba(56, 189, 248, 0.2);
          borderRadius: 0.5rem;
          color: #FFFFFF;
          fontFamily: inherit;
          fontSize: 1rem;
          transition: all 0.3s ease;
        }
        .form-input:focus {
          outline: none;
          borderColor: rgba(56, 189, 248, 0.6);
          boxShadow: 0 0 20px rgba(56, 189, 248, 0.2);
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
          Contacto
        </h2>

        <form
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem',
            animation: 'slideUp 0.8s ease-out 0.1s both'
          }}
          onSubmit={(e) => {
            e.preventDefault()
            alert('¡Gracias por tu mensaje!')
          }}
        >
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#38BDF8' }}>Nombre</label>
            <input
              className="form-input"
              type="text"
              placeholder="Tu nombre"
              required
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#38BDF8' }}>Email</label>
            <input
              className="form-input"
              type="email"
              placeholder="tu@email.com"
              required
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#38BDF8' }}>Mensaje</label>
            <textarea
              className="form-input"
              placeholder="Tu mensaje aquí..."
              rows={5}
              style={{ resize: 'vertical' }}
              required
            />
          </div>

          <button
            type="submit"
            style={{
              padding: '1rem',
              background: 'linear-gradient(135deg, #38BDF8, #00D9FF)',
              color: '#000',
              fontWeight: 'bold',
              borderRadius: '0.5rem',
              border: 'none',
              cursor: 'pointer',
              fontSize: '1rem',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)'
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(56, 189, 248, 0.4)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            Enviar Mensaje
          </button>
        </form>
      </div>
    </section>
  )
}
