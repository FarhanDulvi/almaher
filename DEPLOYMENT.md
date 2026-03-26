# Deployment Guide — Al-Maher Website

This guide covers deploying the Al-Maher website to production on Vercel.

---

## 🚀 Current Deployment Status

- **Repository:** [github.com/FarhanDulvi/almaher](https://github.com/FarhanDulvi/almaher)
- **Build Status:** ✅ Passes clean (`npm run build`)
- **Environment:** Production-ready (Next.js 14 App Router)
- **Hosting:** Ready for Vercel, Netlify, or self-hosted Node.js

---

## Vercel (Recommended)

Vercel is the official Next.js hosting platform and offers the best integration.

### Step 1: Connect Repository

1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub account (or create one)
3. Click **"Add New…"** → **"Project"**
4. Select the `almaher` repository
5. Vercel will auto-detect Next.js and pre-configure build settings

### Step 2: Configure Project

**Root Directory:** `almaher-app/` (important — Vercel needs to know this)

**Environment Variables:**
- `NEXT_PUBLIC_GTM_ID` — (add when GA4/GTM is implemented)
- `NEXT_PUBLIC_GA_ID` — (add when analytics is implemented)

**Build Command:** (uses default) `npm ci && npm run build`
**Output Directory:** (uses default) `.next`
**Install Command:** (uses default) `npm ci`

### Step 3: Deploy

1. Click **"Deploy"**
2. Vercel will:
   - Clone the repo
   - Install dependencies
   - Run `npm run build`
   - Run tests/linting
   - Deploy to Vercel's global CDN
3. Your site is live at `almaher.vercel.app` (or custom domain)

### Step 4: Connect Custom Domain

1. In Vercel Dashboard → **Domains**
2. Add `almaher.sa` (or your domain)
3. Follow DNS configuration steps (usually just add CNAME record)
4. SSL certificate auto-provisioned by Vercel

### Automatic Deployments

Once connected, every push to `main` automatically triggers a new deployment. Pull requests get preview deployments.

---

## Netlify

If preferring Netlify over Vercel:

### Step 1: Connect Repository

1. Go to [netlify.com](https://netlify.com)
2. Click **"Add new site"** → **"Import an existing project"**
3. Select GitHub, authorize, and choose `almaher` repo

### Step 2: Build Settings

- **Base directory:** `almaher-app`
- **Build command:** `npm run build`
- **Publish directory:** `.next`

### Step 3: Deploy

Click **"Deploy"** — Netlify handles the rest.

---

## Self-Hosted (Node.js)

For VPS or your own infrastructure:

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Reverse proxy (nginx/Apache) recommended
- SSL certificate (Let's Encrypt free)

### Deployment Steps

```bash
# 1. Clone repository
git clone https://github.com/FarhanDulvi/almaher.git
cd almaher/almaher-app

# 2. Install dependencies
npm ci  # Use ci instead of install for deterministic builds

# 3. Build for production
npm run build

# 4. Start the server
npm start

# Server will be available at http://localhost:3000
```

### Using PM2 (Process Manager)

```bash
# Install PM2 globally
npm install -g pm2

# Start the app
pm2 start npm --name "almaher" -- start

# Auto-restart on reboot
pm2 startup
pm2 save

# Monitor
pm2 logs almaher
```

### nginx Configuration

```nginx
upstream almaher {
    server 127.0.0.1:3000;
}

server {
    listen 443 ssl http2;
    server_name almaher.sa www.almaher.sa;

    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;

    location / {
        proxy_pass http://almaher;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Static assets
    location /_next/static/ {
        alias /path/to/almaher-app/.next/static/;
        expires 365d;
        add_header Cache-Control "public, immutable";
    }

    # Redirect HTTP to HTTPS
    error_page 497 =301 https://$server_name$request_uri;
}

# Redirect HTTP to HTTPS
server {
    listen 80;
    server_name almaher.sa www.almaher.sa;
    return 301 https://$server_name$request_uri;
}
```

---

## Environment Variables

Create `.env.local` in `almaher-app/` for local development or add to hosting platform:

```env
# Analytics (when implemented)
NEXT_PUBLIC_GTM_ID=your-gtm-id
NEXT_PUBLIC_GA_ID=your-ga4-id

# API endpoints (if contact form backend is added)
NEXT_PUBLIC_API_URL=https://api.almaher.sa
API_SECRET_KEY=your-secret-key
```

---

## Post-Deployment Checklist

After deploying to production:

- [ ] **DNS:** Verify domain points to hosting
- [ ] **SSL:** Confirm HTTPS works and certificate is valid
- [ ] **Functionality:**
  - [ ] All pages load correctly
  - [ ] Navigation works
  - [ ] Images load
  - [ ] Forms submit (current behavior: client-side state)
  - [ ] WhatsApp button opens chat
  - [ ] Responsive design on mobile
- [ ] **Performance:**
  - [ ] Run Lighthouse audit (target 90+)
  - [ ] Check Core Web Vitals
  - [ ] Monitor build time and deployment
- [ ] **SEO:**
  - [ ] Verify meta tags with og:image preview tools
  - [ ] Test structured data with Google Rich Results Test
  - [ ] Submit sitemap to Google Search Console
  - [ ] Check robots.txt is accessible
- [ ] **Security:**
  - [ ] No sensitive data in environment
  - [ ] CORS configured if calling APIs
  - [ ] Security headers set (CSP, X-Frame-Options, etc.)
- [ ] **Monitoring:**
  - [ ] Set up error tracking (Sentry, etc.)
  - [ ] Enable analytics
  - [ ] Configure uptime monitoring

---

## Continuous Deployment (CI/CD)

The repository includes GitHub Actions workflow (`.github/workflows/next-build.yml`) that:

1. **On every push to main:**
   - Runs linter (ESLint)
   - Builds Next.js app
   - Type checks with TypeScript
   - Runs Lighthouse CI (if configured)

2. **On pull requests:**
   - Same checks above
   - Preview deployments on Vercel

This ensures code quality before it reaches production.

---

## Rollback Procedure

### Vercel

1. Go to Vercel Dashboard
2. Select project
3. **Deployments** tab
4. Find previous working deployment
5. Click **"Promote to Production"**

### Netlify

1. Go to Netlify Dashboard
2. Select site
3. **Deploys** tab
4. Click previous deployment
5. Click **"Publish deploy"**

### Self-Hosted

```bash
# Check git history
git log --oneline

# Revert to previous commit
git revert <commit-hash>

# Rebuild and restart
npm run build
pm2 restart almaher
```

---

## Scaling & Performance Tips

### Image Optimization

- All images are from Unsplash (CDN-backed) — fast globally
- Once images move to local hosting, use Next.js `<Image>` component
- Consider image optimization service (Cloudinary, imgix)

### Caching Strategy

- Static pages (home, about, shop) can be ISR (Incremental Static Regeneration)
- Dynamic content (product detail) should use SWR cache strategy
- Configure Vercel's cache settings for API routes

### Database (if backend is added)

- PostgreSQL recommended for reliability
- Use connection pooling (PgBouncer) for serverless functions
- Implement query caching with Redis

### Monitoring

- Set up error tracking (Sentry)
- Enable Web Analytics (Vercel provides built-in)
- Monitor API response times
- Set up alerts for errors/downtime

---

## Troubleshooting

### Build Fails on Vercel

**Problem:** Build error after pushing
- Check build logs in Vercel Dashboard
- Usually: missing environment variable or dependency issue
- **Solution:** Run `npm run build` locally to reproduce

### Images Not Loading

**Problem:** 404 on Unsplash images
- Unsplash URLs are time-limited (~24-48 hours)
- **Solution:** Download images and host locally, convert to Next.js `<Image>`

### Form Submission Not Working

**Problem:** Contact form shows success but no email received
- **Current state:** Form is client-side only (no backend)
- **Solution:** Implement backend as per Phase 2 in ROADMAP.md

### Performance Poor

**Problem:** Lighthouse score below 90
- Check for unoptimized images
- Enable compression (gzip/brotli)
- Minimize JavaScript bundle
- **Solution:** Use Vercel's built-in optimization

---

## Support

- **Issues/Bug Reports:** GitHub Issues
- **Email:** Contact form (when backend is added)
- **WhatsApp:** +966 54 319 7659

---

**Last Updated:** 2026-03-26
**Maintained By:** Development Team
**Status:** Production-Ready
