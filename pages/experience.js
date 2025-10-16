import Head from 'next/head'
import Link from 'next/link'
import { motion } from 'framer-motion'
import ExperienceOverview from '@/components/ExperienceOverview'

export default function Experience() {
  return (
    <>
      <Head>
        <title>Experience — Jahnavi Kedia</title>
        <meta name="description" content="Comprehensive overview of Jahnavi Kedia's skills and experience" />
      </Head>

      <div className="min-h-screen bg-[#0b132b]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-black/50 backdrop-blur-sm border-b border-white/10 px-6 py-4 flex items-center justify-between sticky top-0 z-50"
        >
          <Link
            href="/home"
            className="text-bbtYellow hover:text-bbtYellow/80 transition-colors flex items-center gap-2"
          >
            ← Back to Portfolio
          </Link>

          <a
            href="/assets/JahnaviKedia_Resume.pdf"
            download
            className="px-4 py-2 bg-bbtYellow text-gray-900 font-semibold rounded-lg hover:bg-bbtYellow/90 transition-all"
          >
            📥 Download PDF Resume
          </a>
        </motion.div>

        {/* Experience Content */}
        <ExperienceOverview />
      </div>
    </>
  )
}
