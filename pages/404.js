import { motion } from 'framer-motion'
import Link from 'next/link'
import Head from 'next/head'
import { useState, useEffect } from 'react'

export default function Custom404() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Pre-generate positions to avoid hydration mismatch
  const symbols = ['∞', 'Ψ', 'π', 'Σ', '∫', '∂']
  const backgroundElements = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: (i * 17 + 13) % 100,
    top: (i * 23 + 7) % 100,
    symbol: symbols[i % symbols.length],
    duration: 5 + (i % 5),
    delay: i * 0.1
  }))

  return (
    <>
      <Head>
        <title>404 — String Theory Dimension</title>
      </Head>

      <div className="min-h-screen flex items-center justify-center px-6 bg-gradient-to-br from-gray-900 via-black to-purple-900">
        {/* Background effect */}
        {mounted && (
          <div className="absolute inset-0 overflow-hidden opacity-20">
            {backgroundElements.map((elem) => (
              <motion.div
                key={elem.id}
                className="absolute text-4xl"
                style={{
                  left: `${elem.left}%`,
                  top: `${elem.top}%`,
                }}
                animate={{
                  y: [0, -50, 0],
                  opacity: [0.1, 0.3, 0.1],
                  rotate: [0, 360]
                }}
                transition={{
                  duration: elem.duration,
                  repeat: Infinity,
                  delay: elem.delay
                }}
              >
                {elem.symbol}
              </motion.div>
            ))}
          </div>
        )}

        <div className="text-center space-y-8 max-w-2xl relative z-10">
          {/* Static content for SSR, animate only on client */}
          <div className="text-9xl md:text-[12rem] font-orbitron font-bold text-bbtYellow drop-shadow-2xl">
            404
          </div>

          <div className="space-y-6">
            <h1 className="text-3xl md:text-4xl font-bold font-orbitron text-white">
              You&apos;ve entered the String Theory dimension
            </h1>

            <p className="text-lg text-gray-300 leading-relaxed">
              This page exists in a parallel universe where the apartment is 4B, not 4A.
            </p>

            <div className="bg-bbtRed/20 border-l-4 border-bbtRed p-4 rounded-r-lg text-left max-w-lg mx-auto">
              <p className="text-sm text-gray-300 italic">
                &ldquo;According to the Many-Worlds Interpretation, there exists a universe where this page actually exists.
                Unfortunately, you&apos;re not in that universe.&rdquo;
              </p>
              <p className="text-xs text-gray-500 mt-2">— Dr. Sheldon Cooper, Theoretical Physicist</p>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/" className="btn text-lg px-8 py-3 bg-bbtYellow text-gray-900 font-bold hover:bg-bbtYellow/90 border-none inline-block">
                🏠 Return to Apartment 4A
              </Link>

              <Link href="/projects" className="btn text-lg px-8 py-3 bg-bbtBlue/20 border-bbtBlue hover:bg-bbtBlue/30 inline-block">
                🧪 View Experiments
              </Link>
            </div>
          </div>

          {/* Floating atoms animation */}
          {mounted && (
            <div className="relative h-32 mt-12">
              {[...Array(7)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-4 h-4 bg-gradient-to-br from-bbtYellow to-bbtRed rounded-full shadow-lg"
                  style={{
                    left: `${10 + i * 12}%`,
                    top: '50%'
                  }}
                  animate={{
                    y: [0, -40, 0],
                    opacity: [0.3, 1, 0.3],
                    scale: [1, 1.2, 1]
                  }}
                  transition={{
                    duration: 2 + i * 0.3,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                />
              ))}
            </div>
          )}

          {/* Equation */}
          <div className="text-sm text-gray-600 font-mono">
            HTTP 404: ∄ x ∈ Routes | x = requested_url
          </div>
        </div>
      </div>
    </>
  )
}
