const test = require('node:test');
const assert = require('node:assert');
const { createServer } = require('../src/app');

async function get(path) {
  const server = createServer().listen(0);
  const res = await fetch(`http://127.0.0.1:${server.address().port}${path}`);
  const body = await res.json();
  server.close();
  return { status: res.status, body };
}

test('/health kayrje3 ok', async () => {
  const { status, body } = await get('/health');
  assert.strictEqual(status, 200);
  assert.strictEqual(body.status, 'ok');
});

test('route ma kaynach kayrje3 404', async () => {
  const { status } = await get('/walo');
  assert.strictEqual(status, 404);
});
