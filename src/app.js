const http = require('node:http');

function createServer() {
  return http.createServer((req, res) => {
    const routes = {
      '/': { message: 'Salam mn DevOps demo' },
      '/health': { status: 'ok' },
    };
    const body = routes[req.url];
    res.writeHead(body ? 200 : 404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(body || { error: 'not found' }));
  });
}

module.exports = { createServer };
