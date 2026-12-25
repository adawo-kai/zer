// node serve.mjs [порт] — показывает dist у себя на компьютере
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const T = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2' }, R = path.resolve('dist'), P = +process.argv[2] || 5183;
http.createServer((q, s) => {
  let f = path.join(R, decodeURIComponent(new URL(q.url, 'http://x').pathname)), c = 200; if (!f.startsWith(R)) { s.writeHead(403); return s.end(); }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html'); if (!fs.existsSync(f)) { console.log('нет файла', q.url); s.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }); return s.end('Нет такой страницы'); }
  s.writeHead(c, { 'content-type': T[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-cache' }); fs.createReadStream(f).on('error', () => s.destroy()).pipe(s);
}).listen(P, '127.0.0.1', () => console.log(`http://localhost:${P}`));
