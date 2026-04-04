#!/bin/bash

echo "=========================================="
echo "  Portfolio Website - Local Runner (Bash)"
echo "=========================================="
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "[1/2] node_modules not found. Installing dependencies..."
    npm install
    if [ $? -ne 0 ]; then
        echo ""
        echo "ERROR: npm install failed. Please check your internet connection and Node.js installation."
        exit 1
    fi
else
    echo "[1/2] node_modules found. Skipping install."
fi

echo "[2/2] Starting development server..."
echo ""
echo "The website will be available at http://localhost:3000"
echo "Press Ctrl+C to stop the server."
echo ""

npm run dev
