# 🗺️ Feature Map — Big Bang Portfolio

Visual guide to where everything lives and how it works.

---

## 🎯 User Journey

```
┌─────────────────────────────────────────────────────────────┐
│                    ENTRY POINTS                              │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  Option 1: /welcome (Door Scene)                            │
│  ┌──────────────────────────────┐                          │
│  │  🚪 Click door 3 times       │                          │
│  │  → "Knock, knock, Penny!"    │                          │
│  │  → Door opens                │                          │
│  │  → Auto-redirect             │──────┐                   │
│  └──────────────────────────────┘      │                   │
│                                        │                   │
│  Option 2: Direct to Home (/)          │                   │
│  ────────────────────────────────────► │                   │
│                                        ▼                   │
│                            ┌────────────────────┐          │
│                            │   HOME PAGE (/)    │          │
│                            │                    │          │
│                            │  📚 All Sections   │          │
│                            └────────────────────┘          │
└─────────────────────────────────────────────────────────────┘
```

---

## 🏠 Home Page (/) Structure

```
/
├── 🎨 Background Elements (Always Active)
│   ├── EquationBackground     # Floating math symbols
│   ├── CursorTrail           # Particle trail
│   ├── AtomOrbit             # 3D atom (top-right)
│   └── NavBar                # Sticky navigation
│
├── 🎯 Easter Eggs (Global)
│   ├── BazingaMode           # Press 'B'
│   ├── KnockKnock            # Click name 3×
│   ├── RajQuote              # Press 'Shift+R'
│   ├── SheldonQuote          # Rotates every 10s
│   └── Whiteboard            # Floating button
│
└── 📄 Content Sections (Scroll)
    ├── Hero                  # Landing section
    ├── WhiteboardEquation    # Random math 🧮 ✨ NEW
    ├── GitHubHeatmap         # Contributions 🟩 ✨ NEW
    ├── Experiments           # Projects grid
    ├── SkillsCast            # Tech stack
    ├── AboutApartment        # Bio
    ├── Publications          # Papers/awards
    └── Contact               # Form with checkboxes ✨ UPDATED
```

---

## 🧩 Projects Section

```
┌─────────────────────────────────────────────────────────┐
│                  /projects                               │
│                                                          │
│  [Fetches from GitHub GraphQL API]                      │
│                                                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │  Repo Card 1 │  │  Repo Card 2 │  │  Repo Card 3 │ │
│  │              │  │              │  │              │ │
│  │  • Name      │  │  • Name      │  │  • Name      │ │
│  │  • Desc      │  │  • Desc      │  │  • Desc      │ │
│  │  • Language  │  │  • Language  │  │  • Language  │ │
│  │  • Stars ⭐  │  │  • Stars ⭐  │  │  • Stars ⭐  │ │
│  │  • Forks 🍴  │  │  • Forks 🍴  │  │  • Forks 🍴  │ │
│  │              │  │              │  │              │ │
│  │  [GitHub]    │  │  [GitHub]    │  │  [GitHub]    │ │
│  │  [Demo]      │  │  [Demo]      │  │  [Demo]      │ │
│  │  [Details]───┼──┼──[Details]───┼──┼──[Details]   │ │
│  └──────────────┘  └──────────────┘  └──────────────┘ │
│                                          │              │
└──────────────────────────────────────────┼──────────────┘
                                           │
                                           ▼
                    ┌──────────────────────────────────────┐
                    │  /project/[owner]/[repo]             │
                    │                                      │
                    │  ┌────────────────┐  ┌───────────┐ │
                    │  │  README        │  │ Commits   │ │
                    │  │  (Markdown)    │  │  • Latest │ │
                    │  │                │  │  • 10     │ │
                    │  │  [GitHub       │  │  • Items  │ │
                    │  │   styled]      │  │           │ │
                    │  │                │  │ [Links to │ │
                    │  │                │  │  GitHub]  │ │
                    │  └────────────────┘  └───────────┘ │
                    └──────────────────────────────────────┘
```

---

## 🎮 Easter Eggs Map

