#!/bin/bash

# SmartEdu GitHub Update Script
# Use this script to push updates to your existing GitHub repository

echo "🔄 SmartEdu GitHub Update Script"
echo "==============================="
echo ""

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "❌ This is not a Git repository. Run setup-github.sh first!"
    exit 1
fi

# Check if remote origin exists
if ! git remote get-url origin &> /dev/null; then
    echo "❌ No GitHub remote found. Run setup-github.sh first!"
    exit 1
fi

echo "📍 Repository: $(git remote get-url origin)"
echo ""

# Get commit message
read -p "📝 Enter commit message (or press Enter for default): " COMMIT_MESSAGE
COMMIT_MESSAGE=${COMMIT_MESSAGE:-"Update SmartEdu project - $(date '+%Y-%m-%d %H:%M')"}

# Show current status
echo ""
echo "📊 Current Git Status:"
git status --short

# Add all changes
echo ""
echo "📁 Adding all changes..."
git add .

# Check if there are any changes to commit
if git diff --staged --quiet; then
    echo "⚠️  No changes to commit"
    exit 0
fi

# Show what will be committed
echo ""
echo "📋 Changes to be committed:"
git diff --staged --name-status

echo ""
read -p "Continue with commit and push? (y/N): " CONFIRM

if [[ $CONFIRM =~ ^[Yy]$ ]]; then
    # Commit changes
    echo "💾 Committing changes..."
    git commit -m "$COMMIT_MESSAGE"
    
    # Push to GitHub
    echo "🚀 Pushing to GitHub..."
    if git push; then
        echo ""
        echo "🎉 SUCCESS! Your updates have been pushed to GitHub!"
        echo "📍 Repository: $(git remote get-url origin)"
    else
        echo ""
        echo "❌ Push failed! Check your internet connection and GitHub credentials."
    fi
else
    echo "❌ Operation cancelled"
fi