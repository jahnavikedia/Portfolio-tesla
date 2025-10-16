import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Career Episodes - Big Bang Theory themed career timeline
 * Interactive TV show-style presentation of career milestones
 */
export default function CareerEpisodes() {
  const [activeEpisode, setActiveEpisode] = useState(0);

  const episodes = [
    {
      episodeCode: "S01E01",
      title: "The Research Publication",
      summary: "Applying ML to predict student depression patterns.",
      role: "Research Author",
      organization: "The Open Bioinformatics Journal (Vol. 16)",
      duration: "2022 – Aug 2023",
      image: "/images/bbt-research.png",
      story: `Published machine learning research applying predictive models to student mental health data, achieving 78.2% accuracy in depression prediction. Applied data mining techniques and ML algorithms to analyze patterns among university students, contributing to academic research in computational biology and mental health analytics.`,
      techStack: [
        "Python",
        "Machine Learning",
        "Data Mining",
        "Scikit-learn",
        "Research",
      ],
      paperLink: "https://doi.org/10.2174/18750362-v16-230720-2022-19",
    },
    {
      episodeCode: "S02E01",
      title: "The Full-Stack Engineer",
      summary: "Building scalable healthcare systems at UST HealthProof.",
      role: "Software Developer Engineer",
      organization: "UST HealthProof, Claims, Billings & Payments Team",
      duration: "Jul 2022 – Dec 2024",
      image: "/images/bbt-coding.png",
      story: `Engineered full-stack solutions developing high-impact dashboards using React/TypeScript and Angular/SASS/SCSS meeting WCAG AA compliance. Optimized critical data pipelines in Python using C++ bindings and Apache Kafka, handling 5x transaction growth and improving performance by 25%. Enhanced core backend services using Go (Golang), reducing PostgreSQL query latency by 200ms and resolving critical issues within Docker-based distributed architecture to maintain 99.9% uptime. Recognized as "Star of the Quarter" for leading API modernization initiatives that improved efficiency by 35%.`,
      techStack: [
        "Go (Golang)",
        "Python",
        "React",
        "TypeScript",
        "Angular",
        "PostgreSQL",
        "Docker",
        "Apache Kafka",
        "AWS",
      ],
    },
    {
      episodeCode: "S03E01",
      title: "The Cloud Architect",
      summary: "Building AI-powered document accessibility at scale.",
      role: "Cloud Developer Student Assistant",
      organization: "Center for Faculty Excellence, SJSU",
      duration: "Sep 2025 – Present",
      image: "/images/bbt-cloud.png",
      story: `Architected an AI-powered document remediation pipeline using AWS Lambda, Step Functions, and ECS Fargate to meet WCAG 2.1 Level AA standards. Spearheaded the automated solution utilizing Python and Amazon Bedrock, directly reducing the manual remediation cost of $3–$4 per page and cutting AWS compute expenditure by 15%. Building serverless workflows that transform document accessibility from manual labor to intelligent automation.`,
      techStack: ["AWS Lambda", "Step Functions", "Amazon Bedrock", "Python", "S3", "ECS Fargate"],
    },
    {
      episodeCode: "S03E02",
      title: "The Teaching Assistant",
      summary: "Mentoring the next generation of software engineers.",
      role: "Teaching Assistant",
      organization: "Computer Engineering Department, SJSU",
      duration: "Sep 2025 – Present",
      image: "/images/bbt-teaching.png",
      story: `Mentored 90+ students in Agile/Scrum and software design patterns, facilitating labs on building Node.js microservices and enforcing Git best practices. Teaching CMPE courses while pursuing MS in Software Engineering, combining hands-on industry experience with academic mentorship to shape future engineers.`,
      techStack: ["Node.js", "Microservices", "Git", "Agile", "Scrum", "Software Design Patterns", "Mentorship"],
    },
  ];

  return (
    <section
      id="career-episodes"
      className="relative w-full py-8 bg-[#0a0f1f] text-white overflow-hidden"
    >
      {/* Background particle effect */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-bbtYellow rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-20 right-10 w-40 h-40 bg-bbtRed rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="w-full max-w-6xl mx-auto px-6 relative z-10">
        {/* Main Title */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-orbitron text-bbtYellow text-center mb-8"
        >
          📺 Career Episodes: The Jahnavi Paradox
        </motion.h2>

        {/* Horizontal Timeline */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative w-full max-w-5xl mx-auto flex items-center justify-between mb-16 px-4"
        >
          {/* Timeline gradient line */}
          <div className="absolute top-1/2 left-0 w-full h-[3px] bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 rounded-full -translate-y-1/2" />

          {/* Episode markers */}
          {episodes.map((ep, i) => (
            <motion.div
              key={ep.episodeCode}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveEpisode(i)}
              className={`relative z-10 w-12 h-12 md:w-14 md:h-14 flex items-center justify-center rounded-full cursor-pointer border-2 transition-all duration-300 ${
                i === activeEpisode
                  ? "border-yellow-400 bg-yellow-400/20 shadow-[0_0_20px_rgba(250,204,21,0.5)]"
                  : "border-gray-600 bg-gray-800 hover:border-yellow-400/50"
              }`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <span className="text-xs md:text-sm font-bold font-orbitron">
                {ep.episodeCode}
              </span>

              {/* Pulsing glow for active episode */}
              {i === activeEpisode && (
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-yellow-400"
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.5, 0, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Expanded Story Card */}
        <AnimatePresence mode="wait">
          {activeEpisode !== null && (
            <motion.div
              key={episodes[activeEpisode].episodeCode}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6 }}
              className="max-w-5xl mx-auto bg-[#1c2541]/80 backdrop-blur-sm rounded-xl border border-yellow-400/40 shadow-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6"
            >
              {/* Episode Image */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="w-full md:w-1/3 flex-shrink-0"
              >
                <img
                  src={episodes[activeEpisode].image}
                  alt={episodes[activeEpisode].title}
                  className="w-full h-full rounded-lg object-cover shadow-lg"
                />
              </motion.div>

              {/* Episode Content */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="flex-1"
              >
                <h3 className="text-yellow-300 text-2xl md:text-3xl font-bold font-orbitron mb-2">
                  {episodes[activeEpisode].title}
                </h3>

                <p className="text-gray-300 italic mb-1">
                  {episodes[activeEpisode].role} @{" "}
                  {episodes[activeEpisode].organization}
                </p>

                <p className="text-sm text-gray-400 mb-4">
                  📅 {episodes[activeEpisode].duration}
                </p>

                <p className="text-gray-200 leading-relaxed whitespace-pre-line mb-6">
                  {episodes[activeEpisode].story}
                </p>

                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {episodes[activeEpisode].techStack.map((tech) => (
                    <motion.span
                      key={tech}
                      whileHover={{ scale: 1.05 }}
                      className="px-3 py-1 bg-yellow-500/20 text-yellow-200 rounded-full text-sm font-medium border border-yellow-500/30"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4 mt-4">
                  {/* Paper Link (if available) */}
                  {episodes[activeEpisode].paperLink && (
                    <motion.a
                      href={episodes[activeEpisode].paperLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{
                        scale: 1.05,
                        boxShadow: "0 0 15px rgba(250,204,21,0.3)",
                      }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-block text-yellow-400 font-semibold border-2 border-yellow-400/40 px-6 py-2 rounded-lg hover:bg-yellow-400/10 transition-all"
                    >
                      📄 Read the Published Paper
                    </motion.a>
                  )}

                  {/* Next Episode Button */}
                  {activeEpisode < episodes.length - 1 && (
                    <motion.button
                      whileHover={{
                        scale: 1.05,
                        boxShadow: "0 0 15px rgba(250,204,21,0.3)",
                      }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setActiveEpisode(activeEpisode + 1)}
                      className="text-yellow-400 font-semibold border-2 border-yellow-400/40 px-6 py-2 rounded-lg hover:bg-yellow-400/10 transition-all"
                    >
                      ▶ Play Next Episode
                    </motion.button>
                  )}
                </div>

                {activeEpisode === episodes.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mt-4 text-gray-400 italic text-sm"
                  >
                    🎬 End of Season{" "}
                    {episodes[activeEpisode].episodeCode.charAt(1)} — More
                    episodes coming soon!
                  </motion.div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation hint */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center text-gray-500 text-sm mt-8"
        >
          💡 Click any episode marker to jump to that chapter
        </motion.p>
      </div>
    </section>
  );
}
