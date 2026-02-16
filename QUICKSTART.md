# Quick Start Guide

Get your Puerto Rico History website live in 10 minutes!

---

## Option 1: Automated Setup (Recommended)

```bash
# Navigate to your project
cd /mnt/okcomputer/output/app

# Run the setup script
./setup-github.sh
```

Follow the prompts to:
1. Initialize Git
2. Add GitHub remote
3. Push to GitHub

---

## Option 2: Manual Setup

### Step 1: Create GitHub Repository

Go to [github.com/new](https://github.com/new) and create a repository:
- **Name**: `puerto-rico-history`
- **Visibility**: Public
- **Don't** initialize with README

### Step 2: Push Your Code

```bash
cd /mnt/okcomputer/output/app

git init
git add .
git commit -m "Initial commit"

git remote add origin https://github.com/YOUR_USERNAME/puerto-rico-history.git
git branch -M main
git push -u origin main
```

### Step 3: Deploy to Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Sign in with GitHub
3. Find and select `puerto-rico-history`
4. Click **Import**
5. Framework: **Vite** (auto-detected)
6. Click **Deploy**

🎉 Your site will be live in ~2 minutes!

---

## Custom Domain Setup

### 1. Buy a Domain

- [Namecheap](https://namecheap.com) (~$10/year)
- [Cloudflare](https://www.cloudflare.com/products/registrar/)

### 2. Add to Vercel

1. Vercel Dashboard → Your Project → Settings → Domains
2. Add: `puertoricohistory.org`
3. Copy the DNS records shown

### 3. Configure DNS

At your domain registrar, add:

```
Type: A     | Name: @   | Value: 76.76.21.21
Type: CNAME | Name: www | Value: cname.vercel-dns.com
```

### 4. Update Site Config

Edit `src/data/index.ts`:

```typescript
url: 'https://puertoricohistory.org',
```

Commit and push - Vercel will auto-deploy!

---

## Add Google AdSense

### 1. Sign Up

- [google.com/adsense](https://www.google.com/adsense)
- Apply with your domain
- Wait for approval (1-2 weeks)

### 2. Create Ad Units

In AdSense dashboard:
1. Ads → By ad unit → Create ad unit
2. Name: "Header Banner"
3. Size: Responsive
4. Copy the `data-ad-slot` number

### 3. Configure Environment Variables

In Vercel Dashboard:
1. Project → Settings → Environment Variables
2. Add:
   - `VITE_ADSENSE_CLIENT` = `ca-pub-XXXXXXXXXXXXXXXX`
   - `VITE_ADSENSE_HEADER_SLOT` = `XXXXXXXXXX`
   - `VITE_ADSENSE_SIDEBAR_SLOT` = `XXXXXXXXXX`
   - `VITE_ADSENSE_FOOTER_SLOT` = `XXXXXXXXXX`

3. Redeploy

---

## Common Commands

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build

# Git
git add .            # Stage all changes
git commit -m "msg"  # Commit
git push             # Push to GitHub

# Deployment (automatic on Vercel after push)
git push origin main
```

---

## File Structure to Know

| File | Purpose |
|------|---------|
| `src/data/events.ts` | Historical events |
| `src/data/citations.ts` | Source citations |
| `src/data/quizzes.ts` | Quiz questions |
| `src/data/glossary.ts` | Glossary terms |
| `src/data/index.ts` | Site config (domain, social) |
| `.env` | Secrets (don't commit!) |

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Build fails | Check `vite.config.ts`, ensure `dist` is output dir |
| 404 errors | Verify `vercel.json` or check routes |
| Ads not showing | Check `VITE_` prefix on env vars |
| Styles broken | Clear cache, check Tailwind config |

---

## Next Steps

- [ ] Set up Google Analytics
- [ ] Create social media accounts
- [ ] Submit to Google Search Console
- [ ] Apply for Google AdSense
- [ ] Write first blog post
- [ ] Share on social media

---

## Help & Resources

- **GitHub + Vercel Guide**: `GITHUB_VERCEL_GUIDE.md`
- **Full Setup Guide**: `SETUP_GUIDE.md`
- **Vercel Docs**: [vercel.com/docs](https://vercel.com/docs)
- **GitHub Docs**: [docs.github.com](https://docs.github.com)

---

🎉 **You're ready to go live!**
