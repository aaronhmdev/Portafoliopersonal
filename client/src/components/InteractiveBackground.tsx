import React from 'react'
import { useMouseGlow } from '@hooks/useMouseGlow'
import { useTheme } from '@hooks/useTheme'

export const InteractiveBackground: React.FC = () => {
  const glowRef = useMouseGlow()
  const { theme } = useTheme()

  const gradientColor = theme === 'dark' 
    ? 'from-blue-500 via-purple-600 to-pink-500'
    : 'from-blue-400 via-purple-500 to-pink-400'

  return (
    <>
      <div
        ref={glowRef}
        className={`fixed w-80 h-80 bg-gradient-to-r ${gradientColor} rounded-full blur-3xl opacity-20 pointer-events-none mix-blend-screen transform -translate-x-1/2 -translate-y-1/2 z-0 transition-opacity duration-300`}
      />
      {/* Segundo glow secundario */}
      <div className={`fixed w-64 h-64 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur-3xl opacity-10 pointer-events-none mix-blend-screen -bottom-32 -right-32 z-0 animate-pulse`} />
    </>
  )
}
