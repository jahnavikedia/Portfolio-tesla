import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function BazingaMode() {
  const [bazingaActive, setBazingaActive] = useState(false)
  const [showBazinga, setShowBazinga] = useState(false)

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'b' || e.key === 'B') {
        setBazingaActive(prev => !prev)
        setShowBazinga(true)
        setTimeout(() => setShowBazinga(false), 2000)
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [])

  useEffect(() => {
    if (bazingaActive) {
      document.documentElement.style.setProperty('--bg', '#1a0033')
      document.documentElement.style.setProperty('--fg', '#ffff00')
    } else {
      document.documentElement.style.setProperty('--bg', '#0b1020')
      document.documentElement.style.setProperty('--fg', '#f5f7ff')
    }
  }, [bazingaActive])

  return (
    <AnimatePresence>
      {showBazinga && (
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          exit={{ scale: 0, rotate: 180 }}
          className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
        >
          <div className="relative">
            <motion.div
              className="text-9xl font-bold text-bbtYellow"
              style={{
                fontFamily: 'var(--font-orbitron)',
                textShadow: '0 0 20px rgba(255, 183, 3, 0.8), 0 0 40px rgba(255, 183, 3, 0.6)'
              }}
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ duration: 0.5 }}
            >
              BAZINGA!
            </motion.div>
            <motion.div
              className="absolute inset-0 bg-bbtYellow/20 blur-3xl"
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 1 }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
