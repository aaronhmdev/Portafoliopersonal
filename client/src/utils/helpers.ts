// Animación delay helper
export const getStaggerDelay = (index: number, totalItems: number, maxDelay = 0.5) => {
  return (index / totalItems) * maxDelay
}

// Scroll a elemento
export const scrollToElement = (elementId: string) => {
  const element = document.getElementById(elementId)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

// Validar email
export const isValidEmail = (email: string) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Formatear número
export const formatNumber = (num: number) => {
  return new Intl.NumberFormat('es-ES').format(num)
}

// Copiar al portapapeles
export const copyToClipboard = (text: string) => {
  navigator.clipboard.writeText(text)
}

// Obtener color aleatorio
export const getRandomColor = () => {
  const colors = [
    'from-purple-500 to-pink-500',
    'from-blue-500 to-cyan-500',
    'from-green-500 to-emerald-500',
    'from-yellow-500 to-orange-500',
    'from-red-500 to-pink-500',
  ]
  return colors[Math.floor(Math.random() * colors.length)]
}

// Debounce
export const debounce = (fn: Function, delay: number) => {
  let timeoutId: NodeJS.Timeout
  return (...args: any[]) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => fn(...args), delay)
  }
}
