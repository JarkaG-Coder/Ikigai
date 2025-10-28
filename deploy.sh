#!/bin/bash

echo "🚀 Ikigai App - Quick Deployment Script"
echo "========================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed!"
    echo "📥 Please download and install Node.js from: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js detected: $(node --version)"
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed!"
    exit 1
fi

echo "✅ npm detected: $(npm --version)"
echo ""

# Install Wrangler if not installed
if ! command -v wrangler &> /dev/null; then
    echo "📦 Installing Wrangler CLI..."
    npm install -g wrangler
fi

echo "✅ Wrangler ready"
echo ""

# Install dependencies
echo "📦 Installing project dependencies..."
npm install

# Build the project
echo "🔨 Building the project..."
npm run build

# Login to Cloudflare
echo ""
echo "🔐 Logging in to Cloudflare..."
echo "(A browser window will open - click 'Allow Access')"
wrangler login

# Deploy
echo ""
echo "🚀 Deploying to Cloudflare Pages..."
npx wrangler pages deploy dist/client --project-name=ikigai-app

echo ""
echo "✨ Deployment complete!"
echo ""
echo "⚠️  Don't forget to add your OpenAI API key:"
echo "Run: npx wrangler pages secret put OPENAI_API_KEY --project-name=ikigai-app"
echo ""
