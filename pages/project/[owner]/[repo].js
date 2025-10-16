import Head from 'next/head'
import Link from 'next/link'
import { motion } from 'framer-motion'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import NavBar from '@/components/NavBar'
import { fetchRepoReadme, fetchRepoCommits } from '@/lib/github'
import 'github-markdown-css/github-markdown-light.css'

export default function ProjectDetail({ owner, repo, readme, commits }) {
  return (
    <>
      <Head>
        <title>{repo} — Project Details</title>
        <meta name="description" content={`Details for ${owner}/${repo}`} />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <NavBar />

        <main className="container mx-auto px-6 py-24 max-w-5xl">
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-8 text-sm text-gray-500"
          >
            <Link href="/projects" className="hover:text-bbtYellow transition-colors">
              ← Back to Projects
            </Link>
          </motion.div>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h1 className="text-4xl md:text-6xl font-orbitron font-bold text-bbtYellow mb-4">
              {repo}
            </h1>
            <p className="text-gray-400">
              by <span className="text-white">{owner}</span>
            </p>
            <a
              href={`https://github.com/${owner}/${repo}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 text-bbtYellow hover:text-bbtYellow/80 transition-colors"
            >
              View on GitHub →
            </a>
          </motion.div>

          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content - README */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-2"
            >
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8">
                <h2 className="text-2xl font-orbitron font-bold text-white mb-6 flex items-center gap-2">
                  📖 README
                </h2>

                {readme ? (
                  <div className="markdown-body bg-transparent text-gray-300">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {readme}
                    </ReactMarkdown>
                  </div>
                ) : (
                  <p className="text-gray-500 italic">
                    No README found for this repository.
                  </p>
                )}
              </div>
            </motion.div>

            {/* Sidebar - Commits */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="lg:col-span-1"
            >
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 sticky top-24">
                <h2 className="text-xl font-orbitron font-bold text-white mb-4 flex items-center gap-2">
                  🔄 Recent Commits
                </h2>

                {commits && commits.length > 0 ? (
                  <div className="space-y-4">
                    {commits.map((commit, index) => (
                      <motion.a
                        key={commit.sha}
                        href={commit.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 + index * 0.05 }}
                        className="block p-3 bg-gray-900/50 rounded-lg hover:bg-gray-900 transition-all border border-gray-700 hover:border-bbtYellow/50"
                      >
                        <p className="text-sm text-white font-medium line-clamp-2 mb-2">
                          {commit.message.split('\n')[0]}
                        </p>
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span>{commit.author}</span>
                          <span>{new Date(commit.date).toLocaleDateString()}</span>
                        </div>
                        <div className="text-xs text-gray-600 mt-1 font-mono">
                          {commit.sha.substring(0, 7)}
                        </div>
                      </motion.a>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm italic">
                    No commits available.
                  </p>
                )}

                {/* Lab Notes Section */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="mt-8 pt-6 border-t border-gray-700"
                >
                  <h3 className="text-sm font-orbitron font-bold text-bbtYellow mb-3">
                    📝 Lab Notes
                  </h3>
                  <p className="text-xs text-gray-500 italic">
                    &ldquo;The scientific method requires documentation. This README serves as our experimental log.&rdquo;
                  </p>
                  <p className="text-xs text-gray-600 mt-2">— Dr. Sheldon Cooper</p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </main>
      </div>

      <style jsx global>{`
        .markdown-body {
          background: transparent !important;
          color: #d1d5db !important;
          font-family: var(--font-comic), sans-serif;
        }

        .markdown-body h1,
        .markdown-body h2,
        .markdown-body h3,
        .markdown-body h4,
        .markdown-body h5,
        .markdown-body h6 {
          color: #FFB703 !important;
          border-bottom-color: #374151 !important;
          font-family: var(--font-orbitron), sans-serif;
        }

        .markdown-body a {
          color: #FFB703 !important;
        }

        .markdown-body code {
          background-color: #1e293b !important;
          color: #22c55e !important;
        }

        .markdown-body pre {
          background-color: #0f172a !important;
          border: 1px solid #374151 !important;
        }

        .markdown-body blockquote {
          color: #9ca3af !important;
          border-left-color: #FFB703 !important;
        }

        .markdown-body table tr {
          background-color: transparent !important;
          border-top-color: #374151 !important;
        }

        .markdown-body table th,
        .markdown-body table td {
          border-color: #374151 !important;
        }
      `}</style>
    </>
  )
}

// Server-side data fetching
export async function getServerSideProps({ params }) {
  const { owner, repo } = params

  const [readme, commits] = await Promise.all([
    fetchRepoReadme(owner, repo),
    fetchRepoCommits(owner, repo)
  ])

  return {
    props: {
      owner,
      repo,
      readme: readme || null,
      commits: commits || []
    }
  }
}
