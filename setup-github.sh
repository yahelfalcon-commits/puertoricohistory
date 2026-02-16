#!/bin/bash

# ============================================================================
# GitHub Setup Script for Puerto Rico History Project
# ============================================================================
# This script helps you initialize git and push to GitHub
# Run: chmod +x setup-github.sh && ./setup-github.sh
# ============================================================================

echo "=============================================="
echo "  Puerto Rico History - GitHub Setup"
echo "=============================================="
echo ""

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install Git first:"
    echo "   macOS: brew install git"
    echo "   Ubuntu/Debian: sudo apt-get install git"
    echo "   Windows: https://git-scm.com/download/win"
    exit 1
fi

echo "✅ Git is installed"

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found"
    echo "   Please run this script from the project root directory"
    exit 1
fi

echo "✅ Found package.json"

# Initialize git if not already done
if [ ! -d ".git" ]; then
    echo ""
    echo "📦 Initializing Git repository..."
    git init
    echo "✅ Git repository initialized"
else
    echo "✅ Git repository already initialized"
fi

# Add all files
echo ""
echo "📦 Adding files to Git..."
git add .
echo "✅ Files added"

# Create initial commit
echo ""
echo "📦 Creating initial commit..."
git commit -m "Initial commit: Puerto Rico History educational website

Features:
- Interactive timeline with 30+ historical events
- 6 historical eras (1898-present)
- 7 quizzes with explanations and citations
- Interactive map
- Primary sources archive
- Glossary with 30+ terms
- Reading list with books, documentaries, courses
- Dark/light mode toggle
- Responsive design

Tech stack: React + TypeScript + Vite + Tailwind CSS"
echo "✅ Initial commit created"

# Instructions for adding remote
echo ""
echo "=============================================="
echo "  Next Steps:"
echo "=============================================="
echo ""
echo "1. Create a repository on GitHub:"
echo "   https://github.com/new"
echo ""
echo "2. After creating the repository, run:"
echo ""
echo "   git remote add origin https://github.com/YOUR_USERNAME/puerto-rico-history.git"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "3. Then deploy to Vercel:"
echo "   https://vercel.com/new"
echo ""
echo "=============================================="
echo ""

# Check if remote is already configured
if git remote -v > /dev/null 2>&1; then
    echo "📡 Current remotes:"
    git remote -v
    echo ""
    read -p "Remote already configured. Push now? (y/n): " PUSH_NOW
    if [ "$PUSH_NOW" = "y" ] || [ "$PUSH_NOW" = "Y" ]; then
        echo ""
        echo "🚀 Pushing to GitHub..."
        git push -u origin main
        echo ""
        echo "✅ Pushed to GitHub!"
        echo ""
        echo "Next: Deploy to Vercel 👉 https://vercel.com/new"
    fi
else
    echo "⚠️  No remote configured yet"
    echo ""
    read -p "Do you want to add a remote now? (y/n): " ADD_REMOTE
    if [ "$ADD_REMOTE" = "y" ] || [ "$ADD_REMOTE" = "Y" ]; then
        echo ""
        read -p "Enter your GitHub username: " USERNAME
        read -p "Enter your repository name (default: puerto-rico-history): " REPO_NAME
        REPO_NAME=${REPO_NAME:-puerto-rico-history}
        
        git remote add origin "https://github.com/$USERNAME/$REPO_NAME.git"
        git branch -M main
        
        echo ""
        echo "✅ Remote added: https://github.com/$USERNAME/$REPO_NAME"
        echo ""
        read -p "Push to GitHub now? (y/n): " PUSH_NOW
        if [ "$PUSH_NOW" = "y" ] || [ "$PUSH_NOW" = "Y" ]; then
            echo ""
            echo "🚀 Pushing to GitHub..."
            git push -u origin main
            echo ""
            echo "✅ Pushed to GitHub!"
            echo ""
            echo "Next: Deploy to Vercel 👉 https://vercel.com/new"
        fi
    fi
fi

echo ""
echo "=============================================="
echo "  Setup Complete!"
echo "=============================================="
echo ""
echo "📚 Resources:"
echo "   - GitHub Guide: GITHUB_VERCEL_GUIDE.md"
echo "   - Setup Guide: SETUP_GUIDE.md"
echo ""
