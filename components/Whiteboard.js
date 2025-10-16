import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'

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
  const op = ops[Math.floor(Math.random() * ops.length)]
  let a, b, result

  switch(op) {
    case '+':
      // Simple addition with larger numbers: e.g., 850,000 + 350,000 = 1,200,000
      const bases = [250, 300, 350, 400, 450, 500, 550, 600, 650, 700, 750, 800, 850, 900, 950]
      a = bases[Math.floor(Math.random() * bases.length)] * 1000
      b = bases[Math.floor(Math.random() * bases.length)] * 1000
      result = a + b
      break
    case '-':
      // Simple subtraction: e.g., 1,500,000 - 500,000 = 1,000,000
      const bigBases = [1000, 1100, 1200, 1300, 1400, 1500, 1600, 1700, 1800]
      const smallBases = [200, 250, 300, 350, 400, 450, 500, 600, 700, 800]
      a = bigBases[Math.floor(Math.random() * bigBases.length)] * 1000
      b = smallBases[Math.floor(Math.random() * smallBases.length)] * 1000
      result = a - b
      break
    case '×':
      // Easy multiplication: e.g., 2,500 × 400 = 1,000,000
      const multA = [1000, 1250, 1500, 2000, 2500, 3000, 4000, 5000]
      const multB = [100, 200, 300, 400, 500, 600]
      a = multA[Math.floor(Math.random() * multA.length)]
      b = multB[Math.floor(Math.random() * multB.length)]
      result = a * b
      break
    case '÷':
      // Easy division: e.g., 1,000,000 ÷ 10 = 100,000
      const divisors = [10, 20, 25, 50, 100]
      b = divisors[Math.floor(Math.random() * divisors.length)]
      const resultBases = [50, 100, 150, 200, 250, 300, 400, 500, 600, 750, 800, 1000]
      result = resultBases[Math.floor(Math.random() * resultBases.length)] * 1000
      a = result * b
      break
    default:
      a = 1000000
      b = 500000
      result = 1500000
  }

  return { a, b, op, result }
}

