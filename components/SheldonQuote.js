import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const quotes = [
  "I'm not crazy; my mother had me tested.",
  "I'm a physicist. I have a working knowledge of the entire universe and everything it contains.",
  "That's no reason to cry. One cries because one is sad. For example, I cry because others are stupid, and that makes me sad.",
  "I often forget other people have limitations.",
  "I'm not insane, my mother had me tested. Although I do regret not following up on the result of my tests.",
  "Scissors cuts paper, paper covers rock, rock crushes lizard, lizard poisons Spock, Spock smashes scissors, scissors decapitates lizard, lizard eats paper, paper disproves Spock, Spock vaporizes rock, and as it always has, rock crushes scissors.",
  "I'm a physicist. I have a working knowledge of the entire universe and everything it contains... Cosmos, physics, mathematics, binary code, everything.",
  "The need to find another human being to share one's life with has always puzzled me. Maybe because I'm so interesting all by myself.",
]

export default function SheldonQuote() {
  const [quote, setQuote] = useState('')
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    // Set initial random quote
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)]
    setQuote(randomQuote)

    // Change quote every 30 seconds
    const interval = setInterval(() => {
      const newQuote = quotes[Math.floor(Math.random() * quotes.length)]
      setQuote(newQuote)
    }, 30000)

    return () => clearInterval(interval)
  }, [])

  const handleClose = () => {
    setVisible(false)
  }

  if (!visible || !quote) return null

  return (
    <div className="fixed bottom-6 left-6 right-6 md:left-auto md:right-6 md:max-w-md z-50 pointer-events-none">
      <motion.div
        key={quote}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5 }}
        className="card p-4 pointer-events-auto backdrop-blur-xl bg-white/10 border-bbtYellow/30 relative"
      >
        <button
          onClick={handleClose}
          className="absolute top-2 right-2 text-white/60 hover:text-white transition-colors text-xl leading-none"
          aria-label="Close quote"
        >
          ✕
        </button>
        <div className="flex items-start gap-3 pr-6">
          <div className="text-3xl">🤓</div>
          <div>
            <p className="text-sm italic text-white/90">&ldquo;{quote}&rdquo;</p>
            <p className="mt-2 text-xs text-bbtYellow">— Sheldon Cooper</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
