import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const rajQuotes = [
  "I observe all your commits from the observatory. Impressive consistency!",
  "If I could speak to women, I'd tell them about your amazing projects.",
  "Your code is like the stars in the night sky — beautiful and mysterious.",
  "I may be quiet, but I notice everything. Including your excellent Git history.",
  "In the words of astronomy: your contributions are stellar!",
  "I'd offer you a grasshopper, but I see you prefer coffee while coding.",
]

export default function RajQuote() {
  const [isVisible, setIsVisible] = useState(false)
  const [quote, setQuote] = useState('')

  useEffect(() => {
    const handleKeyPress = (e) => {
      // Shift + R
      if (e.shiftKey && e.key === 'R') {
        const randomQuote = rajQuotes[Math.floor(Math.random() * rajQuotes.length)]
        setQuote(randomQuote)
        setIsVisible(true)

        // Auto-dismiss after 5 seconds
        setTimeout(() => {
          setIsVisible(false)
        }, 5000)
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-6"
          onClick={() => setIsVisible(false)}
        >
          <motion.div
            initial={{ scale: 0.8, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.8, y: 20 }}
            className="bg-gradient-to-br from-indigo-900 to-purple-900 border-4 border-bbtYellow rounded-2xl p-8 max-w-2xl text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Telescope Icon */}
            <motion.div
              initial={{ rotate: -10 }}
              animate={{ rotate: 10 }}
              transition={{ repeat: Infinity, repeatType: 'reverse', duration: 2 }}
              className="text-7xl mb-6"
            >
              🔭
            </motion.div>

            {/* Quote */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-2xl md:text-3xl text-white font-comic mb-6 leading-relaxed"
            >
              &ldquo;{quote}&rdquo;
            </motion.p>

            {/* Signature */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-lg text-bbtYellow font-orbitron font-bold"
            >
              — Raj Koothrappali
            </motion.div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-sm text-white/60 mt-4 italic"
            >
              Chief Observer of Code Contributions
            </motion.p>

            {/* Dismiss hint */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="text-xs text-white/40 mt-6"
            >
              (Press Shift + R anytime to summon me again, or click to dismiss)
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
