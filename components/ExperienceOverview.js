import { motion } from "framer-motion";

/**
 * Experience Overview - Comprehensive one-page view of skills and career
 * Concise summary for busy recruiters and professionals
 */
export default function ExperienceOverview() {
  const experience = [
    {
      title: "Cloud Developer Student Assistant",
      company: "Center for Faculty Excellence and Teaching Innovation, SJSU",
      location: "San José, CA",
      duration: "Sep 2025 – Present",
      highlights: [
        "Architected an AI-powered document remediation pipeline using AWS Lambda, Step Functions, and ECS Fargate to meet WCAG 2.1 Level AA standards",
        "Spearheaded the automated solution utilizing Python and Amazon Bedrock, directly reducing the manual remediation cost of $3–$4 per page and cutting AWS compute expenditure by 15%",
      ],
      skills: ["AWS Lambda", "Step Functions", "Amazon Bedrock", "Python", "S3", "ECS Fargate", "WCAG"],
    },
    {
      title: "Teaching Assistant",
      company: "Computer Engineering Department, SJSU",
      location: "San José, CA",
      duration: "Sep 2025 – Present",
      highlights: [
        "Mentored 90+ students in Agile/Scrum and software design patterns, facilitating labs on building Node.js microservices",
        "Enforced Git best practices and facilitated hands-on learning in software engineering processes",
      ],
      skills: ["Node.js", "Microservices", "Git", "Agile", "Scrum", "Software Design Patterns", "Mentorship"],
    },
    {
      title: "Software Developer Engineer",
      company: "UST HealthProof, Claims, Billings and Payments, Migration team",
      location: "Pune, India",
      duration: "Jul 2022 – Dec 2024",
      highlights: [
        "Engineered full-stack solutions, developing high-impact dashboards using React/TypeScript and implementing user-facing features with Angular/SASS/SCSS that met WCAG AA compliance",
        "Optimized critical data pipelines in Python using C++ bindings and Apache Kafka, handling 5x transaction growth and improving overall performance by 25%",
        "Enhanced core backend services using Go (Golang), reducing PostgreSQL query latency by 200ms and resolving critical issues within a Docker-based distributed architecture to maintain 99.9% uptime",
        "Awarded 'Star of the Quarter' for leading API modernization initiatives that improved efficiency by 35%",
      ],
      skills: ["Go (Golang)", "Python", "React", "TypeScript", "Angular", "SASS/SCSS", "PostgreSQL", "Docker", "Apache Kafka", "AWS"],
    },
  ];

  const technicalSkills = {
    "Languages": ["TypeScript", "JavaScript", "Node.js", "Python", "Java", "Swift", "SQL"],
    "Backend": ["Go (Golang)", "Python", "Node.js (Express)", "C/C++", "Java", "RESTful APIs", "GraphQL (Apollo)"],
    "Frontend": ["React", "Angular", "TypeScript", "JavaScript (ES6+)", "SASS/SCSS", "Redux", "HTML5", "CSS3"],
    "Databases": ["PostgreSQL", "MongoDB", "MySQL", "NoSQL Database Design"],
    "Cloud & DevOps": ["AWS (Lambda, ECS Fargate, S3)", "Google Cloud Platform", "Docker", "Kubernetes (K8s)", "CI/CD", "Git"],
    "Core CS": ["Distributed Systems", "Data Structures & Algorithms", "Software Design Patterns", "Agile/Scrum"],
  };

  return (
    <section
      id="experience-overview"
      className="relative w-full py-16 bg-[#0b132b] text-white overflow-hidden"
    >
      {/* Background effect */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-bbtYellow rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-20 right-10 w-40 h-40 bg-bbtRed rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="w-full max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-orbitron text-bbtYellow mb-4">
            📋 Experience at a Glance
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A comprehensive overview of my skills, experience, and impact — because time is precious.
          </p>
        </motion.div>

        {/* Technical Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl md:text-3xl font-orbitron text-yellow-300 mb-6 border-b border-yellow-400/30 pb-2">
            💻 Technical Skills
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(technicalSkills).map(([category, skills], i) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#1c2541]/60 backdrop-blur-sm rounded-lg border border-yellow-400/20 p-5"
              >
                <h4 className="text-yellow-300 font-bold text-lg mb-3">{category}</h4>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-yellow-500/10 text-gray-200 rounded-full text-sm border border-yellow-500/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Experience Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl md:text-3xl font-orbitron text-yellow-300 mb-6 border-b border-yellow-400/30 pb-2">
            🚀 Professional Experience
          </h3>
          <div className="space-y-8">
            {experience.map((job, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#1c2541]/60 backdrop-blur-sm rounded-lg border border-yellow-400/20 p-6 hover:border-yellow-400/40 transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h4 className="text-xl font-bold text-yellow-300">{job.title}</h4>
                    <p className="text-gray-300 font-medium">{job.company}</p>
                    <p className="text-sm text-gray-400">{job.location}</p>
                  </div>
                  <span className="text-sm text-gray-400 mt-2 md:mt-0 md:text-right">
                    📅 {job.duration}
                  </span>
                </div>

                {/* Highlights */}
                <ul className="space-y-2 mb-4">
                  {job.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-200">
                      <span className="text-yellow-400 mt-1">▸</span>
                      <span className="text-sm md:text-base">{highlight}</span>
                    </li>
                  ))}
                </ul>

                {/* Skills */}
                <div className="flex flex-wrap gap-2 pt-3 border-t border-gray-700">
                  {job.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-1 bg-yellow-500/20 text-yellow-200 rounded text-xs font-medium border border-yellow-500/30"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <h3 className="text-2xl md:text-3xl font-orbitron text-yellow-300 mb-6 border-b border-yellow-400/30 pb-2">
            🎓 Education
          </h3>
          <div className="space-y-6">
            {/* Master's Degree */}
            <div className="bg-[#1c2541]/60 backdrop-blur-sm rounded-lg border border-yellow-400/20 p-6">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-3">
                <div>
                  <h4 className="text-xl font-bold text-yellow-300 mb-1">
                    Master of Science in Software Engineering
                  </h4>
                  <p className="text-gray-300 font-medium">San José State University, San Jose, California</p>
                </div>
                <div className="text-sm text-gray-400 mt-2 md:mt-0 md:text-right">
                  <p>📅 Jan 2025 – Dec 2026</p>
                  <p className="text-yellow-300 font-semibold">GPA: 3.9/4.0</p>
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-gray-200 text-sm flex items-start gap-2">
                  <span className="text-yellow-400 mt-1">▸</span>
                  <span>Teaching Assistant – Mentoring 90+ students in Agile/Scrum and software design patterns</span>
                </p>
                <p className="text-gray-200 text-sm flex items-start gap-2">
                  <span className="text-yellow-400 mt-1">▸</span>
                  <span>Cloud Developer Student Assistant – Building AI-powered accessibility solutions with AWS</span>
                </p>
              </div>
            </div>

            {/* Bachelor's Degree */}
            <div className="bg-[#1c2541]/60 backdrop-blur-sm rounded-lg border border-yellow-400/20 p-6">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-3">
                <div>
                  <h4 className="text-xl font-bold text-yellow-300 mb-1">
                    Bachelor of Technology in Computer Science
                  </h4>
                  <p className="text-gray-300 font-medium">Institute of Technical Education and Research, SOA University</p>
                  <p className="text-gray-400 text-sm">Odisha, India</p>
                </div>
                <div className="text-sm text-gray-400 mt-2 md:mt-0 md:text-right">
                  <p>📅 Jul 2018 – Jun 2022</p>
                  <p className="text-yellow-300 font-semibold">GPA: 4.0/4.0</p>
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-gray-200 text-sm flex items-start gap-2">
                  <span className="text-yellow-400 mt-1">▸</span>
                  <span className="font-semibold">Graduated as "Batch Topper" among 1200+ students with 4.0 GPA</span>
                </p>
                <p className="text-gray-200 text-sm flex items-start gap-2">
                  <span className="text-yellow-400 mt-1">▸</span>
                  <span>Secured 1st Prize in UST Ideathon 2022 among 100 teams by prototyping a Smart Attendance Tracking System</span>
                </p>
                <p className="text-gray-200 text-sm flex items-start gap-2">
                  <span className="text-yellow-400 mt-1">▸</span>
                  <span>Research Publication: Applied Machine Learning models to predict student depression with 78.2% accuracy (The Open Bioinformatics Journal – Aug 2023)</span>
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-gray-400 mb-4">Want to learn more?</p>
          <div className="flex flex-wrap justify-center gap-4">
            <motion.a
              href="/assets/JahnaviKedia_Resume.pdf"
              download
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-yellow-400 text-gray-900 font-bold rounded-lg hover:bg-yellow-300 transition-all"
            >
              📥 Download Resume PDF
            </motion.a>
            <motion.a
              href="mailto:jahnavikedia27@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 border-2 border-yellow-400 text-yellow-300 font-bold rounded-lg hover:bg-yellow-400/10 transition-all"
            >
              📧 Get in Touch
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
