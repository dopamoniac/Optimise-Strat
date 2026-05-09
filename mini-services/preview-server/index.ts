// Lightweight static file server for preview
// Serves the pre-built Next.js standalone output

import { join, extname } from 'node:path';
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';

const PORT = 3000;
const BASE_DIR = join(import.meta.dir, '../../.next/standalone');
const PUBLIC_DIR = join(BASE_DIR, 'public');
const STATIC_DIR = join(BASE_DIR, '.next/static');

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.map': 'application/json; charset=utf-8',
};

function getMimeType(filePath: string): string {
  const ext = extname(filePath).toLowerCase();
  return MIME_TYPES[ext] || 'application/octet-stream';
}

function serveFile(response: Response, filePath: string, status = 200): void {
  try {
    if (!existsSync(filePath) || !statSync(filePath).isFile()) {
      response.status(404).send('Not found');
      return;
    }
    const data = readFileSync(filePath);
    response.status(status).header('Content-Type', getMimeType(filePath)).send(data);
  } catch (e) {
    response.status(500).send('Error');
  }
}

const server = Bun.serve({
  port: PORT,
  hostname: '0.0.0.0',
  fetch(req) {
    const url = new URL(req.url);
    const path = url.pathname;

    // Serve _next/static files
    if (path.startsWith('/_next/static/')) {
      const filePath = join(STATIC_DIR, path.replace('/_next/static/', ''));
      return new Response(readFileSync(filePath), {
        headers: { 'Content-Type': getMimeType(filePath) },
      });
    }

    // Serve _next/image - redirect to actual image
    if (path.startsWith('/_next/image')) {
      const imgPath = url.searchParams.get('url');
      if (imgPath && imgPath.startsWith('/images/')) {
        const filePath = join(PUBLIC_DIR, imgPath);
        if (existsSync(filePath)) {
          return new Response(readFileSync(filePath), {
            headers: { 'Content-Type': getMimeType(filePath) },
          });
        }
      }
    }

    // Serve public files (images, favicon, etc.)
    if (!path.startsWith('/_next') && !path.startsWith('/api')) {
      const filePath = join(PUBLIC_DIR, path);
      if (existsSync(filePath) && statSync(filePath).isFile()) {
        return new Response(readFileSync(filePath), {
          headers: { 'Content-Type': getMimeType(filePath) },
        });
      }
    }

    // SPA fallback: serve the pre-rendered index.html for all other routes
    const indexPath = join(BASE_DIR, '.next/server/app/index.html');
    if (existsSync(indexPath)) {
      const html = readFileSync(indexPath, 'utf-8');

      // Rewrite asset paths from /_next/static to the actual chunk directory
      const chunksDir = readdirSync(join(STATIC_DIR)).find(d => d.length === 20);
      let processed = html;
      if (chunksDir) {
        processed = html.replace(/\/_next\/static\//g, `/_next/static/${chunksDir}/`);
      }

      return new Response(processed, {
        headers: { 'Content-Type': 'text/html; charset=utf-8' },
      });
    }

    return new Response('Server starting...', { status: 503 });
  },
});

console.log(`Preview server running on http://localhost:${PORT}`);
