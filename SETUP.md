# 🚀 Big Bang Portfolio — Setup Guide

This guide will help you set up your Big Bang Theory-themed portfolio with all the new features including GitHub integration, interactive elements, and Easter eggs.

---

## 📋 Prerequisites

- **Node.js** 18+ installed
- **npm** or **yarn**
- **GitHub Personal Access Token** (for API features)

---

## 🛠️ Installation Steps

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- Next.js 14
- React 18
- Framer Motion (animations)
- React Markdown (README rendering)
- Three.js & React Three Fiber (3D effects)
- Canvas Confetti (optional effects)

### 2. Configure GitHub Integration

#### Create GitHub Personal Access Token

1. Go to [GitHub Settings → Developer settings → Personal access tokens → Tokens (classic)](https://github.com/settings/tokens)
2. Click "Generate new token (classic)"
3. Give it a descriptive name: "Portfolio API Token"
4. Select the following scopes:
   - ✅ `repo` (Full control of private repositories)
   - ✅ `user` (Update ALL user data)
   - ✅ `read:org` (Read org and team membership)
5. Click "Generate token"
6. **Copy the token immediately** (you won't be able to see it again!)

#### Create Environment Variables File

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your credentials:

```bash
GITHUB_TOKEN=ghp_your_actual_token_here
GITHUB_USERNAME=jahnavikedia
```

**Important:**
- Never commit `.env.local` to Git
- The `.env.example` file is just a template
- Replace `ghp_your_actual_token_here` with your real GitHub token
- Replace `jahnavikedia` with your GitHub username

---

## 🎨 Customization

### Update Your Information

1. **Projects Data** (Optional - now using live GitHub data)
   - File: `data/projects.json`
   - This is now supplementary; main projects are fetched from GitHub

2. **Skills/Cast**
   - File: `components/SkillsCast.js`
   - Map your tech stack to BBT characters

3. **About Me**
   - File: `components/AboutApartment.js`
   - Update your bio and achievements

4. **Publications**
   - File: `components/Publications.js`
   - Add your papers, talks, or awards

5. **Resume PDF**
   - Place your resume at: `public/assets/JahnaviKedia_Resume.pdf`
   - Or update the path in the NavBar component

---

## 🧪 Testing the Features

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Feature Checklist

Test all these features:

#### 🚪 Door Scene
- [ ] Navigate to `/welcome`
- [ ] Click the door 3 times
- [ ] Hear/see "Knock, knock, Penny" messages
- [ ] Watch door open animation
- [ ] Auto-redirect to `/projects`

#### 🧮 Whiteboard Equation
- [ ] See random equation on home page
- [ ] Random caption displays below equation
- [ ] Equation changes on each page refresh
- [ ] Handwriting font (Gloria Hallelujah) displays correctly

#### 🟩 GitHub Heatmap
- [ ] Contribution calendar displays (if token configured)
- [ ] 52 weeks × 7 days grid visible
- [ ] Hover shows contribution count
- [ ] Green color intensity based on activity
- [ ] Shows total contributions count

#### 🧩 Projects Page (`/projects`)
- [ ] Navigate to `/projects`
- [ ] See your pinned repositories
- [ ] Language colors display correctly
- [ ] Stars and forks show up
- [ ] "Last updated X days ago" works
- [ ] Click "Details" to view project page

#### 📖 Project Details (`/project/[owner]/[repo]`)
- [ ] README renders with GitHub styling
- [ ] Latest 10 commits display
- [ ] Commit links work
- [ ] Markdown formatting looks good

#### 📜 Contact Form
- [ ] All 3 checkboxes required
- [ ] Form validates before submit
- [ ] Alert appears on successful submit
- [ ] Form resets after submission
- [ ] Roommate Agreement text displays

#### 🎯 Easter Eggs
- [ ] Press `B` → Bazinga mode activates
- [ ] Press `Shift + R` → Raj quote appears
- [ ] Click your name 3 times fast → Knock-knock sequence
- [ ] Sheldon quotes rotate every 10 seconds
- [ ] Cursor particle trail follows mouse
- [ ] 3D atom rotates (desktop only)
- [ ] Whiteboard button opens drawing canvas

#### 🌌 404 Page
- [ ] Visit `/test` or any invalid URL
- [ ] See "String Theory dimension" message
- [ ] Floating mathematical symbols animate
- [ ] Two action buttons appear
- [ ] Design matches theme

---

## 🔧 Troubleshooting

### GitHub API Not Working

**Issue:** Contribution heatmap or projects not showing

**Solutions:**
1. Check your `.env.local` file exists and has correct values
2. Verify your GitHub token has the right scopes
3. Restart the dev server after adding `.env.local`
4. Check browser console for errors
5. Ensure your GitHub username is correct

**Test your token:**
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" https://api.github.com/user
```

### Font Not Loading

**Issue:** Gloria Hallelujah font not displaying

**Solution:**
- The font is loaded via Next.js Google Fonts
- Clear your browser cache
- Check network tab for font loading errors
- Ensure you're connected to the internet

### Build Errors

**Issue:** `npm run build` fails

**Common fixes:**
```bash
# Clear cache and reinstall
rm -rf .next node_modules
npm install
npm run build
```

### Three.js SSR Errors

**Issue:** 3D atom causing errors

**Solution:**
- The `AtomOrbit` component is already loaded with `ssr: false`
- If errors persist, check browser console
- Three.js only runs client-side (not during SSR)

---

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables:
   - `GITHUB_TOKEN` = your token
   - `GITHUB_USERNAME` = your username
5. Deploy!

**Important:** Add environment variables in Vercel dashboard under Settings → Environment Variables

### Deploy to Other Platforms

For Netlify, Railway, or other hosts:
1. Ensure they support Next.js
2. Add environment variables in their dashboard
3. Set build command: `npm run build`
4. Set start command: `npm start`

---

## 📚 Documentation

### Component Structure

```
components/
├── AboutApartment.js      # About section
├── AtomOrbit.js           # 3D atom animation
├── BazingaMode.js         # Press B easter egg
├── Contact.js             # Contact form with Roommate Agreement
├── CursorTrail.js         # Mouse particle effect
├── EquationBackground.js  # Math symbols background
├── Experiments.js         # Projects grid (legacy)
├── GitHubHeatmap.js       # Contribution calendar ✨ NEW
├── Hero.js                # Landing section
├── KnockKnock.js          # Click 3x easter egg
├── NavBar.js              # Navigation
├── Publications.js        # Papers/awards
├── RajQuote.js            # Shift+R easter egg ✨ NEW
├── SheldonQuote.js        # Rotating quotes
├── SkillsCast.js          # Tech stack
├── Whiteboard.js          # Drawing canvas
└── WhiteboardEquation.js  # Random equation generator ✨ NEW

pages/
├── index.js               # Home page (updated)
├── projects.js            # Projects page ✨ NEW
├── welcome.js             # Door scene ✨ NEW
├── 404.js                 # Custom error page (updated)
└── project/
    └── [owner]/
        └── [repo].js      # Dynamic project details ✨ NEW

lib/
└── github.js              # GitHub API utilities ✨ NEW
```

### API Routes (Optional Future Addition)

You can add `/pages/api/contact.js` to handle form submissions with:
- Email services (Resend, SendGrid, AWS SES)
- Database storage (Supabase, MongoDB)
- Webhooks (Slack, Discord)

---

## 🎯 Next Steps

### Enhancements You Can Add

1. **Sound Effects**
   - Install `howler.js`
   - Add knock sound to door scene
   - Add "Bazinga!" voice clip

2. **Analytics**
   - Add Google Analytics
   - Track easter egg usage
   - Monitor page views

3. **Blog Section**
   - Add MDX support
   - Create `/blog` page
   - Write technical articles

4. **Dark/Light Theme Toggle**
   - Extend Bazinga mode
   - Add persistent theme storage
   - Create theme variants

5. **Contact Form Backend**
   - Create API route in `/pages/api/contact.js`
   - Integrate email service
   - Add spam protection

---

## 📖 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Framer Motion API](https://www.framer.com/motion/)
- [GitHub GraphQL Explorer](https://docs.github.com/en/graphql/overview/explorer)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)

---

## 🆘 Support

If you encounter issues:

1. Check the troubleshooting section above
2. Review the console for errors
3. Verify all environment variables are set
4. Ensure dependencies are installed correctly
5. Try clearing `.next` cache and rebuilding

---

## 🎉 You're All Set!

Your Big Bang Portfolio is ready to showcase your work with style, humor, and a touch of theoretical physics!

**Remember:**
- Configure your GitHub token for live data
- Customize your content
- Test all easter eggs
- Deploy to share with the world

*"In the immortal words of Sheldon Cooper: 'Scissors cuts paper, paper covers rock, rock crushes lizard, lizard poisons Spock, Spock smashes scissors, scissors decapitates lizard, lizard eats paper, paper disproves Spock, Spock vaporizes rock, and as it always has, rock crushes scissors.'"*

Happy coding! 💥🚀
