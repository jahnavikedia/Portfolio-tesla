# 🚀 Big Bang Portfolio - Features Guide

## Overview
This is a Big Bang Theory-themed portfolio website with interactive Easter eggs, animations, and a professional yet playful design.

---

## 🎨 Visual Design

### **Typography**
- **Comic Neue** - Body text (playful, approachable)
- **Orbitron** - Headings (sci-fi, tech-inspired)
- Applied via Next.js Font optimization

### **Color Palette**
- **BBT Red** (#D62828) - Accent, energy
- **BBT Yellow** (#FFB703) - Primary highlights
- **BBT Blue** (#023047) - Professional depth
- **BBT Off-White** (#F1FAEE) - Contrast

### **Background**
- Radial gradient dark theme
- Equation patterns (E=mc², Schrödinger, Maxwell's equations, DNA helixes)
- Semi-transparent mathematical symbols throughout

---

## ⚡ Interactive Features

### **1. Bazinga Mode** 🎯
**Trigger:** Press `B` key anywhere on the page

**What happens:**
- Screen flashes with "BAZINGA!" in huge yellow text
- Color scheme temporarily shifts to comic book palette
- Background colors invert for dramatic effect
- Auto-dismisses after 2 seconds

**Location:** `components/BazingaMode.js`

---

### **2. Knock-Knock Sequence** 🚪
**Trigger:** Click your name (in the Hero section) **3 times** within 3 seconds

**What happens:**
- Full-screen modal appears
- Animated door emoji
- Sheldon's iconic "Knock, knock, knock... Penny?" sequence plays out
- Repeats 3 times with staggered animations
- Auto-dismisses after 5 seconds

**Location:** `components/KnockKnock.js`

---

### **3. Sheldon Quotes Generator** 🤓
**Always visible** at the bottom-right corner

**What it does:**
- Rotates through 8 classic Sheldon Cooper quotes
- Changes every 10 seconds
- Smooth fade-in/fade-out transitions
- Quotes include:
  - "I'm not crazy; my mother had me tested."
  - "I often forget other people have limitations."
  - And more!

**Location:** `components/SheldonQuote.js`

---

### **4. 3D Atom Orbit** ⚛️
**Always visible** in the top-right corner (desktop only)

**What it does:**
- 3D animated atom with orbiting electrons
- Built with React Three Fiber + Three.js
- Nucleus in BBT Yellow
- Electrons in BBT Red, Blue, and White
- Continuous rotation and orbit animation
- Auto-rotates slowly

**Location:** `components/AtomOrbit.js`

---

### **5. Cursor Atom Trail** ✨
**Always active** when moving the mouse

**What it does:**
- Particle trail follows your cursor
- Particles in BBT Yellow and Red
- Fade out naturally
- Canvas-based smooth animation
- Screen blend mode for glow effect

**Location:** `components/CursorTrail.js`

---

### **6. Whiteboard Simulator** ✏️
**Trigger:** Click the floating "Whiteboard" button (bottom-right)

**What it does:**
- Opens a full modal with a drawing canvas
- Choose from 4 colors (Black, Red, Blue, Yellow)
- Draw equations, sketches, or notes
- Clear button to reset
- Sheldon Cooper quote at the bottom
- Click outside to close

**Location:** `components/Whiteboard.js`

---

### **7. Custom 404 Page** 🌌
**Trigger:** Visit any non-existent route (e.g., `/test`)

**What it displays:**
- Huge "404" in yellow
- "You've entered the String Theory dimension"
- Joke: "This page exists in a parallel universe where the apartment is 4B, not 4A."
- Floating atom particles animation
- Link back to home

**Location:** `pages/404.js`

---

### **8. Opening Theme Animation** 💥
**Hero Section** - Auto-plays on page load

**What it does:**
- Explosive burst effect (red → yellow gradients)
- Staggered text animations
- Name pulsates
- Buttons glow on hover
- Smooth spring-based transitions

**Location:** `components/Hero.js`

---

## 📁 Section Breakdown

### **Experiments (Projects)**
- Lab study format: Hypothesis → Observation
- Tech stack listed as "variables"
- GitHub links
- Staggered card animations

### **Cast of Tech (Skills)**
- Each tech stack mapped to a BBT character
  - **Java** = Sheldon (precise)
  - **Kotlin** = Amy (analytical)
  - **AWS** = Howard (gadget master)
  - **PostgreSQL** = Leonard (dependable)
  - **React** = Penny (friendly)
  - **Datadog** = Raj (observant)

### **Apartment 4A (About)**
- Personal bio in BBT themed context
- Achievement bullets

### **Publications & Awards**
- Academic papers
- Awards styled as "Nobel moment"

### **Collaborate (Contact)**
- Contact form styled as a lab experiment proposal
- Fields: Principal Investigator, Contact, Research Proposal

---

## 🎮 Hidden Interactions Summary

| **Action**                          | **Result**                                    |
|-------------------------------------|-----------------------------------------------|
| Press `B`                           | Bazinga Mode activates                        |
| Click name 3 times                  | Knock-knock sequence plays                    |
| Hover over buttons                  | Glow effects appear                           |
| Move mouse                          | Cursor trail particles follow                 |
| Wait 10 seconds                     | Sheldon quote changes                         |
| Click "Whiteboard" button           | Drawing canvas opens                          |
| Visit invalid URL                   | Custom 404 page appears                       |

---

## 🛠️ Tech Stack

- **Framework:** Next.js 14.2.5
- **Styling:** Tailwind CSS + custom CSS
- **Animations:** Framer Motion
- **3D Graphics:** React Three Fiber + @react-three/drei
- **Fonts:** Next.js Font (Comic Neue, Orbitron)
- **Deployment:** Vercel

---

## 📦 Key Components

```
components/
├── AtomOrbit.js          # 3D atom animation
├── BazingaMode.js        # Press B easter egg
├── Contact.js            # Contact form
├── CursorTrail.js        # Mouse particle trail
├── EquationBackground.js # SVG math patterns
├── Experiments.js        # Projects grid
├── Hero.js               # Landing section
├── KnockKnock.js         # Click 3x easter egg
├── NavBar.js             # Sticky navigation
├── Publications.js       # Papers & awards
├── SheldonQuote.js       # Quote rotator
├── SkillsCast.js         # Tech = characters
├── AboutApartment.js     # Bio section
└── Whiteboard.js         # Drawing modal
```

---

## 🚀 Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🎯 Easter Egg Checklist

Try these to experience all the features:

- [ ] Press `B` to trigger Bazinga Mode
- [ ] Click your name 3 times fast
- [ ] Wait for Sheldon quotes to rotate
- [ ] Move your mouse to see the cursor trail
- [ ] Click the Whiteboard button and draw something
- [ ] Visit `/test` to see the 404 page
- [ ] Hover over all the buttons and cards
- [ ] Watch the 3D atom rotate (desktop)
- [ ] Scroll through all sections

---

## 📝 Customization Tips

### Update Your Info:
1. **Projects** → Edit `data/projects.json`
2. **Skills** → Edit `components/SkillsCast.js`
3. **About** → Edit `components/AboutApartment.js`
4. **Publications** → Edit `components/Publications.js`
5. **Resume PDF** → Add to `public/assets/YourName_Resume.pdf`

### Add More Quotes:
Edit the `quotes` array in `components/SheldonQuote.js`

### Change Colors:
Edit `tailwind.config.js` → `theme.extend.colors`

---

## 🌟 Credits

Inspired by **The Big Bang Theory** TV series.

Built with love for science, code, and nerdy humor.

---

**"Scissors cuts paper, paper covers rock, rock crushes lizard..."** 🦎
