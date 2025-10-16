# 💥 Big Bang Portfolio — Next.js Starter

A playful, cinematic portfolio inspired by *The Big Bang Theory* featuring:
- 🚪 Interactive door knock scene
- 🧮 Random whiteboard equation generator
- 🟩 Live GitHub contribution heatmap
- 🧩 Dynamic project cards from GitHub API
- 📜 Roommate Agreement contact form
- 🎯 Hidden Easter eggs and animations

---

## ✨ New Features

### 🚀 Just Added
- **Door Scene** (`/welcome`) — Sheldon's iconic knock sequence
- **Live GitHub Integration** — Fetch pinned repos, README files, and commits
- **Contribution Heatmap** — 52-week activity calendar (Raj's Observatory)
- **Whiteboard Equations** — Randomly generated calculations with witty captions
- **Project Detail Pages** — Dynamic routes with rendered READMEs
- **Enhanced Contact Form** — Roommate Agreement checkboxes required
- **Shift+R Easter Egg** — Summon Raj's observatory quotes
- **Enhanced 404 Page** — String Theory dimension with animations

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure GitHub (Required for Live Features)

Create a `.env.local` file:
```bash
cp .env.example .env.local
```

Add your credentials to `.env.local`:
```env
GITHUB_TOKEN=ghp_your_token_here
GITHUB_USERNAME=jahnavikedia
```

**Get your GitHub token:** [GitHub Settings → Tokens](https://github.com/settings/tokens)
Required scopes: `repo`, `user`, `read:org`

### 3. Run Development Server
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

### 4. Build for Production
```bash
npm run build
npm start
```

---

## 🧱 Tech Stack

- **Framework:** Next.js 14.2.5
- **Styling:** TailwindCSS
- **Animations:** Framer Motion
- **3D Graphics:** React Three Fiber + Drei
- **Markdown:** React Markdown + GitHub styles
- **Fonts:** Next.js Font optimization (Comic Neue, Orbitron, Gloria Hallelujah)
- **APIs:** GitHub GraphQL API v4

---

## 🎮 Interactive Features & Easter Eggs

| Trigger | Effect |
|---------|--------|
| Visit `/welcome` | Door knock sequence → routes to projects |
| Press `B` | Bazinga mode activates with flash |
| Press `Shift + R` | Raj quote popup from observatory |
| Click name 3× fast | Knock-knock-knock Penny sequence |
| Hover cards | Glow effects and lift animations |
| Move mouse | Particle trail follows cursor |
| Wait 10 sec | Sheldon quote rotates |
| Click whiteboard | Drawing canvas opens |
| Visit invalid URL | Custom 404 String Theory page |

---

## 📁 Project Structure

```
big-bang-portfolio/
├── components/
│   ├── GitHubHeatmap.js       ✨ NEW — Contribution calendar
│   ├── WhiteboardEquation.js  ✨ NEW — Random equation generator
│   ├── RajQuote.js            ✨ NEW — Shift+R easter egg
│   ├── Contact.js             ✨ UPDATED — Roommate Agreement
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
│   └── ...
├── pages/
│   ├── index.js               ✨ UPDATED — Added heatmap & equation
│   ├── projects.js            ✨ NEW — GitHub pinned repos
│   ├── welcome.js             ✨ NEW — Door knock scene
│   ├── 404.js                 ✨ UPDATED — String Theory theme
│   └── project/[owner]/[repo].js  ✨ NEW — Dynamic project details
├── lib/
│   └── github.js              ✨ NEW — GitHub API utilities
├── data/
│   └── projects.json
├── .env.example               ✨ NEW
├── SETUP.md                   ✨ NEW — Detailed setup guide
└── README.md
```

---

## 🎨 Customization

### Update Your Information

1. **GitHub Integration** (for live data)
   - Set `GITHUB_TOKEN` and `GITHUB_USERNAME` in `.env.local`
   - Pin 6 repos on GitHub to showcase them

2. **Skills/Cast**
   - Edit `components/SkillsCast.js`
   - Map your tech stack to BBT characters

3. **About Me**
   - Edit `components/AboutApartment.js`
   - Update bio and achievements

4. **Publications**
   - Edit `components/Publications.js`
   - Add papers, talks, or awards

5. **Resume PDF**
   - Add to `public/assets/JahnaviKedia_Resume.pdf`

### Theming

Colors defined in `tailwind.config.js`:
- `bbtRed: #D62828`
- `bbtYellow: #FFB703`
- `bbtBlue: #023047`
- `bbtOffWhite: #F1FAEE`

Fonts:
- **Body:** Comic Neue (playful)
- **Headings:** Orbitron (sci-fi)
- **Handwriting:** Gloria Hallelujah (equations)

---

## 📖 Detailed Documentation

See [SETUP.md](./SETUP.md) for:
- Step-by-step configuration
- GitHub token setup
- Troubleshooting guide
- Feature testing checklist
- Deployment instructions
- Component documentation

---

## 🚀 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project on [vercel.com](https://vercel.com)
3. Add environment variables:
   - `GITHUB_TOKEN`
   - `GITHUB_USERNAME`
4. Deploy!

### Other Platforms

Works on any Next.js-compatible host:
- Netlify
- Railway
- AWS Amplify
- Render

**Remember:** Add environment variables in the platform's dashboard!

---

## 🧪 Testing Checklist

Before deploying, verify:

- [ ] GitHub heatmap displays (with token configured)
- [ ] Projects page shows pinned repos
- [ ] Project detail pages render READMEs
- [ ] Contact form validates Roommate Agreement
- [ ] Door scene works and redirects
- [ ] All easter eggs function (B, Shift+R, triple-click)
- [ ] 404 page displays correctly
- [ ] Whiteboard equation changes on refresh

---

## 🎯 What's Next?

### Future Enhancements

1. **Audio Integration**
   - Add knock-knock sound effects
   - Bazinga voice clip
   - Background theme music toggle

2. **Blog Section**
   - MDX support for technical articles
   - Category filtering
   - Reading time estimates

3. **Backend Integration**
   - Contact form email delivery
   - Analytics tracking
   - Comment system

4. **More Easter Eggs**
   - Soft Kitty lyrics on special key combo
   - Rock-Paper-Scissors-Lizard-Spock game
   - Periodic table of elements visualization

---

## 🆘 Troubleshooting

**GitHub data not showing?**
- Verify `.env.local` exists and has correct values
- Check token scopes include `repo`, `user`, `read:org`
- Restart dev server after adding environment variables

**Build errors?**
```bash
rm -rf .next node_modules
npm install
npm run build
```

**More help?** See [SETUP.md](./SETUP.md) troubleshooting section.

---

## 📚 Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Framer Motion API](https://www.framer.com/motion/)
- [GitHub GraphQL API](https://docs.github.com/en/graphql)
- [Tailwind CSS](https://tailwindcss.com/docs)

---

## 🌟 Credits

Inspired by **The Big Bang Theory** TV series.

Built with ❤️ for developers who appreciate science, humor, and well-structured code.

---

**"Bazinga!"** — Now go deploy your portfolio and amaze the world! 🚀💥
