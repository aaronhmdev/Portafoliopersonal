import { useEffect, useState } from 'react'

export function Loading() {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      background: 'linear-gradient(135deg, #000000 0%, #0a0a0a 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999,
      animation: 'fadeOut 0.5s ease-in-out 2s forwards'
    }}>
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        @keyframes fadeOut {
          to { opacity: 0; visibility: hidden; }
        }
      `}</style>

      <div style={{ textAlign: 'center' }}>
        {/* Spinner circular */}
        <div style={{
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          border: '3px solid rgba(56, 189, 248, 0.2)',
          borderTop: '3px solid #38BDF8',
          animation: 'spin 1s linear infinite',
          margin: '0 auto 2rem'
        }} />

        {/* Texto con animación */}
        <h2 style={{
          color: '#38BDF8',
          fontSize: '1.5rem',
          fontWeight: 'bold',
          marginBottom: '1rem',
          animation: 'pulse 2s ease-in-out infinite'
        }}>
          Cargando Portafolio...
        </h2>
        <p style={{
          color: '#888888',
          fontSize: '0.9rem'
        }}>
          Preparando tu experiencia
        </p>
      </div>
    </div>
  )
}
