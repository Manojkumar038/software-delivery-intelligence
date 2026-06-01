const test = require('node:test');
const assert = require('node:assert/strict');
const controller = require('../../src/controllers/ratingController');
const { validateBody } = require('../../src/middleware/validate');
function mockResponse() {
  return { statusCode: 200, body: null, status(code) { this.statusCode = code; return this; }, json(body) { this.body = body; return this; } };
}
test('quote controller integrates validation and premium services', () => {
  const res = mockResponse();
  controller.quote({ body: { policyId: 'P-100', policyType: 'AUTO', coverageAmount: 10000, termMonths: 12, riskTier: 'STANDARD' } }, res);
  assert.equal(res.statusCode, 200); assert.equal(res.body.finalPremium, 420);
});
test('quote controller rejects invalid policy data', () => {
  const res = mockResponse();
  controller.quote({ body: { policyId: 'P-101', policyType: 'AUTO', coverageAmount: 0, termMonths: 12 } }, res);
  assert.equal(res.statusCode, 422); assert.equal(res.body.error.code, 'INVALID_POLICY');
});
test('configuration controller exposes rating rates and extension rules', () => {
  const res = mockResponse(); controller.configuration({}, res);
  assert.ok(res.body.baseRates.AUTO > 0); assert.ok(Array.isArray(res.body.adjustmentRules));
});
test('report controller calculates aggregate portfolio premium', () => {
  const res = mockResponse();
  controller.report({ body: { policies: [{ policyId: 'P-1', policyType: 'HOME', coverageAmount: 100000, termMonths: 12 }] } }, res);
  assert.equal(res.statusCode, 200); assert.equal(res.body.policyCount, 1); assert.equal(res.body.totalPremium, 1800);
});
test('request validation middleware reports missing quote fields', () => {
  let received = null;
  validateBody(['policyId','policyType'])({ body: { policyId: 'P-1' } }, {}, (err) => { received = err; });
  assert.equal(received.code, 'VALIDATION_ERROR'); assert.deepEqual(received.details.missing, ['policyType']);
});
