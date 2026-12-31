#!/usr/bin/env node
// Serves dist/site the way GitHub Pages does: under /trakki-ds/, with
// 404.html for unknown paths. No dependencies.
//
//   npm run site   → build, then serve on http://localhost:4500/trakki-ds/
//
// A phone on the same Wi-Fi can open it at this computer's address.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { networkInterfaces } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist', 'site');
const base = process.env.SITE_BASE ?? '/trakki-ds/';
const port = Number(process.env.PORT ?? 4500);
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
};

createServer(async (req, res) => {
  const { pathname, search } = new URL(req.url ?? '/', 'http://localhost');
  if (pathname === '/') return res.writeHead(302, { Location: base }).end();
  let status = 200;
  let file = path.join(root, '404.html');
  try {
    if (!pathname.startsWith(base)) throw new Error('outside the site');
    let wanted = path.join(root, decodeURIComponent(pathname.slice(base.length)));
    if (wanted !== root && !wanted.startsWith(root + path.sep)) throw new Error('outside the folder');
    if ((await stat(wanted)).isDirectory()) {
      if (!pathname.endsWith('/')) return res.writeHead(301, { Location: `${pathname}/${search}` }).end();
      wanted = path.join(wanted, 'index.html');
      await stat(wanted);
    }
    file = wanted;
  } catch {
    status = 404;
  }
  try {
    const body = await readFile(file);
    res.writeHead(status, { 'Content-Type': types[path.extname(file)] ?? 'application/octet-stream' }).end(body);
  } catch {
    res.writeHead(404).end('Not found. Run `npm run site:build` first.');
  }
}).listen(port, () => {
  console.log(`This computer: http://localhost:${port}${base}`);
  for (const net of Object.values(networkInterfaces()).flat()) {
    if (net?.family === 'IPv4' && !net.internal) console.log(`Same Wi-Fi:    http://${net.address}:${port}${base}`);
  }
});
