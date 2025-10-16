import { motion, useScroll, useTransform } from 'framer-motion'

export default function EquationBackground() {
  const { scrollY } = useScroll()

  // Create parallax effect - background moves slower than scroll
  const y = useTransform(scrollY, [0, 1000], [0, -150])
  const y2 = useTransform(scrollY, [0, 1000], [0, -100])

  return (
    <div className="fixed inset-0 pointer-events-none opacity-5 overflow-hidden">
      <motion.svg
        style={{ y }}
        className="absolute w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="equations" x="0" y="0" width="400" height="400" patternUnits="userSpaceOnUse">
            {/* E=mc² */}
            <text x="20" y="30" fill="currentColor" fontSize="18" fontFamily="serif" fontStyle="italic">
              E = mc²
            </text>

            {/* Schrödinger equation */}
            <text x="150" y="80" fill="currentColor" fontSize="16" fontFamily="serif" fontStyle="italic">
              iℏ ∂ψ/∂t = Ĥψ
            </text>

            {/* Maxwell's equations */}
            <text x="50" y="130" fill="currentColor" fontSize="14" fontFamily="serif" fontStyle="italic">
              ∇ × E = -∂B/∂t
            </text>

            {/* Planck constant */}
            <text x="200" y="180" fill="currentColor" fontSize="16" fontFamily="serif" fontStyle="italic">
              E = hf
            </text>

            {/* DNA helix representation */}
            <path d="M 30 200 Q 50 220 70 200 T 110 200 T 150 200"
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="none"
                  opacity="0.6"/>
            <path d="M 30 210 Q 50 190 70 210 T 110 210 T 150 210"
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="none"
                  opacity="0.6"/>

            {/* Atom symbol */}
            <circle cx="280" cy="60" r="5" fill="currentColor"/>
            <ellipse cx="280" cy="60" rx="25" ry="10"
                     stroke="currentColor"
                     strokeWidth="1.5"
                     fill="none"/>
            <ellipse cx="280" cy="60" rx="10" ry="25"
                     stroke="currentColor"
                     strokeWidth="1.5"
                     fill="none"/>

            {/* Quantum mechanics */}
            <text x="180" y="250" fill="currentColor" fontSize="15" fontFamily="serif" fontStyle="italic">
              ∫ψ*ψ dx = 1
            </text>

            {/* String theory */}
            <text x="40" y="300" fill="currentColor" fontSize="14" fontFamily="serif" fontStyle="italic">
              S = 1/2πα&apos; ∫ dτdσ √-h h^αβ ∂_αX^μ ∂_βX_μ
            </text>

            {/* More atoms */}
            <circle cx="320" cy="280" r="4" fill="currentColor"/>
            <circle cx="335" cy="270" r="3" fill="currentColor" opacity="0.7"/>
            <circle cx="310" cy="265" r="3" fill="currentColor" opacity="0.7"/>

            {/* Rocket icon */}
            <path d="M 250 320 L 260 300 L 270 320 L 260 315 Z"
                  fill="currentColor"
                  opacity="0.7"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#equations)" />
      </motion.svg>
    </div>
  )
}
