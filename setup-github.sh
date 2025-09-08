#!/bin/bash

echo "🚀 Setting up BFM Foods for GitHub deployment..."
echo ""

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install Git first."
    exit 1
fi

# Check if we're already in a git repository
if [ -d ".git" ]; then
    echo "📁 Git repository already exists."
else
    echo "📁 Initializing Git repository..."
    git init
fi

# Add all files
echo "📝 Adding files to Git..."
git add .

# Commit
echo "💾 Creating initial commit..."
git commit -m "🎉 Initial commit - BFM Foods Complete Affiliate System

Features:
- Main Store with product catalog
- Affiliate Program with dashboard
- Admin Panel for management
- Mobile responsive design
- Ready for Netlify deployment"

# Set main branch
git branch -M main

echo ""
echo "✅ Git setup complete!"
echo ""
echo "🔗 Next steps:"
echo "1. Create a new repository on GitHub:"
echo "   - Go to https://github.com/new"
echo "   - Name: bfm-foods-affiliate-system"
echo "   - Don't initialize with README"
echo ""
echo "2. Connect and push to GitHub:"
echo "   git remote add origin https://github.com/rillcod/bfm-foods-affiliate-system.git"
echo "   git push -u origin main"
echo ""
echo "3. Deploy to Netlify:"
echo "   - Go to https://netlify.com"
echo "   - New site from Git"
echo "   - Connect your GitHub repo"
echo "   - Build command: npm run build"
echo "   - Publish directory: dist"
echo ""
echo "🎯 Your BFM Foods site will be live!"