import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';

const port = Number(process.env.PORT ?? 4174);
const root = normalize(join(import.meta.dirname, '..', 'dist'));
const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.hbc': 'application/octet-stream',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
};

if (!existsSync(root)) {
  throw new Error('Preview build not found. Run "npm run build" first.');
}

createServer((request, response) => {
  const pathname = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname);
  const requestedPath = normalize(join(root, pathname === '/' ? 'index.html' : pathname));
  const isSafePath = requestedPath.startsWith(root);
  const filePath =
    isSafePath && existsSync(requestedPath) && statSync(requestedPath).isFile()
      ? requestedPath
      : join(root, 'index.html');

  response.writeHead(200, {
    'Content-Type': contentTypes[extname(filePath)] ?? 'application/octet-stream',
    'Cache-Control': 'no-store',
  });
  createReadStream(filePath).pipe(response);
}).listen(port, '127.0.0.1', () => {
  console.log(`NexactCAD Mobile preview: http://127.0.0.1:${port}`);
});
