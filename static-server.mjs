import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const PORT = 3000;
const STANDALONE_DIR = '/home/z/my-project/.next/standalone';
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

function serveStatic(res, filePath) {
  if (!existsSync(filePath) || !statSync(filePath).isFile()) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }
  const ext = extname(filePath);
  const mime = MIME[ext] || 'application/octet-stream';
  try {
    const data = readFileSync(filePath);
    res.writeHead(200, { 'Content-Type': mime });
    res.end(data);
  } catch (e) {
    res.writeHead(500);
    res.end('Error reading file');
  }
}

const server = createServer((req, res) => {
  // Handle Next.js image optimization proxy
  if (req.url && req.url.includes('/_next/image')) {
    // Serve the original image directly without optimization
    const url = new URL(req.url, `http://localhost:${PORT}`);
    const imgPath = url.searchParams.get('url') || '';
    if (imgPath.startsWith('/images/')) {
      const full = join(STANDALONE_DIR, 'public', imgPath);
      serveStatic(res, full);
      return;
    }
  }
  
  // Static files (.next/static, _next/static)
  if (req.url && (req.url.startsWith('/_next/static/') || req.url.startsWith('/_next/image'))) {
    const filePath = join(STANDALONE_DIR, '.next', req.url);
    serveStatic(res, filePath);
    return;
  }
  
  // Public files (images, favicon, etc.)
  if (req.url && !req.url.startsWith('/_next')) {
    const filePath = join(STANDALONE_DIR, 'public', req.url);
    if (existsSync(filePath) && statSync(filePath).isFile()) {
      serveStatic(res, filePath);
      return;
    }
  }
  
  // SPA fallback - serve index.html for all other routes
  const indexPath = join(STANDALONE_DIR, '.next', 'server', 'app', 'index.html');
  serveStatic(res, indexPath);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Static server running on http://localhost:${PORT}`);
});
