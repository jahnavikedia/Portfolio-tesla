import Head from 'next/head'
import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import Hero from '@/components/Hero'
import Experiments from '@/components/Experiments'
import SkillsCast from '@/components/SkillsCast'
import Contact from '@/components/Contact'
import NavBar from '@/components/NavBar'
import SheldonQuote from '@/components/SheldonQuote'
import BazingaMode from '@/components/BazingaMode'
import KnockKnock from '@/components/KnockKnock'
import RajQuote from '@/components/RajQuote'
import EquationBackground from '@/components/EquationBackground'
import CursorTrail from '@/components/CursorTrail'
import Whiteboard from '@/components/Whiteboard'
import GitHubHeatmap from '@/components/GitHubHeatmap'
import CareerEpisodes from '@/components/CareerEpisodes'
import About from '@/components/About'
import SectionDivider from '@/components/SectionDivider'
import OrbitalProgress from '@/components/OrbitalProgress'
import PlanetaryOrbit from '@/components/PlanetaryOrbit'
import { fetchContributionCalendar } from '@/lib/github'

// Load AtomOrbit dynamically to avoid SSR issues with Three.js
const AtomOrbit = dynamic(() => import('@/components/AtomOrbit'), {
  ssr: false
})

export default function Home({ contributionData }) {
  // Smooth scroll helper function
  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  // Section animation variants
  const sectionVariants = {
    hidden: { opacity: 0, scale: 0.98, y: 40 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  }

  // Staggered children animation for cards
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  }

  return (
    <>
      <Head>
        <title>Jahnavi Kedia — Big Bang Portfolio</title>
        <meta name="description" content="Big Bang Theory inspired developer portfolio" />
      </Head>
      <EquationBackground />
      <CursorTrail />
      <AtomOrbit />
      <PlanetaryOrbit />
      <BazingaMode />
      <KnockKnock />
      <SheldonQuote />
      <RajQuote />
      <Whiteboard />
      <div className="min-h-screen relative">
        <OrbitalProgress />
        <NavBar />
        <main className="space-y-0 pb-20 pt-20">
          {/* 1. Hero + Fields of Study */}
          <motion.section
            id="hero"
            className="flex items-start pt-8 pb-8"
            initial={{ opacity: 0, scale: 1.2 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <Hero />
          </motion.section>

          <SectionDivider />

          {/* 2. About Jahnavi (Amy Farrah Fowler) */}
          <motion.section
            id="about"
            className="w-full"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <About />
          </motion.section>

          <SectionDivider />

          {/* 3. Career Episodes: The Jahnavi Paradox */}
          <motion.section
            id="career"
            className="w-full"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <CareerEpisodes />
          </motion.section>

          {/* 4. Experiments (Lab Projects) */}
          <motion.section
            id="experiments"
            className="relative w-full py-4 bg-[#0a0f1f] text-white overflow-hidden"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="w-full max-w-6xl mx-auto px-6 relative z-10">
              {/* Decorative line at top of section */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="w-full h-[2px] bg-gradient-to-r from-transparent via-bbtYellow to-transparent mb-12"
                style={{
                  maskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)',
                  WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)'
                }}
              />

              {/* Main Title */}
              <motion.h2
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl font-orbitron text-bbtYellow text-center mb-8"
              >
                🧪 Lab Experiments
              </motion.h2>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-center text-white/80 mb-12 max-w-2xl mx-auto"
              >
                Projects framed as lab experiments — hypothesis, observation, results.
              </motion.p>

              {/* Projects Grid */}
              <Experiments />
            </div>
          </motion.section>

          <SectionDivider />

          {/* 5. Raj's Observatory (GitHub Activity) */}
          <motion.section
            id="observatory"
            className="w-full py-8"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="w-full max-w-6xl mx-auto px-6">
              <GitHubHeatmap calendarData={contributionData} />
            </div>
          </motion.section>

          <SectionDivider />

          {/* 6. Cast of Tech */}
          <motion.section
            id="tech"
            className="w-full py-8"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <SkillsCast />
          </motion.section>

          <SectionDivider />

          {/* 7. Propose a Collaboration */}
          <motion.section
            id="collaborate"
            className="relative w-full py-8 bg-[#0a0f1f] text-white overflow-hidden"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <Contact />
          </motion.section>
        </main>
      </div>
    </>
  )
}

// Server-side data fetching
export async function getServerSideProps() {
  const contributionData = await fetchContributionCalendar()

  return {
    props: {
      contributionData: contributionData || null
    }
  }
}
