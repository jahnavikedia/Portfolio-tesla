# 🚀 Quick Deploy Guide - 5 Minutes to Live Site

## Copy-Paste These Commands:

```bash
# Step 1: Navigate to project
cd /Users/jahnavikedia/Downloads/big-bang-portfolio-starter

# Step 2: Initialize Git
git init

# Step 3: Add all files
git add .

# Step 4: Create commit
git commit -m "Portfolio for Tesla - Professional version with resume-accurate content"

# Step 5: Create GitHub repo
# Go to: https://github.com/new
# - Repository name: portfolio
# - Public
# - Don't initialize with README
# - Click "Create repository"

# Step 6: Push to GitHub (replace USERNAME with your GitHub username)
git remote add origin https://github.com/jahnavikedia/portfolio.git
git branch -M main
git push -u origin main
```

**If you get authentication error:**
- Use Personal Access Token from https://github.com/settings/tokens
- Or run: `gh auth login` (if you have GitHub CLI)

## Deploy on Vercel (Web Interface):

1. **Go to**: https://vercel.com/new
2. **Login** with GitHub account
3. **Import** your repository (`jahnavikedia/portfolio`)
4. **Configure**:
   - Framework: Next.js (auto-detected)
   - Build Command: `npm run build`
   - Output Directory: `.next`
5. **Add Environment Variables**:
   - Click "Environment Variables"
   - Add: `GITHUB_TOKEN` = (get from https://github.com/settings/tokens)
   - Add: `GITHUB_USERNAME` = `jahnavikedia`
6. **Click "Deploy"**
7. **Wait 2-3 minutes** ⏱️
8. **Done!** 🎉 Your site is live!

## Your Live URL:
`https://your-project-name.vercel.app`

## Quick Test:
- Visit the URL → Should go to /home page
- Check /experience page
- Verify GitHub heatmap loads
- Test on mobile

## Share with Tesla:
✅ Add to resume
✅ Include in cover letter
✅ Share on LinkedIn
✅ Include in application form

---

**Need more help?** See `DEPLOY_TO_VERCEL.md` for detailed instructions.

**Want to restore fun version later?** See `BACKUP_ORIGINAL_CONTENT/RESTORATION_GUIDE.md`
