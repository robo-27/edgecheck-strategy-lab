const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = __dirname;
const PORT = Number(process.env.PORT || 3000);
const mime = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml' };

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'content-type': 'application/json; charset=utf-8' });
    return res.end(JSON.stringify({ error: 'Method not allowed.' }));
  }
  let requested;
  try { requested = url.pathname === '/' ? 'index.html' : decodeURIComponent(url.pathname.slice(1)); }
  catch {
    res.writeHead(400);
    return res.end('Bad request.');
  }
  const filename = path.resolve(ROOT, requested);
  if (!filename.startsWith(ROOT + path.sep) || path.relative(ROOT, filename).split(path.sep).some(part => part.startsWith('.'))) {
    res.writeHead(403);
    return res.end('Forbidden.');
  }
  fs.readFile(filename, (error, content) => {
    if (error) {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
      return res.end('Not found.');
    }
    res.writeHead(200, { 'content-type': mime[path.extname(filename)] || 'application/octet-stream', 'x-content-type-options': 'nosniff' });
    res.end(req.method === 'HEAD' ? undefined : content);
  });
});

server.listen(PORT, '127.0.0.1', () => console.log(`EdgeCheck is running at http://localhost:${PORT}`));
