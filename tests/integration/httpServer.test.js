const test = require('node:test');
const assert = require('node:assert/strict');
let app = null;
try { app = require('../../src/app'); } catch (error) {
  if (error.code !== 'MODULE_NOT_FOUND') throw error;
}
if (!app) {
  test('HTTP integration suite (run npm install to enable Express)', { skip: 'Express dependency is not installed in this build environment' }, () => {});
} else {
  async function withServer(t, callback) {
    const server = app.listen(0);
    await new Promise((resolve) => server.once('listening', resolve));
    t.after(() => new Promise((resolve, reject) => server.close((err) => err ? reject(err) : resolve())));
    await callback(`http://127.0.0.1:${server.address().port}`);
  }
  test('GET /health returns service status', async (t) => withServer(t, async (base) => {
    const response = await fetch(`${base}/health`);
    assert.equal(response.status, 200);
    assert.equal((await response.json()).status, 'ok');
  }));
  test('POST /api/v1/ratings/quote returns calculated premium', async (t) => withServer(t, async (base) => {
    const response = await fetch(`${base}/api/v1/ratings/quote`, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ policyId: 'HTTP-100', policyType: 'AUTO', coverageAmount: 10000, termMonths: 12, riskTier: 'STANDARD' })
    });
    assert.equal(response.status, 200);
    assert.equal((await response.json()).finalPremium, 420);
  }));
}
