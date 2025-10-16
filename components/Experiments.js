import { motion } from "framer-motion";
import projects from "@/data/projects.json";

export default function Experiments() {
  return (
    <div className="relative w-full">
      <div className="w-full max-w-6xl mx-auto px-6">
        {/* Lab particles animation */}
        <div className="absolute inset-0 opacity-20 pointer-events-none overflow-hidden">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-bbtYellow rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.3, 0.8, 0.3],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: i * 0.4,
              }}
            />
          ))}
        </div>

        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {projects.map((p) => (
            <motion.article
              key={p.title}
              className="card"
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0 },
              }}
              whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-white/70">{p.stack}</p>
              <dl className="mt-4 space-y-2 text-sm">
                <div>
                  <dt className="font-semibold text-bbtYellow">Hypothesis</dt>
                  <dd className="text-white/80">{p.hypothesis}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-bbtYellow">Observation</dt>
                  <dd className="text-white/80">{p.observation}</dd>
                </div>
              </dl>
              <div className="mt-4 flex gap-3">
                <a
                  className="btn"
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* View All Projects Button */}
        <motion.div
          className="mt-8 flex justify-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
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
            View All Projects
          </motion.a>
        </motion.div>
      </div>
    </div>
  );
}
