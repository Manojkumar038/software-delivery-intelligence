const test = require('node:test');
const assert = require('node:assert/strict');
const { evaluateDiscount } = require('../../src/services/discountService');
const config = require('../../src/config');
test('declines discount above high-risk cap', () => assert.equal(evaluateDiscount({ basePremium: 100, policyType: 'AUTO', riskTier: 'HIGH', requestedDiscountPercent: 12 }, config).eligible, false));
test('declines commercial discount above policy cap', () => assert.equal(evaluateDiscount({ basePremium: 100, policyType: 'COMMERCIAL', requestedDiscountPercent: 15 }, config).appliedDiscountPercent, 0));
test('applies global configured discount ceiling', () => assert.equal(evaluateDiscount({ basePremium: 100, policyType: 'AUTO', requestedDiscountPercent: 50 }, config).appliedDiscountPercent, config.maxDiscountPercent));
