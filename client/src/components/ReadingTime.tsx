import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FiClock } from 'react-icons/fi'

interface ReadingTimeProps {
  text?: string
  wordsPerMinute?: number
}

export function ReadingTime({ text = '', wordsPerMinute = 200 }: ReadingTimeProps) {
  const [readingTime, setReadingTime] = useState(0)

  useEffect(() => {
    if (!text) {
      const bodyText = document.body.innerText
      const words = bodyText.split(/\s+/).length
      setReadingTime(Math.ceil(words / wordsPerMinute))
    } else {
      const words = text.split(/\s+/).length
      setReadingTime(Math.ceil(words / wordsPerMinute))
    }
  }, [text, wordsPerMinute])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex items-center gap-2 text-gray-400 text-sm"
    >
      <FiClock size={16} />
      <span>{readingTime} min de lectura</span>
    </motion.div>
  )
}
