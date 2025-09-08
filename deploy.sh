#!/bin/bash

echo "🚀 Building BFM Foods for production..."

# Install dependencies
npm install

# Build the project
npm run build

echo "✅ Build complete! The 'dist' folder is ready for deployment."
echo ""
echo "🌐 To deploy to Netlify:"
echo "1. Go to https://netlify.com"
echo "2. Drag and drop the 'dist' folder"
echo "3. Your site will be live!"
echo ""
echo "📁 Build output is in the 'dist' directory"