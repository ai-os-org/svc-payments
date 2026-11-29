import http from 'node:http';
import { authorize } from './payments.js';

const port = Number(process.env.PORT ?? 8080);
const json = (res, code, body) => { res.writeHead(code, { 'content-type': 'application/json' }); res.end(JSON.stringify(body)); };
const readBody = (req) => new Promise((ok, fail) => {
  let s = ''; req.on('data', (c) => { s += c; }); req.on('end', () => { try { ok(s ? JSON.parse(s) : {}); } catch (e) { fail(e); } });
});

http.createServer(async (req, res) => {
  try {
    if (req.method === 'GET' && req.url === '/health') return json(res, 200, { status: 'ok' });
    if (req.method === 'POST' && req.url === '/authorize') return json(res, 200, authorize(await readBody(req)));
    return json(res, 404, { error: 'not found' });
  } catch { return json(res, 400, { error: 'bad request' }); }
}).listen(port, () => console.log(`svc-payments on :${port}`));
