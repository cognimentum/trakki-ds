#!/usr/bin/env node
// Serves the production build of the showcase app (dist/transit-app/browser)
// on a local port, with the single-page-app fallback: any path that isn't a
// file gets index.html, so /lines/2 works on refresh. No dependencies.
//
//   npm run app:share   → build, then serve on http://localhost:4400
//   ngrok http 4400     → a temporary public link (stop with Ctrl-C)
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist', 'transit-app', 'browser');
const port = Number(process.env.PORT ?? 4400);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.ico': 'image/x-icon',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.txt': 'text/plain; charset=utf-8',
};

createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', 'http://localhost');
  // Resolve inside the build folder only
  let file = path.join(root, path.normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, ''));
  if (!file.startsWith(root)) file = path.join(root, 'index.html');
  try {
    if (!(await stat(file)).isFile()) throw new Error('not a file');
  } catch {
    file = path.join(root, 'index.html'); // client-side route
  }
  try {
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] ?? 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404).end('Not found — run `npx ng build transit-app` first.');
  }
}).listen(port, () => console.log(`Serving the app on http://localhost:${port}`));
