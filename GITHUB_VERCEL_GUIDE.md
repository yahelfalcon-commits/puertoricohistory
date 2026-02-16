# GitHub + Vercel Deployment Guide

This guide walks you through pushing your project to GitHub and connecting it to Vercel for automatic deployments.

---

## Step 1: Create a GitHub Repository

### Option A: Using GitHub Website

1. Go to [github.com](https://github.com) and sign in
2. Click the **+** icon (top right) → **New repository**
3. Fill in the details:
   - **Repository name**: `puerto-rico-history` (or your preferred name)
   - **Description**: Interactive educational website about Puerto Rico's history
   - **Visibility**: Public (recommended for open source) or Private
   - **Initialize with**: ✅ Add a README (optional)
4. Click **Create repository**

### Option B: Using GitHub CLI

```bash
# Install GitHub CLI if you don't have it
# macOS: brew install gh
# Windows: winget install --id GitHub.cli
# Linux: see https://github.com/cli/cli/blob/trunk/docs/install_linux.md

# Login to GitHub
github auth login

# Create repository
github repo create puerto-rico-history --public --description "Interactive educational website about Puerto Rico's history"
```

---

## Step 2: Initialize Git and Push Your Code

### From Your Project Directory

```bash
# Navigate to your project
cd /mnt/okcomputer/output/app

# Initialize Git (if not already done)
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Puerto Rico History educational website"

# Add your GitHub repository as remote
# Replace YOUR_USERNAME with your GitHub username
git remote add origin https://github.com/YOUR_USERNAME/puerto-rico-history.git

# Push to GitHub
git push -u origin main

# If your default branch is 'master' instead of 'main':
# git push -u origin master
```

### Verify on GitHub

Go to `https://github.com/YOUR_USERNAME/puerto-rico-history` - you should see all your files!

---

## Step 3: Connect to Vercel

### Option A: Vercel Dashboard (Recommended)

1. Go to [vercel.com](https://vercel.com) and sign in (use GitHub login)
2. Click **Add New...** → **Project**
3. Under **Import Git Repository**, find `puerto-rico-history`
4. Click **Import**
5. Configure project:
   - **Framework Preset**: Vite
   - **Root Directory**: `./` (or `./app` if your code is in a subfolder)
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
6. Click **Deploy**

Vercel will build and deploy your site automatically!

### Option B: Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Login to Vercel (opens browser)
vercel login

# Deploy from project directory
cd /mnt/okcomputer/output/app
vercel

# Follow prompts:
# ? Set up and deploy "~/puerto-rico-history"? [Y/n] Y
# ? Which scope do you want to deploy to? [your-username]
# ? Link to existing project? [y/N] n
# ? What's your project name? [puerto-rico-history]
# ? In which directory is your code located? ./
# Auto-detected Project Settings:
# - Framework Preset: Vite
# - Build Command: npm run build
# - Output Directory: dist
# ? Want to modify these settings? [y/N] n

# For production deployment
vercel --prod
```

---

## Step 4: Configure Environment Variables

### In Vercel Dashboard

1. Go to your project on Vercel
2. Click **Settings** → **Environment Variables**
3. Add each variable from your `.env` file:

| Name | Value |
|------|-------|
| `VITE_ADSENSE_CLIENT` | `ca-pub-XXXXXXXXXXXXXXXX` |
| `VITE_ADSENSE_HEADER_SLOT` | `XXXXXXXXXX` |
| `VITE_ADSENSE_SIDEBAR_SLOT` | `XXXXXXXXXX` |
| `VITE_ADSENSE_FOOTER_SLOT` | `XXXXXXXXXX` |
| `VITE_GA_ID` | `G-XXXXXXXXXX` |

4. Click **Save**
5. Redeploy: Go to **Deployments** → Click the three dots → **Redeploy**

### Using Vercel CLI

```bash
vercel env add VITE_ADSENSE_CLIENT
# Enter value when prompted

vercel env add VITE_ADSENSE_HEADER_SLOT
# Enter value when prompted

# Repeat for all variables

# Redeploy
vercel --prod
```

---

## Step 5: Add Custom Domain

### In Vercel Dashboard

1. Go to your project → **Settings** → **Domains**
2. Enter your domain: `puertoricohistory.org`
3. Click **Add**
4. Vercel will show DNS records to configure

### Configure DNS at Your Registrar

**For Namecheap:**
1. Go to Domain List → Manage
2. Go to **Advanced DNS** tab
3. Add records:
   ```
   Type: A Record | Host: @ | Value: 76.76.21.21
   Type: CNAME Record | Host: www | Value: cname.vercel-dns.com
   ```

**For Cloudflare:**
1. Go to DNS → Records
2. Add:
   ```
   Type: A | Name: @ | Content: 76.76.21.21 | Proxy status: DNS only
   Type: CNAME | Name: www | Content: cname.vercel-dns.com | Proxy status: DNS only
   ```

**For Google Domains (now Squarespace):**
1. Go to DNS → Custom resource records
2. Add:
   ```
   @ A 76.76.21.21
   www CNAME cname.vercel-dns.com
   ```

### Wait for DNS Propagation

- Usually takes 5 minutes to 24 hours
- You can check at [whatsmydns.net](https://whatsmydns.net)
- Vercel dashboard will show ✅ when configured correctly

---

## Step 6: Automatic Deployments

Once connected, every push to GitHub automatically deploys!

```bash
# Make changes to your code
nano src/data/events.ts

# Commit and push
git add .
git commit -m "Added new historical event"
git push

# Vercel automatically builds and deploys!
# Check your Vercel dashboard for the new deployment
```

---

## Project Structure for GitHub

Your repository should look like this:

```
puerto-rico-history/
├── .env.example          # Template for environment variables
├── .gitignore           # Files to ignore
├── index.html           # Entry HTML file
├── package.json         # Dependencies
├── README.md            # Project documentation
├── SETUP_GUIDE.md       # Setup instructions
├── tsconfig.json        # TypeScript config
├── vite.config.ts       # Vite config
├── public/              # Static assets
│   └── images/
├── src/
│   ├── app/             # Page components
│   ├── components/      # Reusable components
│   ├── data/            # Content data
│   ├── types/           # TypeScript types
│   ├── App.tsx          # Main app
│   ├── main.tsx         # Entry point
│   └── index.css        # Global styles
└── dist/                # Build output (gitignored)
```

---

## .gitignore File

Make sure your `.gitignore` includes:

```gitignore
# Dependencies
node_modules/
.pnp
.pnp.js

# Build output
dist/
dist-ssr/
*.local

# Environment variables
.env
.env.local
.env.*.local

# Editor
.vscode/*
!.vscode/extensions.json
.idea/
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?

# OS
.DS_Store
Thumbs.db

# Logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*

# Testing
coverage/
```

---

## Useful Git Commands

```bash
# Check status
git status

# See what files changed
git diff

# Add specific file
git add src/data/events.ts

# Commit with message
git commit -m "Added Hurricane Maria event details"

# Push to GitHub
git push

# Pull latest changes (if working on multiple devices)
git pull

# View commit history
git log --oneline

# Create new branch
git checkout -b feature/new-quiz

# Switch branches
git checkout main

# Merge branch
git merge feature/new-quiz
```

---

## Troubleshooting

### "Repository not found" error
```bash
# Check your remote URL
git remote -v

# Fix if wrong
git remote set-url origin https://github.com/YOUR_USERNAME/puerto-rico-history.git
```

### "Permission denied" error
```bash
# Use HTTPS with personal access token
# Or set up SSH: https://docs.github.com/en/authentication/connecting-to-github-with-ssh
```

### Vercel build fails
1. Check **Build & Development Settings** in Vercel project settings
2. Make sure:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`

### Environment variables not working
1. Check they're spelled correctly (case-sensitive)
2. Must start with `VITE_` to be accessible in client code
3. Redeploy after adding variables

---

## Next Steps After Deployment

1. ✅ Test all pages load correctly
2. ✅ Verify mobile responsiveness
3. ✅ Check all citations display properly
4. ✅ Test quiz functionality
5. ✅ Submit sitemap to Google Search Console
6. ✅ Set up Google Analytics
7. ✅ Apply for Google AdSense
8. ✅ Create social media accounts

---

## Resources

- [GitHub Docs](https://docs.github.com)
- [Vercel Docs](https://vercel.com/docs)
- [Git Cheat Sheet](https://education.github.com/git-cheat-sheet-education.pdf)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)

---

Need help? Contact: contact@puertoricohistory.org
