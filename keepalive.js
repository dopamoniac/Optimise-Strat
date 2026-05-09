// Ultra-lightweight keepalive server
// Starts bun dev, monitors it, auto-restarts on death
const { spawn } = require('child_process');
const fs = require('fs');

const LOG = '/home/z/my-project/dev.log';
let child = null;
let restartCount = 0;

function start() {
  // Clear old log
  try { fs.writeFileSync(LOG, ''); } catch(e) {}
  
  child = spawn('bun', ['run', 'dev'], {
    cwd: '/home/z/my-project',
    stdio: ['ignore', fs.openSync(LOG, 'a'), fs.openSync(LOG, 'a')],
    detached: false,
  });

  child.on('exit', (code) => {
    restartCount++;
    if (restartCount < 500) {
      setTimeout(start, 1000);
    }
  });
}

start();
