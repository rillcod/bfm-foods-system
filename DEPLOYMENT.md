# 🚀 Deploy BFM Foods via GitHub to Netlify

## 🎯 Recommended: GitHub + Netlify Integration

### Step 1: Push to GitHub

1. **Initialize Git repository**:
   ```bash
   git init
   git add .
   git commit -m "🎉 Initial commit - BFM Foods Complete System"
   git branch -M main
   ```

2. **Create GitHub repository**:
   - Go to [github.com](https://github.com)
   - Click "New repository"
   - Name it: `bfm-foods-affiliate-system`
   - Don't initialize with README (we already have one)
   - Click "Create repository"

3. **Push to GitHub**:
   ```bash
   git remote add origin https://github.com/rillcod/bfm-foods-affiliate-system.git
   git push -u origin main
   ```

### Step 2: Deploy to Netlify

1. **Connect to Netlify**:
   - Go to [netlify.com](https://netlify.com)
   - Sign up/Login with GitHub
   - Click "New site from Git"
   - Choose "GitHub"
   - Select your `bfm-foods-affiliate-system` repository

2. **Build Settings**:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Click "Deploy site"

3. **Auto-deployment**:
   - Every push to `main` branch will auto-deploy
   - GitHub Actions will run tests and build
   - Netlify will automatically update your live site

### Alternative: Manual Deployment

1. **Build locally**:
   ```bash
   ./deploy.sh
   ```

2. **Drag & Drop**:
   - Go to [netlify.com](https://netlify.com)
   - Drag the `dist` folder to deploy

### Method 3: Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Build and deploy
npm run build
netlify deploy --prod --dir=dist
```

## 🔧 Build Configuration

The project includes:
- ✅ `netlify.toml` - Netlify configuration
- ✅ `_redirects` - SPA routing support
- ✅ Optimized build settings
- ✅ TypeScript compilation
- ✅ Tailwind CSS processing

## 🌐 After Deployment

Your BFM Foods site will have:
- **Main Store**: Product catalog and shopping
- **Affiliate Program**: `/affiliate` - Affiliate dashboard
- **Admin Panel**: `/admin` - Management interface

## 📱 Custom Domain (Optional)

1. In Netlify dashboard, go to "Domain settings"
2. Add your custom domain
3. Follow DNS configuration instructions

## 🔒 Environment Variables (If needed)

For production APIs, add in Netlify dashboard:
- Go to Site settings > Environment variables
- Add your production API keys

---

Your BFM Foods site is ready for the world! 🎉