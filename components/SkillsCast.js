import { motion } from "framer-motion";

const skills = [
  { name: "Go (Golang)", persona: "Sheldon — precise & blazingly fast" },
  { name: "Python", persona: "Amy — analytical & versatile" },
  { name: "TypeScript", persona: "Leonard — type-safe & reliable" },
  { name: "React", persona: "Penny — friendly & adaptable" },
  { name: "Node.js", persona: "Howard — scalable backend master" },
  { name: "PostgreSQL", persona: "Raj — reliable & data-driven" },
  { name: "AWS", persona: "Bernadette — powerful cloud architect" },
  { name: "Docker", persona: "Stuart — containerizes everything" },
  { name: "Kubernetes", persona: "Sheldon — orchestrates perfection" },
  { name: "MongoDB", persona: "Leonard — flexible & dependable" },
  { name: "GraphQL", persona: "Amy — elegant query language" },
  { name: "Angular", persona: "Raj — structured & comprehensive" },
];

export default function SkillsCast() {
  // Container variants for staggered animation
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="skills" className="relative w-full">
      <div className="w-full max-w-6xl mx-auto px-6">
        <motion.h2
          className="mb-6 text-3xl font-bold"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Cast of Tech
        </motion.h2>
        <motion.p
          className="mb-8 max-w-2xl text-white/80"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Tech stack reimagined as characters — because tools have personalities
          too.
        </motion.p>
        <motion.div
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {skills.map((s) => (
            <motion.div
              key={s.name}
              className="card"
              variants={itemVariants}
              whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
            >
              <h3 className="text-lg font-semibold">{s.name}</h3>
              <p className="mt-2 text-sm text-white/80">{s.persona}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
