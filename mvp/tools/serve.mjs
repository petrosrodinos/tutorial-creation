// A small local web server for development: npm start

import { exec } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url)); // ends with a slash
const PORT = Number(process.env.PORT ?? 8080);
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.mp3': 'audio/mpeg',
};

const server = createServer(async (request, response) => {
  try {
    const { pathname } = new URL(request.url, 'http://localhost');
    const file = join(ROOT, decodeURIComponent(pathname === '/' ? '/index.html' : pathname));
    const type = TYPES[extname(file)];
    // Only website files from this folder: never .env or anything outside.
    if (!type || !file.startsWith(ROOT)) throw Error('not served');
    const content = await readFile(file);
    response.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-store' }).end(content);
  } catch {
    response.writeHead(404).end('Not found');
  }
});

server.on('error', (error) => {
  console.error(
    error.code === 'EADDRINUSE' ? `Port ${PORT} is in use. Set PORT to another number.` : error.message,
  );
  process.exit(1);
});

server.listen(PORT, '127.0.0.1', () => {
  const url = `http://localhost:${PORT}/`;
  console.log(`Tutorials: ${url}  (Ctrl+C to stop)`);
  if (process.argv.includes('--open')) {
    const open = { win32: 'start ""', darwin: 'open' }[process.platform] ?? 'xdg-open';
    exec(`${open} ${url}`);
  }
});
