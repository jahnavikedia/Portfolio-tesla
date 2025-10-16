# Deploy Your Portfolio to Vercel (Tesla Version)

This guide will help you deploy your portfolio so when anyone accesses your link, they go directly to the home page.

## Prerequisites
- GitHub account
- Vercel account (free) - Sign up at https://vercel.com using your GitHub account

## Step-by-Step Deployment

### Step 1: Initialize Git Repository

```bash
cd /Users/jahnavikedia/Downloads/big-bang-portfolio-starter

# Initialize git
git init

# Add all files
git add .

# Create initial commit
git commit -m "Portfolio for Tesla - Updated with professional experience"
```

### Step 2: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `portfolio` (or `jahnavi-portfolio`)
3. Make it **Public** (so recruiters can see it)
4. Do **NOT** initialize with README (we already have one)
5. Click "Create repository"

### Step 3: Push to GitHub

After creating the repo, GitHub will show you commands. Run these:

```bash
# Add your GitHub repo as remote
git remote add origin https://github.com/jahnavikedia/portfolio.git

# Push your code
git branch -M main
git push -u origin main
```

**If you get an authentication error**, you need to:
- Use a Personal Access Token instead of password
- Or use GitHub CLI: `gh auth login`

### Step 4: Deploy to Vercel

#### Option A: Using Vercel Dashboard (Easiest)

1. Go to https://vercel.com/new
2. Click "Import Project"
3. Click "Import Git Repository"
4. Select your GitHub repository (`jahnavikedia/portfolio`)
5. Configure Project:
   - **Framework Preset**: Next.js (should auto-detect)
   - **Root Directory**: `./`
   - **Build Command**: `npm run build` (auto-filled)
   - **Output Directory**: `.next` (auto-filled)
   - **Install Command**: `npm install` (auto-filled)

6. **Add Environment Variables**:
   Click "Environment Variables" and add:
   - Name: `GITHUB_TOKEN`
   - Value: Your GitHub token from https://github.com/settings/tokens
   - Name: `GITHUB_USERNAME`
   - Value: `jahnavikedia`

7. Click **"Deploy"**

8. Wait 2-3 minutes for deployment to complete

9. **Your site is live!** 🎉
   - Vercel will give you a URL like: `https://portfolio-xxxx.vercel.app`
   - It will automatically redirect to `/home` page

#### Option B: Using Vercel CLI (Alternative)

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No
# - Project name? jahnavi-portfolio
# - Directory? ./
# - Override settings? No

# Add environment variables
vercel env add GITHUB_TOKEN
# Paste your token

vercel env add GITHUB_USERNAME
# Type: jahnavikedia

# Deploy to production
vercel --prod
```

### Step 5: Verify Deployment

1. Open your deployed URL
2. It should automatically redirect to the `/home` page (not show door-knock animation)
3. Test all sections:
   - ✅ Hero shows professional tagline
   - ✅ About section has your experience
   - ✅ Career Episodes show UST and SJSU roles
   - ✅ Projects display your actual work
   - ✅ Skills show your tech stack
   - ✅ GitHub heatmap loads
   - ✅ Contact form works

### Step 6: Get Your GitHub Token

If you don't have a GitHub token yet:

1. Go to https://github.com/settings/tokens
2. Click "Generate new token" → "Generate new token (classic)"
3. Note: `Portfolio GitHub API Access`
4. Select scopes:
   - ✅ `repo` (all)
   - ✅ `user` (all)
   - ✅ `read:org`
5. Click "Generate token"
6. **Copy the token immediately** (you won't see it again!)
7. Add it to Vercel environment variables

### Step 7: Custom Domain (Optional)

If you want a custom domain like `jahnavikedia.com`:

1. In Vercel dashboard → Your project → Settings → Domains
2. Add your domain
3. Update your domain's DNS settings (Vercel will show you what to add)
4. Wait for DNS propagation (5-60 minutes)

## What Happens After Deployment

### Automatic Deployments
- Every push to `main` branch triggers automatic deployment
- Changes appear live in ~2 minutes
- No need to manually redeploy

### URL Structure
- Main URL: `https://your-project.vercel.app` → redirects to `/home`
- Direct access: `https://your-project.vercel.app/home`
- Experience page: `https://your-project.vercel.app/experience`
- Projects page: `https://your-project.vercel.app/projects`

### For Tesla Application
Share this deployed URL with Tesla recruiters:
- In your resume
- In your cover letter
- In application forms
- On LinkedIn

## Troubleshooting

### Build Fails
```bash
# Test build locally first
npm run build

# If it works locally but fails on Vercel:
# - Check Node.js version in package.json
# - Ensure all dependencies are in package.json (not package-lock.json only)
```

### Environment Variables Not Working
- Redeploy after adding env vars
- Check variable names are exact (case-sensitive)
- Verify GitHub token has correct scopes

### GitHub API Rate Limit
- Make sure `GITHUB_TOKEN` is set correctly
- Without token, you'll hit rate limits quickly

### Site Shows Door-Knock Animation
- This means the redirect in `pages/index.js` isn't working
- Check that you committed the latest changes
- Try clearing Vercel cache and redeploying

## Quick Commands Summary

```bash
# One-time setup
git init
git add .
git commit -m "Portfolio for Tesla application"
git remote add origin https://github.com/jahnavikedia/portfolio.git
git push -u origin main

# Then deploy via Vercel dashboard at vercel.com/new

# For updates later:
git add .
git commit -m "Update content"
git push
# Vercel auto-deploys!
```

## Alternative: Deploy to Netlify

If you prefer Netlify over Vercel:

1. Go to https://app.netlify.com/start
2. Connect GitHub account
3. Select your repository
4. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
5. Add environment variables in Site settings
6. Deploy!

## Need Help?

- Vercel Docs: https://vercel.com/docs
- Next.js Deployment: https://nextjs.org/docs/deployment
- Vercel Support: https://vercel.com/support

---

**Ready to impress Tesla! 🚗⚡**

Your portfolio will be live at a public URL that you can share with anyone!
