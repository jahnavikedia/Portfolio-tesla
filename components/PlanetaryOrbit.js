import { motion } from 'framer-motion'

export default function PlanetaryOrbit() {
  return (
    <div className="fixed top-10 right-10 pointer-events-none z-10 opacity-60 overflow-visible">
      {/* Outer orbit ring - slow rotation */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="relative w-[140px] h-[140px]"
      >
        <svg viewBox="0 0 140 140" xmlns="http://www.w3.org/2000/svg" className="overflow-visible">
          {/* Orbital ring */}
          <ellipse
            cx="70"
            cy="70"
            rx="55"
            ry="55"
            fill="none"
            stroke="#FFB703"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            opacity="0.6"
          />
          {/* Orbiting planet */}
          <circle cx="125" cy="70" r="4" fill="#FFB703">
            <animate
              attributeName="opacity"
              values="1;0.5;1"
              dur="2s"
              repeatCount="indefinite"
            />
          </circle>
        </svg>
      </motion.div>

      {/* Inner orbit ring - faster rotation */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute top-[35px] left-[35px] w-[70px] h-[70px]"
      >
        <svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg" className="overflow-visible">
          <ellipse
            cx="35"
            cy="35"
            rx="30"
            ry="30"
            fill="none"
            stroke="#8ECAE6"
            strokeWidth="1"
            strokeDasharray="3 3"
            opacity="0.5"
          />
          <circle cx="65" cy="35" r="3" fill="#8ECAE6">
            <animate
              attributeName="opacity"
              values="1;0.4;1"
              dur="1.5s"
              repeatCount="indefinite"
            />
          </circle>
        </svg>
      </motion.div>

      {/* Center atom nucleus */}
      <div className="absolute top-[62px] left-[62px] w-4 h-4">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.8, 1, 0.8]
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="w-full h-full rounded-full bg-gradient-to-br from-bbtYellow to-orange-400"
        />
      </div>
    </div>
  )
}
