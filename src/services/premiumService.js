const { roundMoney, assertNonNegative } = require('../utils/money');
const { getRate } = require('./ratingConfigService');
const { evaluateDiscount } = require('./discountService');
const { applyAdjustments } = require('./adjustmentRules');
function calculatePremium(policy, config) {
  assertNonNegative(policy.coverageAmount, 'coverageAmount');
  const baseRate = getRate(policy.policyType);
  const termFactor = Number(policy.termMonths) / 12;
  const riskMultiplier = ({ LOW: 0.85, STANDARD: 1, HIGH: 1.35 })[policy.riskTier || 'STANDARD'];
  if (!riskMultiplier) throw new TypeError('riskTier must be LOW, STANDARD or HIGH');
  const basePremium = roundMoney(Number(policy.coverageAmount) * baseRate * termFactor * riskMultiplier);
  const adjustment = applyAdjustments(policy, basePremium);
  const adjustedPremium = adjustment.adjustedPremium;
  const discount = evaluateDiscount({ ...policy, basePremium: adjustedPremium }, config);
  const finalPremium = roundMoney(Math.max(0, adjustedPremium - discount.discountAmount));
  return { currency: config.currency, baseRate, termFactor, riskMultiplier, basePremium, adjustment, adjustedPremium, discount, finalPremium, ratingVersion: config.ratingVersion };
}
module.exports = { calculatePremium };