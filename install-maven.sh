#!/bin/bash
echo "📝 Installing Maven via Homebrew..."
echo ""

if command -v brew &> /dev/null; then
    brew install maven
    echo ""
    echo "✅ Maven installed successfully!"
    echo ""
    echo "Now try running:"
    echo "  cd /Users/kinjalrele/Documents/github/task-manager-app"
    echo "  ./start.sh"
else
    echo "❌ Homebrew not found. Please install from: https://brew.sh"
    echo ""
    echo "Or install Maven manually from: https://maven.apache.org/download.cgi"
fi
