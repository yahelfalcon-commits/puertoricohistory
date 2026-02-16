# Setup Guide: Ads & Custom Domain

## 📺 Adding Advertisements

### Step 1: Sign Up for Google AdSense

1. Go to [Google AdSense](https://www.google.com/adsense)
2. Sign up with your Google account
3. Add your website URL
4. Wait for approval (usually 1-2 weeks)

### Step 2: Create Ad Units

Once approved:
1. Go to **Ads** → **By ad unit** → **Create ad unit**
2. Choose **Display ads**
3. Name your ad (e.g., "Header Banner")
4. Select size: **Responsive** (recommended)
5. Click **Create**
6. Copy the `data-ad-slot` number

### Step 3: Configure Environment Variables

Create a `.env` file in your project root:

```bash
# Copy the example file
cp .env.example .env
```

Edit `.env` with your AdSense details:

```env
VITE_ADSENSE_CLIENT=ca-pub-1234567890123456
VITE_ADSENSE_HEADER_SLOT=1234567890
VITE_ADSENSE_SIDEBAR_SLOT=0987654321
VITE_ADSENSE_FOOTER_SLOT=1122334455
```

### Step 4: Rebuild and Redeploy

```bash
npm run build
# Then deploy to Vercel
vercel --prod
```

---

## 🌐 Setting Up a Custom Domain

### Option 1: Vercel (Recommended)

#### Buy a Domain

Recommended registrars:
- [Namecheap](https://namecheap.com) - ~$10/year
- [Cloudflare Registrar](https://www.cloudflare.com/products/registrar/) - Wholesale pricing
- [Google Domains](https://domains.google) - Now part of Squarespace

#### Add Domain to Vercel

1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Select your project
3. Click **Settings** → **Domains**
4. Enter your domain: `puertoricohistory.org`
5. Click **Add**

#### Configure DNS

Vercel will show you DNS records. Add these at your registrar:

**For root domain (`puertoricohistory.org`):**
```
Type: A
Name: @
Value: 76.76.21.21
TTL: Auto
```

**For www (`www.puertoricohistory.org`):**
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
TTL: Auto
```

#### Update Site Config

Edit `src/data/index.ts`:

```typescript
export const siteConfig = {
  // ... other config
  url: 'https://puertoricohistory.org', // <-- Change this
  // ...
};
```

#### Enable HTTPS

Vercel automatically provisions SSL certificates. Just wait 5-10 minutes after adding DNS records.

---

## 🔧 Alternative Ad Networks

If Google AdSense doesn't approve your site, try these:

### 1. EthicalAds (Privacy-Focused)
```typescript
// In AdSlot.tsx, replace Google AdSense with:
<script async src="https://media.ethicalads.io/media/client/ethicalads.min.js"></script>
<div data-ea-publisher="your-publisher-id" data-ea-type="image"></div>
```

### 2. Carbon Ads (Design/Tech)
Apply at [carbonads.net](https://www.carbonads.net/)

### 3. BuySellAds (Direct Sales)
Apply at [buysellads.com](https://www.buysellads.com/)

### 4. Amazon Native Ads
```typescript
// Add Amazon affiliate script
<script src="//z-na.amazon-adsystem.com/widgets/onejs?MarketPlace=US&adInstanceId=xxxxx"></script>
```

---

## 📧 Newsletter Setup

### Option 1: Mailchimp (Free up to 500 contacts)

1. Sign up at [mailchimp.com](https://mailchimp.com)
2. Create an audience
3. Get your signup form URL
4. Update `NewsletterForm.tsx` to POST to Mailchimp

### Option 2: ConvertKit (Creator-focused)

1. Sign up at [convertkit.com](https://convertkit.com)
2. Create a form
3. Get the form ID
4. Use their API to add subscribers

---

## 📊 Analytics Setup

### Google Analytics 4

1. Go to [Google Analytics](https://analytics.google.com)
2. Create a property
3. Get your Measurement ID (G-XXXXXXXXXX)
4. Add to `.env`:
```env
VITE_GA_ID=G-XXXXXXXXXX
```

5. Add tracking code to `index.html` or use React GA4 library

### Privacy-Friendly Alternative: Plausible

```html
<!-- Add to index.html -->
<script defer data-domain="yourdomain.com" src="https://plausible.io/js/script.js"></script>
```

---

## 🚀 Deployment Checklist

Before going live:

- [ ] Update `siteConfig.url` with your domain
- [ ] Add AdSense/Ad Network credentials to `.env`
- [ ] Set up Google Analytics
- [ ] Configure newsletter service
- [ ] Test all pages load correctly
- [ ] Verify mobile responsiveness
- [ ] Check all citations display properly
- [ ] Test quiz functionality
- [ ] Verify dark mode works
- [ ] Check affiliate links work

---

## 💰 Monetization Strategy

### Phase 1: Launch (0-6 months)
- Google AdSense display ads
- Amazon affiliate links for books
- Newsletter sponsorships

### Phase 2: Growth (6-12 months)
- Direct ad sales to educational companies
- Premium study guides ($5-10)
- Patreon/ membership for bonus content

### Phase 3: Scale (12+ months)
- API access for researchers
- White-label for schools
- Consulting on Puerto Rico history

---

## 🆘 Troubleshooting

### AdSense ads not showing?
- Check browser console for errors
- Verify `VITE_ADSENSE_CLIENT` is correct
- Make sure ad slot IDs match your AdSense dashboard
- Check if ad blocker is enabled

### Domain not working?
- DNS can take 24-48 hours to propagate
- Check DNS records are entered correctly
- Verify domain is added in Vercel dashboard
- Try clearing DNS cache: `ipconfig /flushdns` (Windows) or `sudo killall -HUP mDNSResponder` (Mac)

### Build errors?
- Run `npm install` to update dependencies
- Check for TypeScript errors: `npx tsc --noEmit`
- Clear cache: `rm -rf node_modules && npm install`

---

## 📚 Resources

- [Vercel Custom Domains Docs](https://vercel.com/docs/concepts/projects/custom-domains)
- [Google AdSense Help](https://support.google.com/adsense)
- [React SEO Best Practices](https://react.dev/learn/thinking-in-react)

---

Need help? Email: contact@puertoricohistory.org
