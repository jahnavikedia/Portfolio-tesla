# ⚡ Quick Start Guide — Big Bang Portfolio

Get your portfolio running in 5 minutes!

---

## 🚀 Fast Track Setup

### Step 1: Install (30 seconds)
```bash
npm install
```

### Step 2: Configure GitHub (2 minutes)

**Create token:** https://github.com/settings/tokens

Required scopes: ✅ `repo` ✅ `user` ✅ `read:org`

**Create `.env.local` file:**
```bash
cp .env.example .env.local
```

**Edit `.env.local`:**
```env
GITHUB_TOKEN=ghp_paste_your_token_here
GITHUB_USERNAME=your_github_username
```

### Step 3: Run (10 seconds)
```bash
npm run dev
```

Open: http://localhost:3000

---

## 🎯 Quick Feature Test

Try these right away:

1. **Press `B`** → Bazinga mode! 💥
2. **Press `Shift + R`** → Raj's observatory quote 🔭
3. **Visit `/welcome`** → Door knock scene 🚪
4. **Click your name 3× fast** → Knock-knock-Penny!
5. **Refresh page** → New random equation appears 🧮
6. **Scroll down** → See GitHub heatmap (if token set) 🟩
7. **Visit `/projects`** → Live GitHub repos 🧩
8. **Visit `/test`** → Custom 404 page 🌌

---

## 📝 Customization (5 minutes)

### 1. Update Personal Info

**About Me:** `components/AboutApartment.js`
```javascript
// Edit your bio and achievements
```

**Skills:** `components/SkillsCast.js`
```javascript
// Map your tech stack to BBT characters
```

**Publications:** `components/Publications.js`
```javascript
// Add your papers/awards
```

### 2. Pin Repos on GitHub

Go to your GitHub profile → Pin 6 repositories you want to showcase

### 3. Add Resume PDF

Add file: `public/assets/YourName_Resume.pdf`

---

## 🚀 Deploy (2 minutes)

### Vercel (Easiest)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add environment variables in dashboard:
# GITHUB_TOKEN
# GITHUB_USERNAME
```

**Or use Vercel dashboard:**
1. Connect your GitHub repo
2. Add environment variables
3. Deploy!

---

## 🆘 Troubleshooting

**Heatmap not showing?**
→ Check `.env.local` exists and token is correct

**Build errors?**
```bash
rm -rf .next node_modules
npm install
```

**More help?**
→ See [SETUP.md](SETUP.md)

---

## 📚 Full Documentation

- **[README.md](README.md)** — Overview & features
- **[SETUP.md](SETUP.md)** — Detailed setup guide
- **[IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md)** — What was built
- **[FEATURES.md](FEATURES.md)** — Feature walkthrough

---

## ✅ Pre-Deployment Checklist

- [ ] GitHub token configured
- [ ] Personal info updated
- [ ] 6 repos pinned on GitHub
- [ ] Resume PDF added
- [ ] Tested all Easter eggs
- [ ] Build succeeds (`npm run build`)
- [ ] Environment variables set in hosting platform

---

**You're ready! Go amaze the world! 🎉**

*"The need for speed is a fundamental aspect of modern web development."* — Sheldon Cooper (probably)
