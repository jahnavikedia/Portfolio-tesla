import { useState } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import { motion } from 'framer-motion'
import NavBar from '@/components/NavBar'
import { fetchPinnedRepos } from '@/lib/github'
import { timeAgo } from '@/lib/github'

export default function Projects({ repos }) {
  return (
    <>
      <Head>
        <title>Experiments — Lab Notebook</title>
        <meta name="description" content="Explore my experimental projects and research" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <NavBar />

        <main className="container mx-auto px-6 py-24">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-7xl font-orbitron font-bold text-bbtYellow mb-4">
              🧪 Experimental Projects
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              A collection of hypotheses tested, observations made, and theories proven.
              Live data from GitHub.
            </p>
          </motion.div>

          {/* Projects Grid */}
          {repos.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">
                No pinned repositories found. Configure your GitHub token to see live data.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {repos.map((repo, index) => (
                <RepoCard key={repo.name} repo={repo} index={index} />
              ))}
            </div>
          )}

          {/* Back to Home */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center mt-16"
          >
            <Link
              href="/home"
              className="inline-flex items-center gap-2 text-bbtYellow hover:text-bbtYellow/80 transition-colors"
            >
              ← Back to Apartment 4A
            </Link>
          </motion.div>
        </main>
      </div>
    </>
  )
}

function RepoCard({ repo, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:border-bbtYellow/50 transition-all group"
    >
      {/* Title */}
      <h3 className="text-2xl font-orbitron font-bold text-white mb-3 group-hover:text-bbtYellow transition-colors">
        {repo.name}
      </h3>

      {/* Description */}
      <p className="text-gray-400 text-sm mb-4 line-clamp-2">
        {repo.description || 'No description provided'}
      </p>

      {/* Language & Stats */}
      <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
        {repo.primaryLanguage && (
          <div className="flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: repo.primaryLanguage.color || '#888' }}
            />
            <span>{repo.primaryLanguage.name}</span>
          </div>
        )}

        <div className="flex items-center gap-1">
          <span>⭐</span>
          <span>{repo.stargazerCount}</span>
        </div>

        <div className="flex items-center gap-1">
          <span>🍴</span>
          <span>{repo.forkCount}</span>
        </div>
      </div>

      {/* Last Updated */}
      <div className="text-xs text-gray-600 mb-4">
        Updated {timeAgo(repo.updatedAt)}
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <a
          href={repo.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-sm bg-gray-700 hover:bg-gray-600 text-white border-none flex-1 text-center"
        >
          GitHub
        </a>

        {repo.homepageUrl && (
          <a
            href={repo.homepageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-sm bg-bbtYellow/20 hover:bg-bbtYellow/30 text-bbtYellow border-bbtYellow flex-1 text-center"
          >
            Demo
          </a>
        )}

        <Link
          href={`/project/${repo.owner.login}/${repo.name}`}
          className="btn btn-sm bg-bbtBlue/20 hover:bg-bbtBlue/30 text-white border-bbtBlue flex-1 text-center"
        >
          Details
        </Link>
      </div>

      {/* Hypothesis/Observation Badge */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: index * 0.1 + 0.3 }}
        className="mt-4 text-xs text-gray-500 italic border-l-2 border-bbtYellow/30 pl-3"
      >
        Hypothesis: Live GitHub data integrated successfully
      </motion.div>
    </motion.div>
  )
}

// Server-side data fetching
export async function getServerSideProps() {
  const repos = await fetchPinnedRepos()

  return {
    props: {
      repos: repos || []
    }
  }
}
