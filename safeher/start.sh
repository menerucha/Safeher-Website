#!/bin/bash
echo "🛡️ Starting SafeHer..."
echo ""
echo "Starting backend on port 5000..."
cd backend && npm install && npm start &
sleep 3
echo ""
echo "Starting frontend on port 3000..."
cd ../frontend && npm install && npm run dev
