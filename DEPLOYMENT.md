# 🚀 Deployment Guide for ForSight Landing Page

## Quick Deployment Options

### Option 1: Netlify (Recommended)

**Easiest method - takes 2 minutes:**

1. **Build your app:**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Sign up for free
   - Drag and drop the `build` folder onto the deploy area
   - Your site is live! You'll get a URL like `amazing-name-123456.netlify.app`

3. **Custom domain (optional):**
   - In Netlify dashboard: Site settings → Domain management
   - Add your domain and follow DNS setup instructions

### Option 2: Vercel

**Great for React apps with automatic deployments:**

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```

3. **Follow prompts:**
   - Login to Vercel
   - Choose project settings
   - Deploy automatically

### Option 3: GitHub Pages

**Free hosting with GitHub:**

1. **Create GitHub repository:**
   - Go to GitHub and create a new repository
   - Name it `forsight-landing` (or your preferred name)

2. **Update package.json homepage:**
   - Change the homepage URL in package.json to match your repo:
   ```json
   "homepage": "https://yourusername.github.io/forsight-landing"
   ```

3. **Install gh-pages:**
   ```bash
   npm install --save-dev gh-pages
   ```

4. **Deploy:**
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages:**
   - Go to repository Settings → Pages
   - Select "gh-pages" branch as source
   - Your site will be available at `https://yourusername.github.io/forsight-landing`

### Option 4: Firebase Hosting

**Google's hosting platform:**

1. **Install Firebase CLI:**
   ```bash
   npm install -g firebase-tools
   ```

2. **Initialize Firebase:**
   ```bash
   firebase init hosting
   ```

3. **Configure:**
   - Select your project directory
   - Set public directory to `build`
   - Configure as single-page app: Yes
   - Don't overwrite index.html: Yes

4. **Build and deploy:**
   ```bash
   npm run build
   firebase deploy
   ```

## Domain Setup

### For Netlify:
1. Go to Site settings → Domain management
2. Add custom domain
3. Update DNS records as instructed
4. Enable HTTPS (automatic)

### For Vercel:
1. Go to Project settings → Domains
2. Add domain
3. Update DNS records
4. SSL certificate is automatic

### For GitHub Pages:
1. Go to repository Settings → Pages
2. Add custom domain
3. Create CNAME file in public folder
4. Update DNS records

## Environment Variables

If you need environment variables, create a `.env` file:

```env
REACT_APP_API_URL=https://your-api.com
REACT_APP_ANALYTICS_ID=your-analytics-id
```

## Performance Optimization

After deployment, you can optimize further:

1. **Enable compression** (usually automatic on most platforms)
2. **Set up CDN** (automatic on Netlify/Vercel)
3. **Configure caching headers**
4. **Add analytics** (Google Analytics, etc.)

## Monitoring

Set up monitoring for your deployed site:

1. **Uptime monitoring:** UptimeRobot, Pingdom
2. **Analytics:** Google Analytics, Mixpanel
3. **Error tracking:** Sentry, LogRocket

## Troubleshooting

### Common Issues:

1. **Routing issues:** Ensure your hosting platform supports SPA routing
2. **Build failures:** Check for TypeScript errors or missing dependencies
3. **Environment variables:** Make sure they start with `REACT_APP_`
4. **Asset loading:** Verify all paths are correct in production build

### Build Commands:

```bash
# Clean install
rm -rf node_modules package-lock.json
npm install

# Build for production
npm run build

# Test build locally
npx serve -s build
```

## Cost Comparison

| Platform | Free Tier | Custom Domain | SSL | CDN |
|----------|-----------|---------------|-----|-----|
| Netlify | ✅ | ✅ | ✅ | ✅ |
| Vercel | ✅ | ✅ | ✅ | ✅ |
| GitHub Pages | ✅ | ✅ | ✅ | ❌ |
| Firebase | ✅ | ✅ | ✅ | ✅ |

**Recommendation:** Start with Netlify for simplicity, or Vercel for advanced features.
