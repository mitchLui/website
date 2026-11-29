import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const contentTypes = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf'
};

export const buildDirectory = path.join(import.meta.dirname, '../build/client');

export const serveBuild = () => new Promise(resolve => {
  const server = createServer(async (request, response) => {
    let file = path.join(buildDirectory, decodeURIComponent(new URL(request.url, 'http://localhost').pathname));
    try {
      if ((await stat(file)).isDirectory()) {
        file = path.join(file, 'index.html');
      }
      response.writeHead(200, { 'content-type': contentTypes[path.extname(file)] ?? 'application/octet-stream' }).end(await readFile(file));
    } catch {
      response.writeHead(404).end();
    }
  }).listen(0, () => resolve({ origin: `http://localhost:${server.address().port}`, close: () => server.close() }));
});
