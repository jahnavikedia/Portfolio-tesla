import { motion } from 'framer-motion'

const pubs = [
  {
    title: "Predicting Student Depression Using Machine Learning",
    venue: "The Open Bioinformatics Journal, 2023",
    link: "https://doi.org/10.2174/18750362-v16-230720-2022-19"
  }
]

export default function Publications(){
  return (
    <section id="publications" className="relative w-full">
      <div className="w-full max-w-6xl mx-auto px-6">
      <motion.h2
        className="mb-6 text-3xl font-bold"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Publications & Awards
      </motion.h2>
      <motion.div
        className="space-y-4"
        variants={{
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: {
              staggerChildren: 0.2
            }
          }
        }}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        {pubs.map((p,i) => (
          <motion.article
            key={i}
            className="card"
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0 }
            }}
            whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
          >
            <p className="font-medium">{p.title}</p>
            <p className="text-sm text-white/70">{p.venue}</p>
            <motion.a
              className="btn mt-3"
              target="_blank"
              rel="noreferrer"
              href={p.link}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View
            </motion.a>
          </motion.article>
        ))}
        <motion.div
          className="card"
          variants={{
            hidden: { opacity: 0, y: 20 },
            show: { opacity: 1, y: 0 }
          }}
          whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
        >
          <strong>Awards</strong>
          <ul className="mt-2 list-disc pl-5 text-white/80">
            <li>Star of the Quarter — API modernization (35% efficiency)</li>
            <li>1st Prize, UST Ideathon 2022 — Smart Attendance prototype</li>
          </ul>
        </motion.div>
      </motion.div>
      </div>
    </section>
  )
}
