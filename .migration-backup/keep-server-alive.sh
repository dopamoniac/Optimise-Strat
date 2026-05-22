#!/bin/bash
# Keep the Next.js dev server alive
while true; do
  if ! curl -s -o /dev/null -w "" http://127.0.0.1:3000 2>/dev/null; then
    echo "$(date) - Server dead, restarting..." >> /tmp/keep-alive.log
    cd /home/z/my-project && nohup bun run dev > /tmp/dev.log 2>&1 &
    sleep 10
  fi
  sleep 5
done
