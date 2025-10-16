import { useEffect } from 'react'
import { useRouter } from 'next/router'

export default function Welcome() {
  const router = useRouter()

  useEffect(() => {
    router.replace('/home')
  }, [router])

  return null
}

/*
// Original welcome page code - kept for reference
import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/router'
import Head from 'next/head'
import { Howl } from 'howler'
import confetti from 'canvas-confetti'

// Random quotes rotation
const SHELDON_QUOTES = [
  "I'm not crazy, my code passes all tests.",
  "You're standing in my breakpoint.",
  "This commit violates the roommate agreement.",
  "Fun fact: my uptime is 99.999%.",
  "In a world of spaghetti code, be modular.",
]

export default function WelcomeOld() {
  const [clicks, setClicks] = useState(0)
  const [isDoorOpening, setIsDoorOpening] = useState(false)
  const [showCinematicIntro, setShowCinematicIntro] = useState(false)
  const [showElevator, setShowElevator] = useState(false)
  const [elevatorFloor, setElevatorFloor] = useState(0)
  const [showSkipButton, setShowSkipButton] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [showWhiteboard, setShowWhiteboard] = useState(false)
  const [randomQuote, setRandomQuote] = useState('')
  const [showQuote, setShowQuote] = useState(true)
  const [currentDialogue, setCurrentDialogue] = useState('')

  const router = useRouter()
  const soundsRef = useRef({})

  // Set random quote on client-side only to avoid hydration mismatch
  useEffect(() => {
    setRandomQuote(SHELDON_QUOTES[Math.floor(Math.random() * SHELDON_QUOTES.length)])
  }, [])

  // Initialize sounds (you'll need to add actual audio files)
  useEffect(() => {
    soundsRef.current = {
      knock: new Howl({ src: ['/sounds/knock.mp3'], volume: 0.5 }),
      doorOpen: new Howl({ src: ['/sounds/door-open.mp3'], volume: 0.5 }),
      elevatorDing: new Howl({ src: ['/sounds/elevator-ding.mp3'], volume: 0.5 }),
      ambient: new Howl({ src: ['/sounds/ambient.mp3'], volume: 0.2, loop: true }),
      bazinga: new Howl({ src: ['/sounds/bazinga.mp3'], volume: 0.7 }),
    }

    // Start ambient sound
    if (!isMuted) {
      soundsRef.current.ambient?.play()
    }

    return () => {
      Object.values(soundsRef.current).forEach(sound => sound?.unload())
    }
  }, [])

  // Mute toggle
  useEffect(() => {
    Object.values(soundsRef.current).forEach(sound => {
      if (sound) {
        sound.mute(isMuted)
      }
    })
  }, [isMuted])

  // Mouse parallax effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Hide quote after 2.5s
  useEffect(() => {
    const timer = setTimeout(() => setShowQuote(false), 2500)
    return () => clearTimeout(timer)
  }, [])

  // Bazinga shortcut (Ctrl/Cmd + B)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
        e.preventDefault()
        triggerBazinga()
      }
      // Easter egg: Shift + R
      if (e.shiftKey && e.key === 'R') {
        alert("🔭 Raj observes: I watch your GitHub commits from the observatory.")
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const triggerBazinga = () => {
    soundsRef.current.bazinga?.play()
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    })
    setTimeout(() => router.push('/home'), 1000)
  }

  const playSound = (soundName) => {
    if (!isMuted && soundsRef.current[soundName]) {
      soundsRef.current[soundName].play()
    }
  }

  const handleDoorClick = () => {
    if (clicks < 3 && !isDoorOpening) {
      const newClicks = clicks + 1
      setClicks(newClicks)
      playSound('knock')

      // Show skip button after first click
      if (newClicks === 1) {
        setShowSkipButton(true)
      }

      // Show whiteboard after 2nd knock
      if (newClicks === 2) {
        setShowWhiteboard(true)
        setTimeout(() => setShowWhiteboard(false), 2000)
      }

      // Show dialogue based on knock
      if (newClicks === 1 || newClicks === 2) {
        setCurrentDialogue("Knock, knock, knock... Penny!")
      } else if (newClicks === 3) {
        setCurrentDialogue("She's not answering... let's check out my lab instead.")
      }
    }
  }

  // After third knock, start the sequence
  useEffect(() => {
    if (clicks === 3) {
      // Wait 2.5s to show the final dialogue message
      setTimeout(() => {
        setIsDoorOpening(true)
        playSound('doorOpen')

        // Show cinematic intro after door opens (3s total)
        setTimeout(() => {
          setShowCinematicIntro(true)
        }, 1500)

        // Show elevator after cinematic (7s total)
        setTimeout(() => {
          setShowCinematicIntro(false)
          setShowElevator(true)
          startElevatorSequence()
        }, 6000)
      }, 2500)
    }
  }, [clicks])

  const startElevatorSequence = () => {
    // Light up floors sequentially (slower)
    const floors = [1, 2, 3, 4]
    floors.forEach((floor, index) => {
      setTimeout(() => {
        setElevatorFloor(floor)
        if (floor === 4) {
          playSound('elevatorDing')
          // Wait longer before navigating
          setTimeout(() => {
            router.push('/home')
          }, 1500)
        }
      }, index * 800) // Increased from 500ms to 800ms per floor
    })
  }

  const skipIntro = () => {
    router.push('/home')
  }

  return (
    <>
      <Head>
        <title>Welcome to Apartment 4A</title>
      </Head>

      <div className="min-h-screen flex items-center justify-center overflow-hidden relative">
        {/* Background Image - Simple with border frame */}
        <div className="absolute inset-0 flex items-center justify-center bg-black">
          {/* Border/Frame effect */}
          <div className="absolute inset-0 border-[40px] border-black/80 pointer-events-none z-10" />

          {/* Background Image with parallax */}
          <motion.div
            className="absolute inset-[40px] bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: "url('/images/hallway-background.jpg')",
              transform: `translate(${mousePosition.x * 0.05}px, ${mousePosition.y * 0.05}px)`,
            }}
          />

          {/* TV grain overlay (optional) */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
               style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }} />
        </div>

        {/* Random Quote at Load */}
        <AnimatePresence>
          {showQuote && randomQuote && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute bottom-32 left-1/2 -translate-x-1/2 text-center z-20"
            >
              <p className="text-white/70 text-sm italic">"{randomQuote}"</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Whiteboard Easter Egg */}
        <AnimatePresence>
          {showWhiteboard && (
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="absolute left-[10%] top-1/3 z-20 bg-white/90 p-6 rounded-lg shadow-2xl border-4 border-gray-800"
              style={{ fontFamily: 'Gloria Hallelujah, cursive' }}
            >
              <motion.p
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                className="text-gray-900 text-lg"
              >
                42 × 314 = 13,188
                <br />
                <span className="text-sm">→ Lines of code per minute</span>
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Door Scene */}
        {!showCinematicIntro && !showElevator && (
          <div className="relative z-10 flex flex-col items-center gap-8">
            <AnimatePresence mode="wait">
              {!isDoorOpening ? (
                <motion.div
                  key="door-scene"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.2, transition: { duration: 0.8 } }}
                  className="relative"
                  style={{
                    transform: `perspective(1000px) rotateX(${mousePosition.y * 0.02}deg) rotateY(${mousePosition.x * 0.02}deg)`,
                  }}
                >
                  {/* Clickable Door Area */}
                  <motion.div
                    className="relative cursor-pointer"
                    onClick={handleDoorClick}
                    animate={
                      clicks > 0 && clicks < 3
                        ? {
                            scale: [1, 1.02, 1],
                          }
                        : {}
                    }
                    transition={{ duration: 0.3 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    {/* Radial glow animation during knocks */}
                    {clicks > 0 && (
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0.8 }}
                        animate={{ scale: 2, opacity: 0 }}
                        transition={{ duration: 0.8 }}
                        className="absolute inset-0 bg-bbtYellow/30 rounded-full blur-3xl pointer-events-none"
                      />
                    )}

                    {/* Transparent clickable overlay */}
                    <div className="w-80 h-[500px] relative">
                      {/* Invisible - no visual feedback */}
                    </div>
                  </motion.div>
                </motion.div>
              ) : (
                <motion.div
                  key="door-open"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-[12rem]"
                >
                  ✨
                </motion.div>
              )}
            </AnimatePresence>

            {/* Dialogue & Counter */}
            <div className="text-center space-y-4">
              <motion.div
                key={currentDialogue}
                initial={{ scale: 1.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-2xl text-bbtYellow font-orbitron"
              >
                {clicks === 0 && "Click the door..."}
                {currentDialogue}
              </motion.div>

              <div className="flex items-center justify-center gap-4">
                {[1, 2, 3].map((num) => (
                  <motion.div
                    key={num}
                    initial={{ scale: 0 }}
                    animate={{
                      scale: clicks >= num ? 1 : 0.5,
                      backgroundColor: clicks >= num ? '#FFB703' : '#374151'
                    }}
                    className="w-4 h-4 rounded-full"
                    transition={{ delay: num * 0.1 }}
                  />
                ))}
              </div>

              {clicks < 3 && (
                <p className="text-gray-400 text-sm">
                  ({3 - clicks} knock{3 - clicks !== 1 ? 's' : ''} remaining)
                </p>
              )}
            </div>
          </div>
        )}

        {/* Cinematic Intro Sequence */}
        <AnimatePresence>
          {showCinematicIntro && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center z-30 bg-black/90"
            >
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="text-center space-y-8"
              >
                <motion.h1
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1 }}
                  className="text-6xl font-orbitron font-bold text-bbtYellow"
                >
                  In the beginning, there was code…
                </motion.h1>
                <motion.h2
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1.5 }}
                  className="text-4xl font-orbitron text-white"
                >
                  Then came a bang — a Big Bang!
                </motion.h2>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.5, 1] }}
                  transition={{ delay: 2, duration: 0.8 }}
                  className="text-8xl"
                >
                  💥
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Elevator Sequence */}
        <AnimatePresence>
          {showElevator && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center z-30 bg-gradient-to-b from-gray-900 to-black"
            >
              <div className="text-center">
                <motion.h2
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="text-3xl font-orbitron text-bbtYellow mb-12"
                >
                  Caltech Elevator
                </motion.h2>

                <div className="space-y-4">
                  {[
                    { floor: 1, label: 'Backend' },
                    { floor: 2, label: 'Cloud' },
                    { floor: 3, label: 'Data' },
                    { floor: 4, label: 'Portfolio Unlocked' },
                  ].map(({ floor, label }) => (
                    <motion.div
                      key={floor}
                      initial={{ x: -50, opacity: 0 }}
                      animate={{
                        x: 0,
                        opacity: 1,
                        backgroundColor: elevatorFloor >= floor ? '#FFB703' : '#374151',
                        scale: elevatorFloor === floor ? 1.1 : 1,
                      }}
                      transition={{ delay: floor * 0.2 }}
                      className="px-8 py-4 rounded-lg text-white font-semibold text-xl"
                    >
                      Floor {floor} — {label}
                      {elevatorFloor === floor && ' ✓'}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Skip Button */}
        <AnimatePresence>
          {showSkipButton && !isDoorOpening && (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              onClick={skipIntro}
              className="absolute bottom-8 right-8 text-white/50 hover:text-white/80 text-sm underline transition-colors z-20"
            >
              Skip to Portfolio →
            </motion.button>
          )}
        </AnimatePresence>

        {/* Mute Toggle */}
        <button
          onClick={() => setIsMuted(!isMuted)}
          className="absolute top-8 right-8 text-2xl z-20 hover:scale-110 transition-transform"
          title={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? '🔇' : '🔈'}
        </button>

        {/* Bazinga Hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          className="absolute bottom-8 left-8 text-white/30 text-xs z-20"
        >
          Press Ctrl+B for Bazinga!
        </motion.div>
      </div>
    </>
  )
}
*/
