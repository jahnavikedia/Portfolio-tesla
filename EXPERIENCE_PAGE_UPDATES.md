# Experience Page Updates

## Changes Made to `/experience` Page

The experience page (http://localhost:3000/experience) has been updated to accurately reflect your resume for the Tesla application.

### Professional Experience Section

**Updated to show 3 positions instead of 5:**

1. **Cloud Developer Student Assistant** (Sep 2025 – Present)
   - Center for Faculty Excellence and Teaching Innovation, SJSU
   - AI-powered document remediation pipeline with AWS Lambda, Step Functions, ECS Fargate
   - Reduced manual remediation costs by $3-4 per page
   - Cut AWS compute expenditure by 15%
   - **Skills**: AWS Lambda, Step Functions, Amazon Bedrock, Python, S3, ECS Fargate, WCAG

2. **Teaching Assistant** (Sep 2025 – Present)
   - Computer Engineering Department, SJSU
   - Mentoring 90+ students in Agile/Scrum and software design patterns
   - Facilitating labs on Node.js microservices
   - **Skills**: Node.js, Microservices, Git, Agile, Scrum, Software Design Patterns, Mentorship

3. **Software Developer Engineer** (Jul 2022 – Dec 2024)
   - UST HealthProof, Claims, Billings and Payments, Migration team
   - Full-stack solutions with React/TypeScript and Angular/SASS/SCSS (WCAG AA compliant)
   - Optimized Python data pipelines with C++ bindings and Apache Kafka (5x growth, 25% performance improvement)
   - Enhanced Go (Golang) backend services (200ms latency reduction, 99.9% uptime)
   - **Award**: Star of the Quarter for 35% efficiency improvement
   - **Skills**: Go (Golang), Python, React, TypeScript, Angular, SASS/SCSS, PostgreSQL, Docker, Apache Kafka, AWS

### Technical Skills Section

**Updated to match resume exactly:**

- **Languages**: TypeScript, JavaScript, Node.js, Python, Java, Swift, SQL
- **Backend**: Go (Golang), Python, Node.js (Express), C/C++, Java, RESTful APIs, GraphQL (Apollo)
- **Frontend**: React, Angular, TypeScript, JavaScript (ES6+), SASS/SCSS, Redux, HTML5, CSS3
- **Databases**: PostgreSQL, MongoDB, MySQL, NoSQL Database Design
- **Cloud & DevOps**: AWS (Lambda, ECS Fargate, S3), Google Cloud Platform, Docker, Kubernetes (K8s), CI/CD, Git
- **Core CS**: Distributed Systems, Data Structures & Algorithms, Software Design Patterns, Agile/Scrum

### Education Section

**Master of Science in Software Engineering** (Jan 2025 – Dec 2026)
- San José State University, San Jose, California
- **GPA**: 3.9/4.0
- Teaching Assistant – Mentoring 90+ students in Agile/Scrum and software design patterns
- Cloud Developer Student Assistant – Building AI-powered accessibility solutions with AWS

**Bachelor of Technology in Computer Science** (Jul 2018 – Jun 2022)
- Institute of Technical Education and Research, SOA University, Odisha, India
- **GPA**: 4.0/4.0
- **Achievements**:
  - Graduated as "Batch Topper" among 1200+ students with 4.0 GPA
  - Secured 1st Prize in UST Ideathon 2022 among 100 teams (Smart Attendance Tracking System)
  - Research Publication: Applied Machine Learning to predict student depression with 78.2% accuracy (The Open Bioinformatics Journal – Aug 2023)

## What's Removed

- Split of UST experience into two separate roles (combined into one comprehensive role)
- Removed outdated/placeholder research position details

## What's New

- Accurate job titles and company names from resume
- Precise metrics and achievements (200ms latency reduction, 5x growth, 25% improvement, etc.)
- Correct tech stack for each role
- UST Ideathon achievement in education section
- Research publication details in achievements

## Testing

✅ Page compiles successfully
✅ No errors in console
✅ All sections display correctly
✅ Skills organized by category
✅ Download Resume button ready (needs PDF file in `/public/assets/`)

## Next Steps

To complete the experience page:

1. **Add your resume PDF**:
   ```bash
   mkdir -p public/assets
   cp /path/to/your/resume.pdf public/assets/JahnaviKedia_Resume.pdf
   ```

2. The "Download PDF Resume" button will then work correctly

## Live Preview

Visit: http://localhost:3000/experience

The page now accurately represents your professional background for Tesla recruiters!