```
┌─────────────────────────────────────────────────────┐
│            KEYBOARD SHORTCUTS                        │
├─────────────────────────────────────────────────────┤
│                                                      │
│  Press 'B'                                          │
│  ┌──────────────────────────────────────┐          │
│  │  💥 BAZINGA MODE                     │          │
│  │  • Flash screen                      │          │
│  │  • Color inversion                   │          │
│  │  • Auto-dismiss 2s                   │          │
│  └──────────────────────────────────────┘          │
│                                                      │
│  Press 'Shift + R'                                  │
│  ┌──────────────────────────────────────┐          │
│  │  🔭 RAJ'S OBSERVATORY                │          │
│  │  • Random astronomy quote            │          │
│  │  • Telescope animation               │          │
│  │  • Auto-dismiss 5s                   │          │
│  └──────────────────────────────────────┘          │
│                                                      │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│            CLICK INTERACTIONS                        │
├─────────────────────────────────────────────────────┤
│                                                      │
│  Click Your Name (Hero) 3× Fast                    │
│  ┌──────────────────────────────────────┐          │
│  │  🚪 KNOCK SEQUENCE                   │          │
│  │  • Full-screen modal                 │          │
│  │  • "Knock, knock, knock... Penny!"   │          │
│  │  • Repeats 3 times                   │          │
│  │  • Auto-dismiss 5s                   │          │
│  └──────────────────────────────────────┘          │
│                                                      │
│  Click Whiteboard Button (Bottom-Right)             │
│  ┌──────────────────────────────────────┐          │
│  │  ✏️ DRAWING CANVAS                   │          │
│  │  • 4 color choices                   │          │
│  │  • Free drawing                      │          │
│  │  • Clear button                      │          │
│  └──────────────────────────────────────┘          │
│                                                      │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│            AUTO ANIMATIONS                           │
├─────────────────────────────────────────────────────┤
│                                                      │
│  • Sheldon quotes rotate every 10 seconds           │
│  • Cursor particle trail follows mouse              │
│  • 3D atom continuously rotates (top-right)         │
│  • Floating equation symbols in background          │
│  • Card hover effects throughout                    │
│                                                      │
└─────────────────────────────────────────────────────┘
```

---

## 🔗 API Data Flow

```
┌──────────────────────────────────────────────────────────┐
│                 GITHUB API INTEGRATION                    │
└──────────────────────────────────────────────────────────┘

┌─────────────┐
│  .env.local │  ← Your credentials
└──────┬──────┘
       │
       ▼
┌─────────────────────────────┐
│  lib/github.js              │
│                             │
│  ┌─────────────────────────┤
│  │ fetchContributionCalendar() │  → GraphQL API
│  │ fetchPinnedRepos()          │  → GraphQL API
│  │ fetchRepoReadme()           │  → Raw GitHub
│  │ fetchRepoCommits()          │  → REST API
│  │ timeAgo()                   │  → Utility
│  └─────────────────────────┤
└──────┬──────────────────────┘
       │
       ├─────────────────────┐
       │                     │
       ▼                     ▼
┌─────────────┐      ┌──────────────┐
│ Home Page   │      │ /projects    │
│             │      │              │
│ • Heatmap   │      │ • Repo cards │
└─────────────┘      └──────┬───────┘
                            │
                            ▼
                     ┌──────────────────┐
                     │ /project/[repo]  │
                     │                  │
                     │ • README         │
                     │ • Commits        │
                     └──────────────────┘

Cache: 1 hour (revalidate: 3600)
Rendering: Server-Side (SSR)
```

---

## 📁 File Organization

```
big-bang-portfolio/
│
├── 📄 pages/
│   ├── index.js              # Home (SSR with GitHub data)
│   ├── welcome.js            # Door scene ✨ NEW
│   ├── projects.js           # Repo grid ✨ NEW
│   ├── 404.js                # String Theory 404 ✨ UPDATED
│   ├── _app.js               # Font setup + layout
│   └── project/[owner]/[repo].js  # Dynamic details ✨ NEW
│
├── 🧩 components/
│   ├── WhiteboardEquation.js # Random math ✨ NEW
│   ├── GitHubHeatmap.js      # Contributions ✨ NEW
│   ├── RajQuote.js           # Shift+R ✨ NEW
│   ├── Contact.js            # Roommate Agreement ✨ UPDATED
│   ├── Hero.js
│   ├── Experiments.js
│   ├── SkillsCast.js
│   ├── AboutApartment.js
│   ├── Publications.js
│   ├── BazingaMode.js
│   ├── KnockKnock.js
│   ├── SheldonQuote.js
│   ├── Whiteboard.js
│   ├── AtomOrbit.js
│   ├── CursorTrail.js
│   ├── EquationBackground.js
│   └── NavBar.js
│
├── 🛠️ lib/
│   └── github.js             # API utilities ✨ NEW
│
├── 📊 data/
│   └── projects.json         # Legacy project data
│
├── 🎨 styles/
│   └── globals.css
│
├── 📚 Documentation/
│   ├── README.md             # Overview ✨ UPDATED
│   ├── SETUP.md              # Setup guide ✨ NEW
│   ├── IMPLEMENTATION_SUMMARY.md ✨ NEW
│   ├── QUICK_START.md        ✨ NEW
│   ├── FEATURE_MAP.md        ✨ NEW (this file)
│   └── FEATURES.md           # Original features
│
└── ⚙️ Config/
    ├── .env.example          ✨ NEW
    ├── .env.local            (create this)
    ├── package.json
    ├── tailwind.config.js
    ├── next.config.js
    └── jsconfig.json
```

---

## 🎨 Component Dependencies

```
WhiteboardEquation
├── framer-motion
├── useState, useEffect
└── Gloria Hallelujah font

GitHubHeatmap
├── framer-motion
├── GitHub GraphQL data
└── Tooltip on hover

RajQuote
├── framer-motion
├── useState, useEffect
└── Keyboard event listener

Contact (Enhanced)
├── framer-motion
├── useState (form state)
└── Form validation

Projects Page
├── framer-motion
├── fetchPinnedRepos()
├── timeAgo()
└── Next.js SSR

Project Detail
├── react-markdown
├── remark-gfm
├── github-markdown-css
├── fetchRepoReadme()
└── fetchRepoCommits()
```

---

## 🎯 Data Flow Summary

```
User Visits → Check .env.local
                    │
        ┌───────────┴────────────┐
        │                        │
    Token Exists           Token Missing
        │                        │
        ▼                        ▼
 Call GitHub API        Show Fallback UI
        │
        ├── Home → fetch contributions → render heatmap
        ├── /projects → fetch repos → render cards
        └── /project/[repo] → fetch README + commits → render detail
```

---

## 🚀 Quick Navigation

**Want to modify...**

- **Random Equation:** → [components/WhiteboardEquation.js](components/WhiteboardEquation.js)
- **Heatmap:** → [components/GitHubHeatmap.js](components/GitHubHeatmap.js)
- **Contact Form:** → [components/Contact.js](components/Contact.js)
- **Door Scene:** → [pages/welcome.js](pages/welcome.js)
- **Projects Grid:** → [pages/projects.js](pages/projects.js)
- **Project Details:** → [pages/project/[owner]/[repo].js](pages/project/[owner]/[repo].js)
- **GitHub API:** → [lib/github.js](lib/github.js)
- **Easter Eggs:**
  - Bazinga (B key): [components/BazingaMode.js](components/BazingaMode.js)
  - Raj (Shift+R): [components/RajQuote.js](components/RajQuote.js)
  - Knock (3× click): [components/KnockKnock.js](components/KnockKnock.js)

---

## 📖 Related Docs

- **Overview:** [README.md](README.md)
- **Setup Guide:** [SETUP.md](SETUP.md)
- **Implementation:** [IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md)
- **Quick Start:** [QUICK_START.md](QUICK_START.md)

---

**"The universe is vast and complex, but your portfolio is well-organized!"** 🌌🚀
