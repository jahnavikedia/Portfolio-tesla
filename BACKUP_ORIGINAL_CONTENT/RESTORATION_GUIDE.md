# Portfolio Restoration Guide

This guide will help you restore the original Big Bang Theory portfolio content after your Tesla application.

## What Was Changed for Tesla

### 1. Landing Page (pages/index.js)
**ORIGINAL**: Door-knock animation with Sheldon's apartment intro
**TESLA VERSION**: Direct redirect to /home page

### 2. Hero Section (components/Hero.js)
**ORIGINAL TAGLINE**:
```
Think of me as the Amy Farrah Fowler of Software Engineering —
I theorize, experiment, and ship resilient systems.
```

**TESLA VERSION**:
```
MS Software Engineering @ SJSU | Cloud Developer & Teaching Assistant |
2+ years building scalable full-stack systems
```

### 3. About Section (components/About.js)
**ORIGINAL CONTENT**:
```
I'm analytical, relentlessly curious, and the person who will chase
down a performance issue at 3 AM until it's solved—because unfinished
problems haunt me. With 2+ years of backend and full-stack development
experience, I'm currently pursuing my Master's in Software Engineering
at San José State University while working as a Cloud Developer and
Teaching Assistant.

My work spans research and execution—from published ML research to
building scalable backend architectures and full-stack cloud-native
systems. I obsess over systems until they're right, whether that's
optimizing database queries or mentoring developers through tough
debugging sessions.
```

**ORIGINAL HIGHLIGHTS**:
- 🧪 2+ years of software engineering experience
- ☁️ Backend + Full-Stack (Java, SpringBoot, React, AWS)
- 📚 Cloud Developer Student Assistant
- 👩‍🏫 Teaching Assistant at SJSU

### 4. Career Episodes (components/CareerEpisodes.js)

**ORIGINAL EPISODES**:

**S01E01 - The Research Hypothesis**
```javascript
{
  episodeCode: "S01E01",
  title: "The Research Hypothesis",
  summary: "Unveiling hidden patterns in student mental health.",
  role: "Co-Author & Researcher",
  organization: "Published in The Open Bioinformatics Journal (Vol. 16)",
  duration: "Jan 2022 – May 2022",
  story: "In this episode, Jahnavi steps into academic research, investigating mental health challenges in university students across Odisha, India. Like Sheldon with his equations, she applies data mining to predict depression, anxiety, and social connectedness patterns among 109 students from three institutions. The experiment culminates in a peer-reviewed publication — bridging computational science and student wellbeing.",
  techStack: ["Python", "Pandas", "Scikit-learn", "NLP", "Machine Learning"],
  paperLink: "https://openbioinformaticsjournal.com/VOLUME/16/ELOCATOR/e187503622307140/",
}
```

**S02E03 - The UST Deployment**
```javascript
{
  episodeCode: "S02E03",
  title: "The UST Deployment",
  summary: "Modernizing legacy systems at scale.",
  role: "Associate Software Engineer",
  organization: "UST Global, Billings & Payments Migration Team",
  duration: "Jul 2022 – Jun 2023",
  story: "This season marks Jahnavi's transition from research to enterprise-scale engineering. Like Leonard upgrading the apartment's tech, she modernizes 52+ legacy .NET APIs to .NET 6 — achieving 30% fewer errors and 35% efficiency gains. She optimizes PostgreSQL queries for high-volume claims, cutting manual audits by 30%, and integrates Stripe flows for 5,000+ clients, boosting transaction reliability by 20%. Her impact earns 'Star of the Quarter' — proving engineering is both art and science.",
  techStack: ["Java", ".NET 6", "C#", "PostgreSQL", "Stripe", "API Migration", "Kotlin"],
}
```

**S03E06 - The Integration Recursion**
```javascript
{
  episodeCode: "S03E06",
  title: "The Integration Recursion",
  summary: "Building fault-tolerant systems at massive scale.",
  role: "Software Developer Engineer",
  organization: "UST HealthProof, Claims Team",
  duration: "Jul 2023 – Dec 2024",
  story: "In this episode, Jahnavi gets promoted and joins UST HealthProof, taking on the Claims and Professional Services team. Like Penny climbing the corporate ladder, she now architects distributed fault-tolerant Java microservices handling 1M+ concurrent transactions per minute with 99.9% uptime. She integrates Datadog for APM reducing debugging time by 20%, refactors critical Kotlin logging to unblock 20+ production workflows, and spearheads CI/CD automation with GitHub Actions to AWS ECS/Fargate — accelerating deployment velocity by 25%.",
  techStack: ["Java", "Spring Boot", "Kotlin", "PostgreSQL", "AWS ECS/Fargate", "Datadog", "GitHub Actions"],
}
```

**S04E01 - The Teaching Anomaly**
```javascript
{
  episodeCode: "S04E01",
  title: "The Teaching Anomaly",
  summary: "Guiding new engineers and shaping process thinkers.",
  role: "Instructional Student Assistant / TA",
  organization: "San José State University",
  duration: "Sep 2025 – Present",
  story: "Returning to academia as the mentor, Jahnavi channels Amy's analytical calm. She teaches CMPE 131, mentoring 90+ students in agile methods and software design. Each lab session becomes a collaborative experiment in engineering.",
  techStack: ["NodeJs", "Microservices", "Git", "Agile", "Scrum", "Software Engineering", "Mentorship"],
}
```

