#!/bin/bash

echo "🏋️ Starting Athlete Strength Testing App Server..."
echo

# Check if Python is available
if ! command -v python3 &> /dev/null; then
    if ! command -v python &> /dev/null; then
        echo "❌ Python is not installed or not in PATH"
        echo "💡 Please install Python 3 from https://python.org"
        echo "💡 Or use any other local web server"
        exit 1
    else
        PYTHON_CMD="python"
    fi
else
    PYTHON_CMD="python3"
fi

# Start the server
echo "🚀 Starting server..."
$PYTHON_CMD server.py
