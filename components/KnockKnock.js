import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function KnockKnock() {
  const [knockCount, setKnockCount] = useState(0)
  const [showKnock, setShowKnock] = useState(false)
  const [lastClickTime, setLastClickTime] = useState(0)

  useEffect(() => {
    const handleClick = (e) => {
      // Check if clicking on the nav logo/title or hero name
      const target = e.target
      const isValidTarget =
        target.closest('h1') ||
        target.closest('a[href="#"]') ||
        target.closest('.knock-trigger')

      if (!isValidTarget) return

      const now = Date.now()

      // Reset if more than 3 seconds between clicks
      if (now - lastClickTime > 3000) {
        setKnockCount(1)
      } else {
        setKnockCount(prev => prev + 1)
      }

      setLastClickTime(now)
    }

    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [lastClickTime])

  useEffect(() => {
    if (knockCount === 3) {
      setShowKnock(true)

      // Play the knock sequence
      const timeout1 = setTimeout(() => {
        setShowKnock(false)
      }, 5000)

      // Reset after animation
      const timeout2 = setTimeout(() => {
        setKnockCount(0)
      }, 6000)

      return () => {
        clearTimeout(timeout1)
        clearTimeout(timeout2)
      }
    }
  }, [knockCount])

  return (
    <AnimatePresence>
      {showKnock && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
        >
          <div className="text-center space-y-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0 }}
              className="text-6xl"
            >
              🚪
            </motion.div>

            <div className="space-y-2 text-2xl font-orbitron text-bbtYellow">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                Knock, knock, knock...
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 }}
                className="text-5xl font-bold"
              >
                Penny?
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.5 }}
              >
                Knock, knock, knock...
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 2 }}
                className="text-5xl font-bold"
              >
                Penny?
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 2.5 }}
              >
                Knock, knock, knock...
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 3 }}
                className="text-5xl font-bold"
              >
                Penny?
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3.5 }}
              className="text-sm text-white/60"
            >
              (Click the logo or your name 3 times to trigger this again)
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
