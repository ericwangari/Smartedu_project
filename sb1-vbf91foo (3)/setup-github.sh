#!/bin/bash

# SmartEdu GitHub Setup Script
# This script automates the process of pushing your project to GitHub

echo "🎓 SmartEdu GitHub Setup Script"
echo "================================"
echo ""

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install Git first."
    exit 1
fi

# Get GitHub username
read -p "📝 Enter your GitHub username: " GITHUB_USERNAME

if [ -z "$GITHUB_USERNAME" ]; then
    echo "❌ GitHub username cannot be empty!"
    exit 1
fi

# Get repository name (with default)
read -p "📝 Enter repository name (default: smartedu-university-system): " REPO_NAME
REPO_NAME=${REPO_NAME:-smartedu-university-system}

echo ""
echo "🔧 Setting up Git repository..."
echo "Repository: https://github.com/$GITHUB_USERNAME/$REPO_NAME"
echo ""

# Initialize git if not already initialized
if [ ! -d ".git" ]; then
    echo "📦 Initializing Git repository..."
    git init
else
    echo "✅ Git repository already initialized"
fi

# Add all files
echo "📁 Adding all files to Git..."
git add .

# Check if there are any changes to commit
if git diff --staged --quiet; then
    echo "⚠️  No changes to commit"
else
    # Create initial commit
    echo "💾 Creating initial commit..."
    git commit -m "Initial commit: SmartEdu University Management System

Features:
- Multi-role authentication (Student, Lecturer, Admin, Accountant)
- Course management and registration
- Assignment and grade tracking
- Fee management and payment processing
- User management with role-based permissions
- Responsive design with Tailwind CSS
- Built with React, TypeScript, and Vite"
fi

# Check if remote origin already exists
if git remote get-url origin &> /dev/null; then
    echo "🔗 Remote origin already exists, updating URL..."
    git remote set-url origin https://github.com/$GITHUB_USERNAME/$REPO_NAME.git
else
    echo "🔗 Adding GitHub remote origin..."
    git remote add origin https://github.com/$GITHUB_USERNAME/$REPO_NAME.git
fi

# Set main branch
echo "🌿 Setting up main branch..."
git branch -M main

# Push to GitHub
echo "🚀 Pushing to GitHub..."
echo ""
echo "⚠️  IMPORTANT: You may be prompted for your GitHub credentials"
echo "   - Username: $GITHUB_USERNAME"
echo "   - Password: Use your Personal Access Token (not your account password)"
echo ""
echo "📖 How to create a Personal Access Token:"
echo "   1. Go to GitHub.com → Settings → Developer settings → Personal access tokens"
echo "   2. Generate new token with 'repo' permissions"
echo "   3. Use this token as your password when prompted"
echo ""

read -p "Press Enter to continue with the push..."

if git push -u origin main; then
    echo ""
    echo "🎉 SUCCESS! Your project has been pushed to GitHub!"
    echo ""
    echo "📍 Repository URL: https://github.com/$GITHUB_USERNAME/$REPO_NAME"
    echo "🌐 Clone URL: git clone https://github.com/$GITHUB_USERNAME/$REPO_NAME.git"
    echo ""
    echo "🚀 Next Steps:"
    echo "   1. Visit your repository: https://github.com/$GITHUB_USERNAME/$REPO_NAME"
    echo "   2. Add a description and topics to your repository"
    echo "   3. Enable GitHub Pages for free hosting (Settings → Pages)"
    echo "   4. Star your own repository! ⭐"
    echo ""
    echo "📚 To update your repository in the future:"
    echo "   git add ."
    echo "   git commit -m \"Your commit message\""
    echo "   git push"
else
    echo ""
    echo "❌ Push failed! Common solutions:"
    echo ""
    echo "🔐 Authentication Issues:"
    echo "   - Make sure you're using a Personal Access Token, not your password"
    echo "   - Check your username is correct: $GITHUB_USERNAME"
    echo ""
    echo "📁 Repository Issues:"
    echo "   - Make sure the repository exists: https://github.com/$GITHUB_USERNAME/$REPO_NAME"
    echo "   - Create it on GitHub first if it doesn't exist"
    echo ""
    echo "🔄 Try running this script again after fixing the issue"
fi

echo ""
echo "📋 Git Configuration Summary:"
echo "   Remote URL: $(git remote get-url origin)"
echo "   Current Branch: $(git branch --show-current)"
echo "   Last Commit: $(git log -1 --oneline 2>/dev/null || echo 'No commits yet')"