import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";

/**
 * About Section - Amy Farrah Fowler inspired introduction
 * Two-column layout with image, narrative, stats, and social links
 */
export default function About() {
  const [showFunFact, setShowFunFact] = useState(false);
  const [factIndex, setFactIndex] = useState(0);

  // Parallax effect for background formulas
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, -150]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -100]);
  const y3 = useTransform(scrollY, [0, 1000], [0, -75]);

  const funFacts = [
    "I once automated a 3-hour manual process using Python in 15 minutes.",
    "I debug for sport. Seriously.",
    "Currently rewatching Big Bang Theory for research purposes.",
    "My code reviews are as thorough as Sheldon's roommate agreements.",
    "I believe every bug is just an undiscovered feature in disguise.",
  ];

  const toggleFunFact = () => {
    if (showFunFact) {
      setShowFunFact(false);
    } else {
      setFactIndex((factIndex + 1) % funFacts.length);
      setShowFunFact(true);
    }
  };

  return (
    <section
      id="about"
      className="relative w-full py-8 bg-[#0a0f1f] text-gray-200 overflow-hidden"
    >
      {/* Background physics formulas overlay with parallax */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <motion.div
          style={{ y: y1 }}
          className="absolute top-20 left-10 text-4xl text-yellow-400 font-mono"
        >
          ∫∫∫
        </motion.div>
        <motion.div
          style={{ y: y2 }}
          className="absolute bottom-40 right-20 text-5xl text-yellow-400 font-mono"
        >
          Σ
        </motion.div>
        <motion.div
          style={{ y: y3 }}
          className="absolute top-1/2 left-1/4 text-3xl text-yellow-400 font-mono"
        >
          ∂f/∂x
        </motion.div>
      </div>

      <div className="w-full max-w-6xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-10">
          {/* Left column: Amy image */}
          <motion.div
            className="md:w-1/2 flex justify-center"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.img
              src="/images/amy.png"
              alt="Amy Farrah Fowler inspiration"
              className="rounded-2xl shadow-lg border-2 border-yellow-400/30 max-w-xs md:max-w-sm object-cover transition-transform duration-500"
              whileHover={{ scale: 1.05 }}
              style={{
                filter: "saturate(0.85) contrast(1.1)",
                boxShadow: "0 0 30px rgba(250,204,21,0.2)",
              }}
            />
          </motion.div>

          {/* Right column: about text */}
          <motion.div
            className="md:w-1/2 space-y-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.h2
              className="text-3xl md:text-4xl font-orbitron text-bbtYellow"
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              About Jahnavi
            </motion.h2>

            <motion.p
              className="leading-relaxed text-gray-200"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              I'm a software engineer with{" "}
              <strong>2.5+ years of professional experience</strong> building
              scalable full-stack systems. Currently pursuing my{" "}
              <strong>
                Master's in Software Engineering at San José State University (GPA: 3.9/4.0)
              </strong>
              {" "}while working as a{" "}
              <strong>Cloud Developer Student Assistant</strong> at the Center for Faculty Excellence
              and a <strong>Teaching Assistant</strong> mentoring 90+ students.
            </motion.p>

            <motion.p
              className="leading-relaxed text-gray-200 mt-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.45 }}
            >
              Previously at <strong>UST HealthProof</strong>, I engineered full-stack solutions
              with React/TypeScript/Angular frontends and optimized backend services using
              Go (Golang) and Python, reducing query latency by 200ms while maintaining 99.9% uptime.
              I've also published <strong>ML research</strong> (78.2% accuracy) in The Open Bioinformatics Journal.
            </motion.p>

            <motion.p
              className="text-gray-400 italic border-l-4 border-bbtYellow pl-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              "The best experiments don't end in the lab — they evolve into
              systems that make a difference."
            </motion.p>

            {/* Fun Fact Easter Egg */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="flex items-center gap-3"
            >
              <motion.button
                onClick={toggleFunFact}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 rounded-full border border-yellow-400/40 bg-yellow-400/10 text-yellow-300 text-sm font-semibold hover:bg-yellow-400/20 transition-all"
              >
                {showFunFact ? "✨ Hide Fun Fact" : "🎲 Show Fun Fact"}
              </motion.button>

              <AnimatePresence mode="wait">
                {showFunFact && (
                  <motion.div
                    key={factIndex}
                    initial={{ opacity: 0, x: 20, scale: 0.9 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -20, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className="flex-1 text-sm text-gray-300 italic bg-gray-800/30 px-4 py-2 rounded-lg border border-gray-700"
                  >
                    💡 {funFacts[factIndex]}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Highlights grid */}
            <motion.div
              className="border-t border-gray-700 pt-5"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
            >
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm md:text-base text-gray-300">
                {[
                  {
                    icon: "🧪",
                    text: "2.5+ years full-stack engineering (UST HealthProof)",
                  },
                  {
                    icon: "☁️",
                    text: "Go, Python, Node.js, React, TypeScript, AWS",
                  },
                  { icon: "📚", text: "MS Software Engineering @ SJSU (GPA: 3.9)" },
                  { icon: "👩‍🏫", text: "TA mentoring 90+ students in Agile/Design Patterns" },
                ].map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8 + i * 0.1 }}
                    className="flex items-start gap-2"
                  >
                    <span className="text-xl">{item.icon}</span>
                    <span>{item.text}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Social buttons */}
            <motion.div
              className="text-center mt-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1.0 }}
            >
              <p className="text-gray-400 mb-3 text-sm">
                Curious minds should connect —
              </p>
              <div className="flex justify-center gap-4 flex-wrap">
                <motion.a
                  href="https://linkedin.com/in/jahnavi-kedia"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 0 20px rgba(59,130,246,0.3)",
                  }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-full border border-gray-700 bg-gray-800/30 text-gray-300 font-semibold hover:text-yellow-300 hover:border-yellow-400/60 hover:bg-yellow-400/10 transition-all"
                >
                  <svg
                    className="w-5 h-5 text-blue-400"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                  LinkedIn
                </motion.a>

                <motion.a
                  href="https://github.com/jahnavikedia"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 0 20px rgba(156,163,175,0.3)",
                  }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-full border border-gray-700 bg-gray-800/30 text-gray-300 font-semibold hover:text-yellow-300 hover:border-yellow-400/60 hover:bg-yellow-400/10 transition-all"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                      clipRule="evenodd"
                    />
                  </svg>
                  GitHub
                </motion.a>

                <motion.a
                  href="mailto:jahnavikedia27@gmail.com"
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 0 20px rgba(251,191,36,0.3)",
                  }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-full border border-gray-700 bg-gray-800/30 text-gray-300 font-semibold hover:text-yellow-300 hover:border-yellow-400/60 hover:bg-yellow-400/10 transition-all"
                >
                  <svg
                    className="w-5 h-5 text-yellow-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  Email
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
