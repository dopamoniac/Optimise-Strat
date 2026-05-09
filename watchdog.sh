#!/bin/bash
while true; do
  RESPONSE=$(curl -s -o /dev/null -w "%{http_code}" http://127.0.0.1:3000 2>/dev/null)
  if [ "$RESPONSE" != "200" ]; then
    echo "$(date) Server down (HTTP $RESPONSE), restarting..." >> /tmp/watchdog.log
    pkill -f "next dev" 2>/dev/null
    sleep 2
    cd /home/z/my-project && nohup npx next dev -p 3000 -H 0.0.0.0 > /tmp/dev.log 2>&1 &
    sleep 10
    echo "$(date) Restart complete" >> /tmp/watchdog.log
  fi
  sleep 2
done
