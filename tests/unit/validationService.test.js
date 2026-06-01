const test = require('node:test');
const assert = require('node:assert/strict');
const { validatePolicy } = require('../../src/services/validationService');
test('accepts a valid policy', () => assert.equal(validatePolicy({ policyId: 'P-1', policyType: 'AUTO', coverageAmount: 1000, termMonths: 12 }).valid, true));
test('rejects invalid coverage and term', () => {
  const result = validatePolicy({ policyId: 'P-2', policyType: 'AUTO', coverageAmount: 0, termMonths: 0 });
  assert.equal(result.valid, false); assert.equal(result.errors.length, 2);
});
test('rejects unsupported risk tier', () => {
  const result = validatePolicy({ policyId: 'P-3', policyType: 'AUTO', coverageAmount: 1000, termMonths: 12, riskTier: 'EXTREME' });
  assert.equal(result.valid, false);
});