**S05E02 - The Cloud Experiment**
```javascript
{
  episodeCode: "S05E02",
  title: "The Cloud Experiment",
  summary: "Building AI-powered accessibility at scale.",
  role: "Cloud Developer Student Assistant",
  organization: "Center for Faculty Excellence, SJSU",
  duration: "Sep 2025 – Present",
  story: "The newest season sees Jahnavi building her own PDF accessibility solution, inspired by challenges at Ohio State University. Like Raj perfecting his telescope, she architects AWS serverless workflows using Lambda, Step Functions, and Amazon Bedrock to automatically remediate PDFs to WCAG 2.1 Level AA standards. The mission: transform document accessibility from costly manual work to AI-powered automation — making digital content accessible for everyone at scale.",
  techStack: ["AWS Lambda", "Step Functions", "Amazon Bedrock", "Python", "S3", "ECS Fargate"],
}
```

### 5. Projects (data/projects.json)

**ORIGINAL PROJECTS**:
```json
[
  {
    "title": "Log File Analyzer",
    "category": "Data Tools",
    "stack": "Java, Multithreading, JSON",
    "hypothesis": "Parallel parsing can cut debug latency by 50%.",
    "observation": "Achieved 1K+ logs/sec; reduced latency by 50%.",
    "github": "https://github.com/jahnavikedia/Log-File-Analyzer"
  },
  {
    "title": "BookIt — Reservation System",
    "category": "Full Stack",
    "stack": "Java, Spring Boot, React, MongoDB, AWS",
    "hypothesis": "Cloud-native microservices can handle 1K+ reservations/day seamlessly.",
    "observation": "Delivered CI/CD on AWS; JWT security; 1K+ daily reservations.",
    "github": "https://github.com/gopinathsjsu/team-project-20202-mavericks"
  },
  {
    "title": "Payments API",
    "category": "Backend",
    "stack": "Kotlin, Spring Boot, PostgreSQL, gRPC",
    "hypothesis": "Non-blocking I/O reduces transaction latency by 40%.",
    "observation": "Processed 500+ tx/sec with 40% lower latency; ACID integrity ensured.",
    "github": "https://github.com/jahnavikedia91/payments-application"
  }
]
```

### 6. Skills Cast (components/SkillsCast.js)

**ORIGINAL SKILLS**:
```javascript
const skills = [
  { name: "Java", persona: "Sheldon — precise & performant" },
  { name: "Spring Boot", persona: "Leonard — dependable & powerful" },
  { name: "Kotlin", persona: "Amy — analytical & elegant" },
  { name: "PostgreSQL", persona: "Raj — reliable & data-driven" },
  { name: "AWS", persona: "Howard — cloud infrastructure master" },
  { name: "React", persona: "Penny — friendly & adaptable" },
];
```

### 7. Experience Overview (components/ExperienceOverview.js)

**ORIGINAL TECHNICAL SKILLS**:
```javascript
const technicalSkills = {
  "Languages": ["Java", "Python", "JavaScript", "TypeScript", "C#", "Kotlin", "SQL"],
  "Backend": ["Spring Boot", "Node.js", "Express", ".NET", "REST APIs", "Microservices"],
  "Frontend": ["React", "Next.js", "Tailwind CSS", "HTML/CSS"],
  "Cloud & DevOps": ["AWS (Lambda, ECS, S3, Bedrock)", "Docker", "GitHub Actions", "CI/CD"],
  "Databases": ["PostgreSQL", "MySQL", "MongoDB"],
  "Tools": ["Git", "Datadog", "Stripe", "Agile/Scrum"],
};
```

**ORIGINAL EXPERIENCE ENTRIES**:
- 5 positions total (split UST into 2 separate roles)
- More narrative, Big Bang Theory-themed descriptions
- Less metrics-focused, more storytelling

## How to Restore Original Content

### Quick Restore (Manual)

1. **Restore Landing Page** - Edit `pages/index.js`
   - Remove the redirect code
   - Uncomment the original door-knock animation code

2. **Restore Hero** - Edit `components/Hero.js`
   - Change tagline back to Amy Farrah Fowler reference

3. **Restore About** - Edit `components/About.js`
   - Use the original text shown above
   - Revert highlights to original 4 items

4. **Restore Career Episodes** - Edit `components/CareerEpisodes.js`
   - Use all 5 episodes as shown above
   - Keep the fun, narrative storytelling style

5. **Restore Projects** - Edit `data/projects.json`
   - Use the original 3 projects structure

6. **Restore Skills** - Edit `components/SkillsCast.js`
   - Revert to 6 skills with Big Bang characters

7. **Restore Experience Page** - Edit `components/ExperienceOverview.js`
   - Revert technical skills section
   - Use 5 experience entries instead of 3
   - Less corporate, more fun descriptions

### Full File Backups

The complete original files are stored in Git history. You can also:

```bash
# If you initialized git before making changes:
git log --all --oneline
git checkout <commit-hash-before-tesla-changes> -- <file-path>
```

## Why Keep Both Versions?

- **Tesla Version**: Professional, metrics-driven, resume-accurate
- **Original Version**: Creative, fun, personality-driven, Big Bang themed

You can maintain both by:
1. Creating a branch for Tesla version
2. Keeping original on main branch
3. Deploying whichever version you need

## Important Note

The core functionality and design remain the same in both versions. Only the content/copy has changed. All animations, interactions, and features work identically.
