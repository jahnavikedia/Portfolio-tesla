# Deployment Guide for Jahnavi's Portfolio

This guide will help you deploy your portfolio to production using Vercel (recommended for Next.js apps).

## Prerequisites

- GitHub account
- Vercel account (sign up at [vercel.com](https://vercel.com) using your GitHub account)

## Deployment Steps

### Option 1: Deploy with Vercel (Recommended)

1. **Push your code to GitHub**
   ```bash
   cd /Users/jahnavikedia/Downloads/big-bang-portfolio-starter
   git init
   git add .
   git commit -m "Initial commit: Portfolio for Tesla application"
   git branch -M main
   git remote add origin https://github.com/jahnavikedia/portfolio.git
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Click "Import Project"
   - Select your GitHub repository
   - Configure project:
     - Framework Preset: **Next.js**
     - Root Directory: `./`
     - Build Command: `npm run build`
     - Output Directory: `.next`

3. **Add Environment Variables**
   In Vercel project settings, add these environment variables:
   - `GITHUB_TOKEN`: Your GitHub personal access token
   - `GITHUB_USERNAME`: `jahnavikedia`

   To get your GitHub token:
   - Go to https://github.com/settings/tokens
   - Generate new token (classic)
   - Select scopes: `repo`, `user`, `read:org`
   - Copy the token and paste it in Vercel

4. **Deploy**
   - Click "Deploy"
   - Wait for deployment to complete
   - Your site will be live at `https://your-project-name.vercel.app`

5. **Custom Domain (Optional)**
   - In Vercel project settings → Domains
   - Add your custom domain (e.g., `jahnavikedia.com`)
   - Follow DNS configuration instructions

### Option 2: Deploy with Netlify

1. **Push code to GitHub** (same as above)

2. **Deploy to Netlify**
   - Go to [app.netlify.com](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect to GitHub and select your repository
   - Configure build settings:
     - Build command: `npm run build`
     - Publish directory: `.next`

3. **Add Environment Variables**
   - Go to Site settings → Environment variables
   - Add `GITHUB_TOKEN` and `GITHUB_USERNAME`

4. **Deploy**
   - Click "Deploy site"
   - Your site will be live at `https://your-site-name.netlify.app`

### Option 3: Deploy with AWS Amplify

1. **Push code to GitHub** (same as above)

2. **Deploy with AWS Amplify**
   - Go to AWS Amplify Console
   - Click "New app" → "Host web app"
   - Connect your GitHub repository
   - Configure build settings (Amplify will auto-detect Next.js)
   - Add environment variables
   - Deploy

## Post-Deployment Checklist

- [ ] Visit your deployed site and test all pages
- [ ] Verify that the home page loads directly (no door knock animation)
- [ ] Check that all sections display your information correctly:
  - [ ] Hero section shows your role and tagline
  - [ ] About section has your professional summary
  - [ ] Career Episodes show UST and SJSU roles
  - [ ] Projects display Bookit, Payments Platform, and Log Analyzer
  - [ ] Skills section shows Go, Python, TypeScript, etc.
  - [ ] GitHub heatmap loads correctly
  - [ ] Contact form works
- [ ] Test on mobile devices
- [ ] Share the link with Tesla recruiters!

## Troubleshooting

### GitHub API Rate Limit
If you see "API rate limit exceeded":
- Make sure `GITHUB_TOKEN` environment variable is set correctly
- Verify the token has the required scopes

### Build Errors
If deployment fails:
- Check build logs in Vercel/Netlify dashboard
- Ensure all dependencies are in `package.json`
- Test `npm run build` locally first

### Environment Variables Not Working
- Make sure to redeploy after adding environment variables
- Check that variable names match exactly (case-sensitive)

## Continuous Deployment

Once connected to GitHub, any push to the `main` branch will automatically trigger a new deployment. This means:
- Edit files locally
- Commit and push to GitHub
- Site automatically updates in ~2 minutes

## Domain Setup for Tesla Application

When sharing with Tesla:
1. Use the Vercel/Netlify provided URL, or
2. Set up a custom domain like `jahnavikedia.com`
3. Include the link in your resume and application

## Support

If you encounter issues:
- Vercel Documentation: https://vercel.com/docs
- Netlify Documentation: https://docs.netlify.com
- Next.js Deployment Guide: https://nextjs.org/docs/deployment

Good luck with your Tesla application! 🚀
