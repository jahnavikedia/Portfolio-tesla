import { motion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function OrbitalProgress() {
  const { scrollYProgress } = useScroll()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Color transitions: gray → yellow → orange
  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    ['rgba(156, 163, 175, 0.3)', 'rgba(255, 183, 3, 0.5)', 'rgba(251, 146, 60, 0.6)']
  )

  // Move useTransform hook before conditional return
  const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  const sections = [
    { id: 'hero', label: 'Intro', position: 0 },
    { id: 'about', label: 'About', position: 0.14 },
    { id: 'career', label: 'Career', position: 0.28 },
    { id: 'experiments', label: 'Lab', position: 0.42 },
    { id: 'observatory', label: 'Observatory', position: 0.56 },
    { id: 'tech', label: 'Tech', position: 0.70 },
    { id: 'publications', label: 'Research', position: 0.84 },
    { id: 'collaborate', label: 'Collaborate', position: 1 }
  ]

  if (!mounted) return null

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-[#0b132b]/80 backdrop-blur-md border-b border-bbtYellow/20">
      <div className="container mx-auto px-6 py-3">
        {/* Saturn ring progress bar */}
        <div className="relative h-2 bg-gray-800/50 rounded-full overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 h-full rounded-full"
            style={{
              width: progressWidth,
              backgroundColor
            }}
          />

          {/* Section markers */}
          {sections.map((section, i) => (
            <motion.div
              key={section.id}
              className="absolute top-1/2 -translate-y-1/2 group cursor-pointer"
              style={{ left: `${section.position * 100}%` }}
              whileHover={{ scale: 1.3 }}
              onClick={() => {
                const element = document.getElementById(section.id)
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' })
                }
              }}
            >
              {/* Planet marker */}
              <motion.div
                className="w-3 h-3 rounded-full border-2 border-bbtYellow bg-[#0b132b] shadow-[0_0_8px_rgba(255,183,3,0.6)]"
                animate={{
                  boxShadow: [
                    '0 0 8px rgba(255,183,3,0.6)',
                    '0 0 15px rgba(255,183,3,0.9)',
                    '0 0 8px rgba(255,183,3,0.6)'
                  ]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.2
                }}
              />

              {/* Label tooltip */}
              <div className="absolute top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                <div className="bg-gray-900 text-bbtYellow text-xs px-2 py-1 rounded border border-bbtYellow/30 font-orbitron">
                  {section.label}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Current section label */}
        <motion.div
          className="text-center text-xs text-gray-400 mt-2 font-orbitron"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Episode Timeline
        </motion.div>
      </div>
    </div>
  )
}
