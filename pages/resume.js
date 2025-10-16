import Head from 'next/head'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function Resume() {
  return (
    <>
      <Head>
        <title>Resume — Jahnavi Kedia</title>
        <meta name="description" content="Jahnavi Kedia's Resume" />
      </Head>

      <div className="min-h-screen bg-gray-900 flex flex-col">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-black/50 backdrop-blur-sm border-b border-white/10 px-6 py-4 flex items-center justify-between"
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
            className="btn btn-sm bg-bbtYellow text-gray-900 font-semibold hover:bg-bbtYellow/90 border-none"
          >
            📥 Download PDF
          </a>
        </motion.div>

        {/* PDF Viewer */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="flex-1 p-4 md:p-8"
        >
          <div className="max-w-5xl mx-auto h-full bg-white rounded-lg shadow-2xl overflow-hidden">
            <iframe
              src="/assets/JahnaviKedia_Resume.pdf#toolbar=0"
              className="w-full h-full min-h-[800px]"
              title="Jahnavi Kedia Resume"
              style={{ border: 'none' }}
            />
          </div>
        </motion.div>
      </div>
    </>
  )
}
