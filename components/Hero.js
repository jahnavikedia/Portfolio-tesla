import { motion } from "framer-motion";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100 },
    },
  };

  const explosionVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: [0, 1.2, 1],
      opacity: [0, 1, 0.3],
      transition: { duration: 1.5, ease: "easeOut" },
    },
  };

  return (
    <section className="relative w-full flex flex-col items-center gap-6 text-center pb-16 md:pb-20">
      <div className="w-full max-w-6xl mx-auto px-6">
        {/* Explosive background effect */}
        <motion.div
          className="absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-bbtRed/30 blur-3xl"
          variants={explosionVariants}
          initial="hidden"
          animate="visible"
        />
        <motion.div
          className="absolute -top-12 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-bbtYellow/20 blur-2xl"
          variants={explosionVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2 }}
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 flex flex-col items-center gap-6"
        >
          <motion.h1
            variants={itemVariants}
            className="relative text-4xl font-extrabold sm:text-6xl font-orbitron knock-trigger cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Hi, I&apos;m{" "}
            <span className="text-bbtYellow animate-pulse">Jahnavi</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="max-w-2xl text-lg text-white/80"
          >
            <span className="text-bbtYellow font-semibold">
              MS Software Engineering @ SJSU
            </span>{" "}
            | Cloud Developer & Teaching Assistant | 2+ years building scalable full-stack systems
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            <motion.a
              className="btn"
              href="/projects"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 20px rgba(255, 183, 3, 0.5)",
              }}
              whileTap={{ scale: 0.95 }}
            >
              View Projects
            </motion.a>
            <motion.a
              className="btn"
              href="/experience"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 20px rgba(255, 183, 3, 0.5)",
              }}
              whileTap={{ scale: 0.95 }}
            >
              Experience
            </motion.a>
            <motion.a
              className="btn"
              href="/resume"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 20px rgba(255, 183, 3, 0.5)",
              }}
              whileTap={{ scale: 0.95 }}
            >
              Resume
            </motion.a>
            <motion.a
              className="btn"
              href="https://github.com/jahnavikedia"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 20px rgba(255, 183, 3, 0.5)",
              }}
              whileTap={{ scale: 0.95 }}
            >
              GitHub
            </motion.a>
            <motion.a
              className="btn"
              href="#collaborate"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 20px rgba(255, 183, 3, 0.5)",
              }}
              whileTap={{ scale: 0.95 }}
            >
              Propose a Collaboration
            </motion.a>
          </motion.div>

          {/* Concept Constellation - Upside-down Pyramid */}
          <motion.div
            variants={itemVariants}
            className="mt-12 md:mt-16 transition-all duration-300"
          >
            <h3 className="text-center text-bbtYellow font-orbitron text-3xl md:text-4xl font-bold mb-4">
              Fields of Study
            </h3>

            <div className="flex flex-col items-center gap-y-3">
              {/* Row 1 - 6 items */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="flex flex-wrap justify-center gap-3"
              >
                {[
                  "Distributed Systems",
                  "Cloud & DevOps",
                  "APIs at Scale",
                  "System Design",
                  "Data Structures and Algorithms",
                  "Microservices",
                ].map((concept, i) => (
                  <motion.div
                    key={concept}
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="px-5 py-2 rounded-full border border-gray-700 bg-gray-800/30 text-gray-300 font-medium cursor-pointer hover:text-yellow-300 hover:border-yellow-400/40 shadow-md"
                    style={{
                      animation: `pulse-slow ${4 + i * 0.3}s ease-in-out infinite`,
                    }}
                  >
                    {concept}
                  </motion.div>
                ))}
              </motion.div>

              {/* Row 2 - 5 items */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                className="flex flex-wrap justify-center gap-3"
              >
                {[
                  "Machine Learning",
                  "CI/CD Pipelines",
                  "Data Engineering",
                  "Observability",
                  "Backend Architecture",
                ].map((concept, i) => (
                  <motion.div
                    key={concept}
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="px-5 py-2 rounded-full border border-gray-700 bg-gray-800/30 text-gray-300 font-medium cursor-pointer hover:text-yellow-300 hover:border-yellow-400/40 shadow-md"
                    style={{
                      animation: `pulse-slow ${4 + i * 0.3}s ease-in-out infinite`,
                    }}
                  >
                    {concept}
                  </motion.div>
                ))}
              </motion.div>

              {/* Row 3 - 4 items */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0 }}
                className="flex flex-wrap justify-center gap-3"
              >
                {[
                  "Teaching & Mentorship",
                  "Innovation",
                  "Problem Solving",
                  "Technical Writing",
                ].map((concept, i) => (
                  <motion.div
                    key={concept}
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="px-5 py-2 rounded-full border border-gray-700 bg-gray-800/30 text-gray-300 font-medium cursor-pointer hover:text-yellow-300 hover:border-yellow-400/40 shadow-md"
                    style={{
                      animation: `pulse-slow ${4 + i * 0.3}s ease-in-out infinite`,
                    }}
                  >
                    {concept}
                  </motion.div>
                ))}
              </motion.div>

              {/* Row 4 - 3 items */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 }}
                className="flex flex-wrap justify-center gap-3"
              >
                {["Scientific Curiosity", "Automation", "Scalability"].map(
                  (concept, i) => (
                    <motion.div
                      key={concept}
                      whileHover={{ scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="px-5 py-2 rounded-full border border-gray-700 bg-gray-800/30 text-gray-300 font-medium cursor-pointer hover:text-yellow-300 hover:border-yellow-400/40 shadow-md"
                      style={{
                        animation: `pulse-slow ${4 + i * 0.3}s ease-in-out infinite`,
                      }}
                    >
                      {concept}
                    </motion.div>
                  ),
                )}
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
