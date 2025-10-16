import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const ops = ['+', '-', '×', '÷']

const captions = [
  "That's how much profit I can bring to your company.",
  "That's approximately my debugging speed per minute.",
  "Seems like a fair salary, right?",
  "That's the uptime percentage of my microservices.",
  "Equivalent to my caffeine intake per project.",
  "That's my estimated salary (in bytes).",
  "That's how many commits I've pushed this month.",
  "That's the number of bugs I've prevented this year."
]

const generateEquation = () => {
  const a = Math.floor(Math.random() * 191) + 10 // 10-200
  const b = Math.floor(Math.random() * 451) + 50 // 50-500
  const op = ops[Math.floor(Math.random() * ops.length)]

  let result
  switch(op) {
    case '+':
      result = (a * b * 20).toLocaleString()
      break
    case '-':
      result = Math.abs(a * 100 - b * 50).toLocaleString()
      break
    case '×':
      result = (a * b * 15).toLocaleString()
      break
    case '÷':
      result = Math.floor((a * b * 100) / 7).toLocaleString()
      break
    default:
      result = (a * b).toLocaleString()
  }

  return { a, b, op, result }
}

export default function WhiteboardEquation() {
  const [equation, setEquation] = useState(null)
  const [caption, setCaption] = useState('')

  useEffect(() => {
    const eq = generateEquation()
    setEquation(eq)
    setCaption(captions[Math.floor(Math.random() * captions.length)])
  }, [])

  if (!equation) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="bg-white/90 backdrop-blur-sm p-8 rounded-xl shadow-2xl border-4 border-gray-300 max-w-2xl mx-auto"
    >
      {/* Equation */}
      <div className="text-center mb-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.7, type: 'spring', stiffness: 200 }}
          className="text-6xl md:text-7xl font-bold text-gray-800 font-gloria"
        >
          <span className="inline-block">{equation.a}</span>
          <span className="inline-block mx-3 text-bbtRed">{equation.op}</span>
          <span className="inline-block">{equation.b}</span>
          <span className="inline-block mx-3">=</span>
          <span className="inline-block text-bbtYellow">{equation.result}</span>
        </motion.div>
      </div>

      {/* Handwritten arrow */}
      <motion.div
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="flex justify-center my-4"
      >
        <svg width="100" height="60" viewBox="0 0 100 60" fill="none">
          <motion.path
            d="M 10 10 Q 50 30, 90 50 L 85 45 M 90 50 L 85 55"
            stroke="#D62828"
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          />
        </svg>
      </motion.div>

      {/* Caption */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="text-xl md:text-2xl text-gray-700 text-center italic font-gloria"
      >
        &ldquo;{caption}&rdquo;
      </motion.p>

      {/* Signature */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="text-right text-gray-500 mt-4 text-sm font-gloria"
      >
        — Dr. Sheldon Cooper
      </motion.p>
    </motion.div>
  )
}
