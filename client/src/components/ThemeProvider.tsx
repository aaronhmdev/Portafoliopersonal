import React, { useEffect } from 'react'
import { themeConfig } from '@store/themeStore'

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  useEffect(() => {
    // Forzar tema oscuro permanentemente
    const root = document.documentElement
    const colors = themeConfig.dark

    // Aplicar variables CSS
    Object.entries(colors).forEach(([key, value]) => {
      root.style.setProperty(`--color-${key}`, value)
    })

    // Actualizar clases
    root.classList.add('dark')
    root.classList.remove('light')

    // Cambiar background del body
    document.body.style.backgroundColor = colors.bg
    document.body.style.color = colors.text
    document.documentElement.style.backgroundColor = colors.bg
  }, [])

  return <>{children}</>
}
