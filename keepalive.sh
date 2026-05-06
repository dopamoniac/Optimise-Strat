#!/bin/bash
# Keep-alive script for dev server in memory-constrained sandbox
cd /home/z/my-project

while true; do
  # Clean up stale processes
  pkill -f "node.*3000" 2>/dev/null
  pkill -f "next" 2>/dev/null
  sleep 1
  
  # Start the production standalone server
  cd /home/z/my-project/.next/standalone
  NODE_OPTIONS="--max-old-space-size=192" PORT=3000 node server.js > /home/z/my-project/dev.log 2>&1 &
  SERVER_PID=$!
  
  # Wait for server to die or be killed
  wait $SERVER_PID 2>/dev/null
  
  echo "Server died, restarting in 2s..." >> /home/z/my-project/dev.log
  sleep 2
done
