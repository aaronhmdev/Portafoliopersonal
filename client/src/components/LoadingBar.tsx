import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export const LoadingBar: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let interval: NodeJS.Timeout
    let timeout: NodeJS.Timeout

    if (isLoading) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 90) return prev
          return prev + Math.random() * 30
        })
      }, 300)

      timeout = setTimeout(() => {
        setProgress(100)
        setTimeout(() => setIsLoading(false), 500)
      }, 2000)
    }

    return () => {
      clearInterval(interval)
      clearTimeout(timeout)
    }
  }, [isLoading])

  if (!isLoading) return null

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 z-50 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
      initial={{ scaleX: 0, originX: 0 }}
      animate={{ scaleX: progress / 100 }}
      transition={{ duration: 0.3 }}
      style={{
        boxShadow: '0 0 10px rgba(59, 130, 246, 0.8)',
      }}
    />
  )
}
