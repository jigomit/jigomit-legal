# Deployment Guide

## Quick Start

Your new optimized Legal Crest website is ready to deploy! Here's how:

## Project Status ✅

- ✅ All files created and configured
- ✅ Build tested and working
- ✅ Performance optimizations implemented
- ✅ Loading skeleton fixes blank screen issue
- ✅ Ready for deployment

## Deployment to Netlify (Recommended)

### Option 1: Git-Based Deployment (Best Practice)

1. **Initialize Git Repository**
   ```bash
   cd /Users/mac2/lawyer
   git init
   git add .
   git commit -m "Initial commit - Optimized Legal Crest website"
   ```

2. **Push to GitHub/GitLab**
   ```bash
   # Create a new repository on GitHub
   git remote add origin https://github.com/yourusername/lawyer.git
   git branch -M main
   git push -u origin main
   ```

3. **Deploy on Netlify**
   - Go to [app.netlify.com](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect your Git repository
   - Netlify will auto-detect settings from `netlify.toml`
   - Click "Deploy site"

### Option 2: Drag & Drop Deployment

1. **Build the project**
   ```bash
   cd /Users/mac2/lawyer
   npm run build
   ```

2. **Deploy to Netlify**
   - Go to [app.netlify.com](https://app.netlify.com)
   - Drag and drop the `dist` folder
   - Your site is live!

### Option 3: Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
cd /Users/mac2/lawyer
npm run build
netlify deploy --prod
```

---

## Deployment to Other Platforms

### Vercel

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   cd /Users/mac2/lawyer
   vercel --prod
   ```

3. **Configuration** (auto-detected)
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Framework: Vue.js

### AWS S3 + CloudFront

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Upload to S3**
   ```bash
   aws s3 sync dist/ s3://your-bucket-name/
   ```

3. **Configure CloudFront**
   - Create CloudFront distribution
   - Set origin to S3 bucket
   - Configure error pages to redirect to `/index.html`

### GitHub Pages

1. **Install gh-pages**
   ```bash
   npm install -D gh-pages
   ```

2. **Add deploy script to package.json**
   ```json
   "scripts": {
     "deploy": "npm run build && gh-pages -d dist"
   }
   ```

3. **Deploy**
   ```bash
   npm run deploy
   ```

---

## Post-Deployment Checklist

After deploying, verify the following:

### 1. Basic Functionality
- [ ] Website loads without errors
- [ ] All pages are accessible
- [ ] Navigation works correctly
- [ ] Images display properly
- [ ] Forms work (if configured)

### 2. Performance Testing
- [ ] Run [PageSpeed Insights](https://pagespeed.web.dev/)
- [ ] Mobile score ≥ 90
- [ ] Desktop score ≥ 95
- [ ] No console errors

### 3. SEO Testing
- [ ] Meta tags are correct
- [ ] Open Graph images work
- [ ] Sitemap is accessible (`/sitemap.xml`)
- [ ] Robots.txt is accessible (`/robots.txt`)

### 4. Browser Testing
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Mobile Safari (iOS)
- [ ] Chrome Android

### 5. Loading Skeleton
- [ ] Skeleton appears instantly
- [ ] Smooth transition to real content
- [ ] No flash of unstyled content (FOUC)
- [ ] No blank screen

---

## Environment Variables (If Needed)

If you're using EmailJS or other services that require API keys:

1. **Create `.env` file** (DO NOT commit this!)
   ```env
   VITE_EMAILJS_PUBLIC_KEY=your_key
   VITE_EMAILJS_SERVICE_ID=your_service
   VITE_EMAILJS_TEMPLATE_ID=your_template
   ```

2. **Update code to use env variables**
   ```javascript
   const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
   ```

3. **Add to Netlify/Vercel**
   - Go to site settings
   - Navigate to "Environment variables"
   - Add each variable

---

## Custom Domain Setup

### Netlify

1. **Add custom domain**
   - Site settings → Domain management
   - Add custom domain
   - Follow DNS configuration instructions

2. **Enable HTTPS**
   - Automatically provided by Netlify
   - Force HTTPS redirect enabled

### Vercel

1. **Add domain**
   - Project settings → Domains
   - Add domain
   - Configure DNS

2. **SSL**
   - Automatically provisioned

---

## Performance Monitoring

### Setup Google Analytics 4

1. **Add GA4 tracking**
   ```html
   <!-- Add to index.html <head> -->
   <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'G-XXXXXXXXXX');
   </script>
   ```

### Setup Web Vitals Monitoring

1. **Install web-vitals**
   ```bash
   npm install web-vitals
   ```

2. **Add to main.js**
   ```javascript
   import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals'

   getCLS(console.log)
   getFID(console.log)
   getFCP(console.log)
   getLCP(console.log)
   getTTFB(console.log)
   ```

---

## Troubleshooting Deployment

### Issue: 404 on Page Refresh

**Cause**: SPA routing not configured

**Solution**: Verify `_redirects` file exists in `public/`
```
/*    /index.html   200
```

### Issue: Assets Not Loading

**Cause**: Incorrect base path

**Solution**: Check `vite.config.js`
```javascript
export default defineConfig({
  base: '/', // Change if deploying to subdirectory
})
```

### Issue: Build Fails on Netlify

**Cause**: Node version mismatch

**Solution**: Verify `netlify.toml`
```toml
[build.environment]
  NODE_VERSION = "20"
```

### Issue: Slow Performance After Deployment

**Cause**: CDN not configured properly

**Solution**:
- Clear Netlify/Vercel cache
- Verify Brotli/Gzip compression is working
- Check cache headers in Network tab

---

## Continuous Deployment

### Automatic Deployments

Once connected to Git:
- Push to `main` branch → Production deployment
- Push to other branches → Preview deployments
- Pull requests → Preview deployments

### Branch Deploys

Configure in Netlify/Vercel:
- Production branch: `main`
- Preview branches: All branches
- Deploy previews: All pull requests

---

## Rollback Procedure

### Netlify
1. Go to "Deploys" tab
2. Find previous working deployment
3. Click "Publish deploy"

### Vercel
1. Go to "Deployments" tab
2. Find previous deployment
3. Click "⋯" → "Promote to Production"

---

## Support & Maintenance

### Weekly Tasks
- [ ] Check PageSpeed scores
- [ ] Review analytics
- [ ] Test forms
- [ ] Check for broken links

### Monthly Tasks
- [ ] Update dependencies (`npm update`)
- [ ] Review and optimize images
- [ ] Test on new browser versions
- [ ] Review performance metrics

### As Needed
- [ ] Add new content
- [ ] Update services
- [ ] Add new pages
- [ ] Fix bugs

---

## Contact

For deployment support:
- Netlify: [docs.netlify.com](https://docs.netlify.com)
- Vercel: [vercel.com/docs](https://vercel.com/docs)

---

**Your site is ready to go live!** 🚀

Choose your deployment method above and launch your high-performance website.
