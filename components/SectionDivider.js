import { motion } from 'framer-motion'

export default function SectionDivider() {
  return (
    <div className="relative w-full h-16 md:h-20 flex items-center justify-center overflow-hidden">
      {/* Neon divider line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="absolute w-full h-[2px] bg-gradient-to-r from-transparent via-bbtYellow to-transparent"
        style={{
          maskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)'
        }}
      />

      {/* Orbiting planet with steady glow */}
      <motion.div
        initial={{ x: '-100%', opacity: 0 }}
        whileInView={{ x: '100vw', opacity: [0, 1, 1, 0] }}
        transition={{
          duration: 3,
          ease: 'linear',
          opacity: { times: [0, 0.1, 0.9, 1] }
        }}
        className="absolute"
        style={{
          willChange: 'transform',
          backfaceVisibility: 'hidden'
        }}
      >
        {/* Main planet dot */}
        <div className="relative w-3 h-3">
          <div className="absolute inset-0 rounded-full bg-bbtYellow" />

          {/* Steady breathing glow - no flicker */}
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(255,183,3,0.9) 0%, rgba(255,183,3,0) 70%)',
              willChange: 'opacity, transform',
              backfaceVisibility: 'hidden'
            }}
            animate={{
              scale: [0.98, 1.05, 0.98],
              opacity: [0.8, 1, 0.8]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
              repeatType: 'reverse'
            }}
          />
        </div>
      </motion.div>

      {/* Scattered stars */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: [0, 1, 0] }}
          transition={{
            duration: 2,
            delay: i * 0.3,
            repeat: Infinity,
            repeatDelay: 1
          }}
          className="absolute w-1 h-1 rounded-full bg-white/40"
          style={{
            left: `${20 + i * 15}%`,
            top: `${Math.random() * 100}%`
          }}
        />
      ))}
    </div>
  )
}
