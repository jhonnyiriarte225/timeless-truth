#!/bin/bash

echo "🚀 Starting Devotional PWA Server..."
echo ""
echo "📍 Project path: /Users/jhonny/Documents/Notes/timeless-truth"
echo ""
echo "🌐 Server options:"
echo "   1. Python 3: python3 -m http.server 8000"
echo "   2. Python 2: python -m SimpleHTTPServer 8000"
echo "   3. Node.js:  npx http-server"
echo ""
echo "Opening with Python 3..."
cd /Users/jhonny/Documents/Notes/timeless-truth
python3 -m http.server 8000 &
SERVER_PID=$!

sleep 2
echo ""
echo "✅ Server running at: http://localhost:8000"
echo "📱 Open this URL in your browser to view the app"
echo ""
echo "🛠️  Development tips:"
echo "   - Toggle dark mode with the moon icon"
echo "   - Add devotionals with the + button"
echo "   - Install as app from browser menu"
echo "   - Works offline after first visit"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

wait $SERVER_PID
