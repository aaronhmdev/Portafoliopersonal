import { useState, useEffect } from 'react'
import { FiMenu, FiX, FiCode } from 'react-icons/fi'
import { Sun, Moon } from 'lucide-react'
import { useTheme } from '@hooks/useTheme'

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  const navItems = [
    { label: 'Inicio', href: '#hero' },
    { label: 'Sobre Mí', href: '#about' },
    { label: 'Habilidades', href: '#skills' },
    { label: 'Certificados', href: '#certificates' },
    { label: 'Proyectos', href: '#projects' },
    { label: 'Contacto', href: '#contact' },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navStyle = {
    position: 'fixed' as const,
    top: 0,
    width: '100%',
    zIndex: 50,
    background: isScrolled 
      ? isDark ? 'rgba(10, 10, 10, 0.95)' : 'rgba(255, 255, 255, 0.95)'
      : isDark ? 'rgba(10, 10, 10, 0.8)' : 'rgba(255, 255, 255, 0.8)',
    backdropFilter: 'blur(10px)',
    borderBottom: `1px solid ${isDark ? '#444' : '#ddd'}`,
    transition: 'all 0.3s ease',
    boxShadow: isScrolled ? `0 4px 20px ${isDark ? 'rgba(56, 189, 248, 0.1)' : 'rgba(0, 0, 0, 0.1)'}` : 'none',
    color: isDark ? '#FFFFFF' : '#000000',
  }

  const navContentStyle = {
    maxWidth: '80rem',
    margin: '0 auto',
    padding: '0 1rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: '64px',
  }

  const logoStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontSize: '1.5rem',
    fontWeight: 'bold',
    background: 'linear-gradient(to right, #38BDF8, #00D9FF)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text' as const,
    cursor: 'pointer',
  }

  const navLinksStyle = {
    display: 'flex',
    gap: '2rem',
    alignItems: 'center',
  }

  const navLinkStyle = {
    color: isDark ? '#CCCCCC' : '#666666',
    textDecoration: 'none',
    fontWeight: '500',
    cursor: 'pointer',
    position: 'relative' as const,
    transition: 'color 0.3s',
  }

  return (
    <nav style={navStyle}>
      <div style={navContentStyle}>
        {/* Logo */}
        <div
          style={logoStyle}
          onClick={() => document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <FiCode size={28} style={{ color: '#38BDF8' }} />
          <span>Portfolio</span>
        </div>

        {/* Desktop Navigation Links */}
        <div style={navLinksStyle}>
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => {
                e.preventDefault()
                const element = document.getElementById(item.href.slice(1))
                element?.scrollIntoView({ behavior: 'smooth' })
              }}
              style={navLinkStyle}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#38BDF8')}
              onMouseLeave={(e) => (e.currentTarget.style.color = isDark ? '#CCCCCC' : '#666666')}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Theme Toggle & Mobile Menu */}
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            style={{
              background: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
              border: `1px solid ${isDark ? '#444' : '#ddd'}`,
              color: isDark ? '#FFF' : '#000',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = isDark ? 'rgba(56, 189, 248, 0.2)' : 'rgba(56, 189, 248, 0.1)'
              e.currentTarget.style.borderColor = '#38BDF8'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'
              e.currentTarget.style.borderColor = isDark ? '#444' : '#ddd'
            }}
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            style={{
              background: 'none',
              border: 'none',
              color: isDark ? '#FFF' : '#000',
              fontSize: '1.5rem',
              cursor: 'pointer',
              display: 'flex',
            }}
          >
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column' as const,
            gap: '0.5rem',
            paddingBottom: '1rem',
            paddingTop: '1rem',
            paddingLeft: '1rem',
            paddingRight: '1rem',
            background: isDark ? 'rgba(10, 10, 10, 0.95)' : 'rgba(255, 255, 255, 0.95)',
            borderTop: `1px solid ${isDark ? '#444' : '#ddd'}`,
            position: 'absolute' as const,
            top: '64px',
            left: 0,
            right: 0,
          }}
        >
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => {
                e.preventDefault()
                const element = document.getElementById(item.href.slice(1))
                element?.scrollIntoView({ behavior: 'smooth' })
                setIsOpen(false)
              }}
              style={{
                padding: '0.75rem',
                borderRadius: '0.5rem',
                color: isDark ? '#CCC' : '#666',
                textDecoration: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#38BDF8'
                e.currentTarget.style.background = isDark ? '#1a1a1a' : '#f0f0f0'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = isDark ? '#CCC' : '#666'
                e.currentTarget.style.background = 'transparent'
              }}
            >
              → {item.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}

