export function CTASection() {
  return (
    <section style={{
      padding: '5rem 2rem',
      background: 'linear-gradient(135deg, #38BDF8 0%, #00D9FF 100%)',
      position: 'relative',
      overflow: 'hidden',
      textAlign: 'center'
    }}>
      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div style={{ maxWidth: '60rem', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        <h2 style={{
          fontSize: 'clamp(2rem, 5vw, 3rem)',
          fontWeight: 'bold',
          marginBottom: '1rem',
          color: '#000000',
          animation: 'slideUp 0.8s ease-out'
        }}>
          ¿Listo para trabajar juntos?
        </h2>
        <p style={{
          fontSize: '1.1rem',
          color: 'rgba(0, 0, 0, 0.8)',
          marginBottom: '2rem',
          animation: 'slideUp 0.8s ease-out 0.1s both'
        }}>
          Contáctame y hablemos sobre tu próximo proyecto
        </p>
        <button
          onClick={() => {
            const element = document.getElementById('contact')
            element?.scrollIntoView({ behavior: 'smooth' })
          }}
          style={{
            padding: '1rem 2rem',
            background: '#000000',
            color: '#FFFFFF',
            fontWeight: 'bold',
            borderRadius: '0.5rem',
            border: 'none',
            cursor: 'pointer',
            fontSize: '1rem',
            animation: 'slideUp 0.8s ease-out 0.2s both',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-3px)'
            e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = 'none'
          }}
        >
          Empecemos
        </button>
      </div>
    </section>
  )
}
