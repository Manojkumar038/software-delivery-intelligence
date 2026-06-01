const test = require('node:test');
const assert = require('node:assert/strict');
const { calculatePremium } = require('../../src/services/premiumService');
const config = require('../../src/config');
test('calculates auto premium with no discount', () => {
  const result = calculatePremium({ policyType: 'AUTO', coverageAmount: 10000, termMonths: 12, requestedDiscountPercent: 0 }, config);
  assert.equal(result.basePremium, 420); assert.equal(result.finalPremium, 420);
});
test('applies eligible home discount', () => {
  const result = calculatePremium({ policyType: 'HOME', coverageAmount: 100000, termMonths: 12, requestedDiscountPercent: 10 }, config);
  assert.equal(result.finalPremium, 1620);
});
test('rejects unsupported risk tier', () => {
  assert.throws(() => calculatePremium({ policyType: 'AUTO', coverageAmount: 1, termMonths: 12, riskTier: 'UNKNOWN' }, config));
});
