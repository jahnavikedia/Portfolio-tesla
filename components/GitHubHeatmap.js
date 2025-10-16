import { useState } from 'react'
import { motion } from 'framer-motion'

/**
 * GitHub Contribution Heatmap Component
 * Displays a 52-week contribution calendar with color-coded activity
 * Raj's Observatory - with Raj standing beside the contribution card
 */
export default function GitHubHeatmap({ calendarData }) {
  const [hoveredDay, setHoveredDay] = useState(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  if (!calendarData || !calendarData.weeks) {
    return (
      <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-xl border border-gray-700">
        <h3 className="text-2xl font-orbitron font-bold text-bbtYellow mb-4">
          🔭 Raj&apos;s Observatory
        </h3>
        <p className="text-gray-400">
          Configure your GitHub token to see contribution data.
        </p>
      </div>
    )
  }

  const { weeks, totalContributions } = calendarData

  // Get contribution level (0-4) based on count
  const getContributionLevel = (count) => {
    if (count === 0) return 0
    if (count <= 2) return 1
    if (count <= 5) return 2
    if (count <= 10) return 3
    return 4
  }

  // Color map for contribution levels
  const levelColors = {
    0: '#1e293b', // slate-800 - no contributions
    1: '#15803d', // green-700
    2: '#16a34a', // green-600
    3: '#22c55e', // green-500
    4: '#4ade80', // green-400
  }

  const handleMouseMove = (e, day) => {
    setHoveredDay(day)
    setMousePos({ x: e.clientX, y: e.clientY })
  }

  return (
    <section className="relative flex flex-col md:flex-row items-end justify-center gap-6 mt-10 overflow-visible">
      {/* Sheldon image - Left side */}
      <div className="hidden md:block relative md:absolute bottom-0 left-0 md:-translate-x-[180px]">
        <motion.img
          src="/images/sheldon-shocked.png"
          alt="Sheldon Cooper looking shocked"
          initial={{ opacity: 0, x: -20 }}
          animate={{
            opacity: [1, 1, 0.3, 1, 1],
            x: 0
          }}
          transition={{
            opacity: {
              duration: 4,
              repeat: Infinity,
              repeatDelay: 3,
              times: [0, 0.48, 0.5, 0.52, 1]
            },
            x: { duration: 0.6 }
          }}
          whileHover={{ scale: 1.02, rotate: -1 }}
          className="w-[220px] md:w-[260px] lg:w-[310px] h-auto select-none pointer-events-none"
          style={{
            objectFit: 'contain',
            filter: 'drop-shadow(0 8px 10px rgba(0,0,0,0.4))'
          }}
        />
      </div>

      {/* GitHub Contributions Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative bg-[#1c2541] rounded-2xl shadow-xl p-6 md:p-10 w-full max-w-[900px] md:max-w-[860px]"
      >
        {/* Header */}
        <h2 className="text-yellow-400 font-orbitron font-extrabold text-2xl md:text-3xl mb-2 flex items-center gap-2">
          <span>🔭</span> Raj&apos;s Observatory
        </h2>

        <p className="text-gray-300 mb-3">
          Observing the universe of code contributions
        </p>

        <p className="text-yellow-300 font-semibold mb-4">
          {totalContributions.toLocaleString()} contributions in the last year
        </p>

        {/* GitHub heatmap visualization */}
        <div className="-mx-1 mb-5 overflow-x-auto">
          <div className="inline-flex gap-1">
            {weeks.map((week, weekIndex) => (
              <div key={weekIndex} className="flex flex-col gap-1">
                {week.contributionDays.map((day, dayIndex) => {
                  const level = getContributionLevel(day.contributionCount)
                  const color = levelColors[level]

                  return (
                    <motion.div
                      key={`${weekIndex}-${dayIndex}`}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: weekIndex * 0.01 }}
                      whileHover={{ scale: 1.3 }}
                      className="w-[11px] h-[11px] rounded-sm cursor-pointer transition-all"
                      style={{ backgroundColor: color }}
                      onMouseEnter={(e) => handleMouseMove(e, day)}
                      onMouseLeave={() => setHoveredDay(null)}
                      title={`${day.date}: ${day.contributionCount} contributions`}
                    />
                  )
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-2 mb-4 text-sm text-gray-400">
          <span>Less</span>
          {[0, 1, 2, 3, 4].map((level) => (
            <div
              key={level}
              className="w-3 h-3 rounded-sm"
              style={{ backgroundColor: levelColors[level] }}
            />
          ))}
          <span>More</span>
        </div>

        <p className="text-gray-400 italic text-sm">
          &ldquo;I observe all your commits from the observatory. Impressive consistency!&rdquo;
          <br />— Raj Koothrappali
        </p>
      </motion.div>

      {/* Raj image - Desktop (anchored to bottom-right of card) - Decreased size */}
      <div className="hidden md:block relative md:absolute bottom-0 right-0 md:translate-x-[110px]">
        <motion.img
          src="/images/raj.png"
          alt="Raj Koothrappali giving thumbs up"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          whileHover={{ y: [0, -5, 0], transition: { duration: 0.5, repeat: 2 } }}
          className="w-[200px] md:w-[240px] lg:w-[270px] h-auto select-none pointer-events-none"
          style={{
            objectFit: 'contain',
            filter: 'drop-shadow(0 8px 10px rgba(0,0,0,0.4))'
          }}
        />
      </div>

      {/* Mobile Raj image (below the card) */}
      <div className="md:hidden flex justify-center mt-4">
        <motion.img
          src="/images/raj.png"
          alt="Raj Koothrappali giving thumbs up"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-[240px] h-auto"
          style={{
            filter: 'drop-shadow(0 6px 8px rgba(0,0,0,0.3))'
          }}
        />
      </div>

      {/* Tooltip */}
      {hoveredDay && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed z-50 bg-gray-900 text-white px-3 py-2 rounded-lg shadow-xl border border-gray-700 pointer-events-none text-sm"
          style={{
            left: mousePos.x + 10,
            top: mousePos.y - 40,
          }}
        >
          <div className="font-semibold">{new Date(hoveredDay.date).toLocaleDateString()}</div>
          <div className="text-gray-400">
            {hoveredDay.contributionCount} {hoveredDay.contributionCount === 1 ? 'contribution' : 'contributions'}
          </div>
        </motion.div>
      )}
    </section>
  )
}