export default function Whiteboard() {
  const [isOpen, setIsOpen] = useState(false)
  const [isDrawing, setIsDrawing] = useState(false)
  const [color, setColor] = useState('#000000')
  const [equation, setEquation] = useState(null)
  const [userAnswer, setUserAnswer] = useState('')
  const [showSuccess, setShowSuccess] = useState(false)
  const [attempts, setAttempts] = useState(0)
  const [successCaption, setSuccessCaption] = useState('')
  const [arrowProgress, setArrowProgress] = useState(0)
  const canvasRef = useRef(null)
  const ctxRef = useRef(null)
  const animationRef = useRef(null)

  useEffect(() => {
    if (isOpen && !equation) {
      // Generate new equation when opening
      const eq = generateEquation()
      setEquation(eq)
      setUserAnswer('')
      setShowSuccess(false)
      setAttempts(0)
    }
  }, [isOpen, equation])

  useEffect(() => {
    if (!canvasRef.current || !isOpen) return

    const canvas = canvasRef.current
    canvas.width = 600
    canvas.height = 400

    const ctx = canvas.getContext('2d')
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.lineWidth = 3
    ctxRef.current = ctx

    // Draw initial whiteboard background
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Draw equation on canvas or success message
    if (equation && !showSuccess) {
      drawEquation(ctx, equation)
    } else if (equation && showSuccess && successCaption) {
      // Draw success message when user solves correctly
      drawSuccessMessage(ctx, equation, successCaption, arrowProgress)
    }
  }, [isOpen, equation, showSuccess, successCaption, arrowProgress])

  // Animate arrow when success message appears
  useEffect(() => {
    if (showSuccess && arrowProgress < 1) {
      const startTime = Date.now()
      const duration = 1200 // 1.2 seconds for smooth animation

      const animate = () => {
        const elapsed = Date.now() - startTime
        const progress = Math.min(elapsed / duration, 1)

        setArrowProgress(progress)

        if (progress < 1) {
          animationRef.current = requestAnimationFrame(animate)
        }
      }

      animationRef.current = requestAnimationFrame(animate)

      return () => {
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current)
        }
      }
    }
  }, [showSuccess])

  const drawEquation = (ctx, eq) => {
    ctx.font = 'bold 42px Gloria Hallelujah, cursive'
    ctx.fillStyle = '#1f2937'
    ctx.textAlign = 'center'
    ctx.fillText(`${eq.a.toLocaleString()} ${eq.op} ${eq.b.toLocaleString()} = ?`, 300, 80)

    // Instruction text
    ctx.font = '22px Gloria Hallelujah, cursive'
    ctx.fillStyle = '#6b7280'
    ctx.fillText('🧮 Solve this to unlock the whiteboard!', 300, 140)
  }

  const drawSuccessMessage = (ctx, eq, caption, progress = 1) => {
    // Draw completed equation centered with elegant styling
    ctx.font = 'bold 40px Gloria Hallelujah, cursive'
    ctx.textAlign = 'center'

    const equationPart = `${eq.a.toLocaleString()} ${eq.op} ${eq.b.toLocaleString()} = `
    const answerPart = `${eq.result.toLocaleString()}`

    // Draw equation part in dark gray with subtle shadow
    ctx.shadowColor = 'rgba(0,0,0,0.1)'
    ctx.shadowBlur = 2
    ctx.fillStyle = '#1f2937'
    ctx.fillText(equationPart, 300, 55)

    // Overlay answer in golden yellow with glow
    ctx.shadowColor = 'rgba(255,183,3,0.3)'
    ctx.shadowBlur = 8
    ctx.fillStyle = '#FFB703'
    const answerX = 300 + ctx.measureText(equationPart).width/2
    ctx.fillText(answerPart, answerX, 55)

    // Reset shadow
    ctx.shadowColor = 'transparent'
    ctx.shadowBlur = 0

    // Calculate answer dimensions for arrow placement
    const answerCenterX = answerX

    // Draw smooth curved arrow with gradient (animated)
    const arrowStartX = answerCenterX
    const arrowStartY = 72
    const arrowEndX = 300
    const arrowEndY = 195

    // Create gradient for arrow
    const gradient = ctx.createLinearGradient(arrowStartX, arrowStartY, arrowEndX, arrowEndY)
    gradient.addColorStop(0, '#D62828')
    gradient.addColorStop(1, '#8B1A1A')

    // Calculate control point for smooth curve
    const controlX = (arrowStartX + arrowEndX) / 2 + 20
    const controlY = (arrowStartY + arrowEndY) / 2

    // Helper function to get point on quadratic bezier curve
    const getQuadraticPoint = (t, p0, p1, p2) => {
      const oneMinusT = 1 - t
      return oneMinusT * oneMinusT * p0 + 2 * oneMinusT * t * p1 + t * t * p2
    }

    if (progress > 0) {
      // Draw smooth curved arrow (quadratic curve) progressively
      ctx.strokeStyle = gradient
      ctx.lineWidth = 3
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'

      // Draw the curve progressively based on animation progress
      ctx.beginPath()
      ctx.moveTo(arrowStartX, arrowStartY)

      // Sample points along the curve up to current progress
      const steps = 50
      for (let i = 1; i <= steps * progress; i++) {
        const t = i / steps
        const x = getQuadraticPoint(t, arrowStartX, controlX, arrowEndX)
        const y = getQuadraticPoint(t, arrowStartY, controlY, arrowEndY)
        ctx.lineTo(x, y)
      }
      ctx.stroke()

      // Draw arrow head only when animation is nearly complete
      if (progress > 0.85) {
        const headOpacity = (progress - 0.85) / 0.15 // Fade in arrow head

        // Calculate angle at end point for arrow head
        const dx = arrowEndX - controlX
        const dy = arrowEndY - controlY
        const angle = Math.atan2(dy, dx)

        // Draw elegant arrow head with fade-in
        const arrowHeadLength = 16
        ctx.globalAlpha = headOpacity
        ctx.fillStyle = '#8B1A1A'
        ctx.beginPath()
        ctx.moveTo(arrowEndX, arrowEndY)
        ctx.lineTo(
          arrowEndX - arrowHeadLength * Math.cos(angle - Math.PI / 7),
          arrowEndY - arrowHeadLength * Math.sin(angle - Math.PI / 7)
        )
        ctx.lineTo(
          arrowEndX - arrowHeadLength * Math.cos(angle + Math.PI / 7),
          arrowEndY - arrowHeadLength * Math.sin(angle + Math.PI / 7)
        )
        ctx.closePath()
        ctx.fill()
        ctx.globalAlpha = 1
      }
    }

    // Add subtle dotted guideline
    ctx.strokeStyle = 'rgba(209, 40, 40, 0.2)'
    ctx.lineWidth = 1
    ctx.setLineDash([3, 3])
    ctx.beginPath()
    ctx.moveTo(50, 210)
    ctx.lineTo(550, 210)
    ctx.stroke()
    ctx.setLineDash([])

    // Quote text with word wrap - centered, moved down with better spacing
    ctx.font = 'italic 20px Gloria Hallelujah, cursive'
    ctx.fillStyle = '#1f2937'
    ctx.textAlign = 'center'

    const maxWidth = 550
    const words = caption.split(' ')
    let line = ''
    let y = 215

    for (let word of words) {
      const testLine = line + word + ' '
      const metrics = ctx.measureText(testLine)
      if (metrics.width > maxWidth && line !== '') {
        ctx.fillText(line, 300, y)
        line = word + ' '
        y += 28
      } else {
        line = testLine
      }
    }
    ctx.fillText(line, 300, y)

    // Sheldon's commentary in smaller font
    ctx.font = 'italic 13px Gloria Hallelujah, cursive'
    ctx.fillStyle = '#9ca3af'
    ctx.textAlign = 'center'
    ctx.fillText('(Elementary mathematics, really.)', 300, 110)

    // Attribution with style
    ctx.font = '16px Gloria Hallelujah, cursive'
    ctx.fillStyle = '#6b7280'
    ctx.textAlign = 'center'
    ctx.fillText('— Dr. Sheldon Cooper', 300, y + 30)

    // Success message with icon
    ctx.font = 'bold 19px Gloria Hallelujah, cursive'
    ctx.fillStyle = '#16a34a'
    ctx.textAlign = 'center'
    ctx.fillText('✅ Brilliant! Draw below:', 300, y + 65)
  }

  const startDrawing = (e) => {
    if (!showSuccess) return // Can't draw until solved
    setIsDrawing(true)
    const rect = canvasRef.current.getBoundingClientRect()
    const scaleX = canvasRef.current.width / rect.width
    const scaleY = canvasRef.current.height / rect.height
    const x = (e.clientX - rect.left) * scaleX
    const y = (e.clientY - rect.top) * scaleY
    ctxRef.current.beginPath()
    ctxRef.current.moveTo(x, y)
  }

  const draw = (e) => {
    if (!isDrawing || !showSuccess) return

    const rect = canvasRef.current.getBoundingClientRect()
    const scaleX = canvasRef.current.width / rect.width
    const scaleY = canvasRef.current.height / rect.height
    const x = (e.clientX - rect.left) * scaleX
    const y = (e.clientY - rect.top) * scaleY
    ctxRef.current.strokeStyle = color
    ctxRef.current.lineTo(x, y)
    ctxRef.current.stroke()
  }

  const stopDrawing = () => {
    setIsDrawing(false)
  }

  const clearCanvas = () => {
    const ctx = ctxRef.current
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, canvasRef.current.width, canvasRef.current.height)

    if (!showSuccess && equation) {
      drawEquation(ctx, equation)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const answer = parseInt(userAnswer.replace(/,/g, ''), 10)

    if (answer === equation.result) {
      // Correct answer!
      const caption = captions[Math.floor(Math.random() * captions.length)]
      setSuccessCaption(caption)
      setShowSuccess(true)
      setArrowProgress(0) // Reset arrow animation

      // Confetti celebration
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      })
    } else {
      setAttempts(prev => prev + 1)
      // Shake animation handled by Framer Motion
    }
  }

  const handleClose = () => {
    setIsOpen(false)
    setEquation(null)
    setUserAnswer('')
    setShowSuccess(false)
    setSuccessCaption('')
    setAttempts(0)
    setArrowProgress(0)
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current)
    }
  }

  const selectedCaption = captions[Math.floor(Math.random() * captions.length)]

  return (
    <>
      {/* Floating button to open whiteboard */}
      <motion.button
        className="fixed bottom-6 left-6 z-40 btn bg-bbtYellow/20 border-bbtYellow hover:bg-bbtYellow/30"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
      >
        <span className="text-2xl">✏️</span>
        <span className="hidden sm:inline">Whiteboard</span>
      </motion.button>

      {/* Whiteboard Modal */}
      <AnimatePresence>
        {isOpen && equation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            onClick={handleClose}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-gray-800 font-orbitron">
                  🧠 Sheldon&apos;s IQ Test
                </h3>
                <button
                  onClick={handleClose}
                  className="text-gray-600 hover:text-gray-900 text-2xl"
                >
                  ✕
                </button>
              </div>

              {!showSuccess && (
                <div className="mb-4 bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
                  <p className="text-base text-gray-800 font-semibold">
                    💡 <span className="italic">Bazinga!</span> Solve this simple equation to prove you&apos;re worthy of using my whiteboard.
                  </p>
                </div>
              )}

              {/* Canvas */}
              <canvas
                ref={canvasRef}
                className={`border-4 border-gray-300 rounded-lg w-full ${
                  showSuccess ? 'cursor-crosshair' : 'cursor-not-allowed'
                }`}
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
              />

              {/* Answer Form or Success Message */}
              {!showSuccess ? (
                <motion.form
                  onSubmit={handleSubmit}
                  className="mt-4"
                  animate={attempts > 0 ? { x: [-10, 10, -10, 10, 0] } : {}}
                  transition={{ duration: 0.4 }}
                >
                  <div className="flex gap-3">
                    <input
                      type="text"
                      value={userAnswer}
                      onChange={(e) => setUserAnswer(e.target.value)}
                      placeholder="Enter your answer..."
                      className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-bbtYellow focus:outline-none text-lg font-semibold text-gray-900 placeholder:text-gray-400"
                      autoFocus
                    />
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-6 py-3 bg-bbtYellow text-gray-900 font-bold rounded-lg hover:bg-bbtYellow/90 transition-colors"
                    >
                      Submit
                    </motion.button>
                  </div>

                  {attempts > 0 && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-2 text-sm text-bbtRed font-semibold"
                    >
                      ❌ <span className="italic">Oh dear...</span> Your IQ appears lower than expected. Try again!
                    </motion.p>
                  )}

                  <p className="mt-2 text-xs text-gray-600 italic">
                    💭 Hint: No commas needed. Just enter the number (e.g., 100000)
                  </p>
                </motion.form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-4"
                >
                  {/* Drawing Controls */}
                  <div className="flex gap-3 items-center">
                    <span className="text-sm font-semibold text-gray-700">Colors:</span>
                    <button
                      className={`w-8 h-8 rounded-full border-2 ${color === '#000000' ? 'ring-2 ring-offset-2 ring-gray-400' : ''}`}
                      style={{ backgroundColor: '#000000' }}
                      onClick={() => setColor('#000000')}
                    />
                    <button
                      className={`w-8 h-8 rounded-full border-2 ${color === '#D62828' ? 'ring-2 ring-offset-2 ring-red-400' : ''}`}
                      style={{ backgroundColor: '#D62828' }}
                      onClick={() => setColor('#D62828')}
                    />
                    <button
                      className={`w-8 h-8 rounded-full border-2 ${color === '#023047' ? 'ring-2 ring-offset-2 ring-blue-400' : ''}`}
                      style={{ backgroundColor: '#023047' }}
                      onClick={() => setColor('#023047')}
                    />
                    <button
                      className={`w-8 h-8 rounded-full border-2 ${color === '#FFB703' ? 'ring-2 ring-offset-2 ring-yellow-400' : ''}`}
                      style={{ backgroundColor: '#FFB703' }}
                      onClick={() => setColor('#FFB703')}
                    />
                    <button
                      className="ml-auto px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg text-gray-800 text-sm font-semibold transition-colors"
                      onClick={clearCanvas}
                    >
                      Clear
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Footer Quote */}
              <p className="mt-4 text-sm text-gray-600 italic text-center">
                &ldquo;I&apos;m not insane, my mother had me tested.&rdquo; — Sheldon Cooper
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
