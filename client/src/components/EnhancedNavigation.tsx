import React from 'react'
import { motion } from 'framer-motion'
import { themeConfig } from '@store/themeStore'
import { Menu, X } from 'lucide-react'

export const EnhancedNavigation: React.FC = () => {
  const colors = themeConfig.dark
  const [isOpen, setIsOpen] = React.useState(false)

  const navItems = [
    { label: 'Inicio', id: 'hero' },
    { label: 'Habilidades', id: 'skills' },
    { label: 'Servicios', id: 'services' },
    { label: 'Proyectos', id: 'projects' },
    { label: 'Certificados', id: 'certificates' },
    { label: 'Contacto', id: 'contact' },
  ]

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      const navHeight = 80
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
      window.scrollTo({
        top: elementPosition - navHeight,
        behavior: 'smooth',
      })
      setIsOpen(false)
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg border-b transition-all duration-300"
      style={{
        backgroundColor: `${colors.bg}e6`,
        borderColor: colors.borderLight,
      }}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <motion.button
          onClick={() => scrollToSection('hero')}
          whileHover={{ scale: 1.05 }}
          className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent cursor-pointer"
        >
          Portfolio
        </motion.button>

        {/* Desktop Menu */}
        <motion.div
          className="hidden md:flex gap-8 items-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {navItems.map((item) => (
            <motion.button
              key={item.id}
              variants={itemVariants}
              onClick={() => scrollToSection(item.id)}
              whileHover={{ scale: 1.05 }}
              className="transition-all cursor-pointer font-medium relative group"
              style={{ color: colors.textSecondary }}
            >
              {item.label}
              <motion.span
                className="absolute bottom-0 left-0 h-0.5 rounded-full"
                initial={{ width: 0 }}
                whileHover={{ width: '100%' }}
                style={{ backgroundColor: colors.primary }}
              />
            </motion.button>
          ))}
        </motion.div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-4">
          <motion.button
            className="p-2"
            onClick={() => setIsOpen(!isOpen)}
            style={{ color: colors.text }}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden px-4 py-4 border-t"
          style={{
            borderColor: colors.borderLight,
            backgroundColor: colors.bgSecondary,
          }}
        >
          {navItems.map((item) => (
            <motion.button
              key={item.id}
              className="block w-full text-left py-3 px-4 rounded transition-all mb-2 font-medium"
              whileHover={{ x: 10 }}
              onClick={() => scrollToSection(item.id)}
              style={{ color: colors.text }}
            >
              {item.label}
            </motion.button>
          ))}
        </motion.div>
      )}
    </motion.nav>
  )
}
