const { AppError } = require('../utils/errors');
const { getAdjustmentRules } = require('./adjustmentRules');
const rates = Object.freeze({ AUTO: 0.042, HOME: 0.018, LIFE: 0.011, COMMERCIAL: 0.036 });
function getRate(policyType) {
  if (!rates[policyType]) throw new AppError(`Unsupported policy type: ${policyType}`, 422, 'UNSUPPORTED_POLICY_TYPE');
  return rates[policyType];
}
function getRatingConfiguration() { return { version: '2026.08', baseRates: rates, supportedPolicyTypes: Object.keys(rates), adjustmentRules: getAdjustmentRules() }; }
module.exports = { getRate, getRatingConfiguration };
