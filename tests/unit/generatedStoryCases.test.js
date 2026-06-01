const test = require('node:test');
const assert = require('node:assert/strict');
const { calculatePremium } = require('../../src/services/premiumService');
const config = require('../../src/config');

  test('STORY-301 regression 001: AUTO 6m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-001', policyType: 'AUTO', coverageAmount: 1373, termMonths: 6, riskTier: 'LOW', requestedDiscountPercent: 0, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 24.51) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 24.51) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });
