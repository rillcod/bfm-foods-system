# 🚀 Quick Deploy Guide for rillcod

## Step 1: Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Repository name: `bfm-foods-affiliate-system`
3. Description: `Complete affiliate program system for BFM Foods`
4. Keep it **Public** (or Private if you prefer)
5. **Don't** check "Add a README file" (we already have one)
6. Click **"Create repository"**

## Step 2: Push to GitHub

Run these commands in your terminal:

```bash
# Connect to your GitHub repository
git remote add origin https://github.com/rillcod/bfm-foods-affiliate-system.git

# Push your code
git push -u origin main
```

## Step 3: Deploy to Netlify

1. Go to [netlify.com](https://netlify.com)
2. Sign up/Login (use GitHub login for easier integration)
3. Click **"New site from Git"**
4. Choose **"GitHub"**
5. Find and select **"bfm-foods-affiliate-system"**
6. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
7. Click **"Deploy site"**

## 🎉 That's it!

Your BFM Foods site will be live at: `https://random-name-123.netlify.app`

### 🔗 Your Site URLs:
- **Main Store**: `your-site.netlify.app/`
- **Affiliate Program**: `your-site.netlify.app/affiliate`  
- **Admin Panel**: `your-site.netlify.app/admin`

### 🔐 Admin Login:
- Email: `admin@bfmfoods.com`
- Password: `admin123`

### ⚡ Auto-Deploy:
Every time you push changes to GitHub, Netlify will automatically rebuild and deploy your site!

---

**Need help?** Contact: rillcod@gmail.com