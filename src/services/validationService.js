const { AppError } = require('../utils/errors');
function validatePolicy(policy) {
  const errors = [];
  if (!policy || typeof policy !== 'object') throw new AppError('Policy payload must be an object', 422, 'INVALID_POLICY');
  if (!policy.policyId || typeof policy.policyId !== 'string') errors.push('policyId is required');
  if (!['AUTO', 'HOME', 'LIFE', 'COMMERCIAL'].includes(policy.policyType)) errors.push('policyType must be AUTO, HOME, LIFE or COMMERCIAL');
  if (!Number.isFinite(Number(policy.coverageAmount)) || Number(policy.coverageAmount) <= 0) errors.push('coverageAmount must be greater than zero');
  if (!Number.isInteger(Number(policy.termMonths)) || Number(policy.termMonths) < 1 || Number(policy.termMonths) > 120) errors.push('termMonths must be an integer from 1 to 120');
  if (policy.region && !/^[A-Z]{2,3}$/.test(policy.region)) errors.push('region must be a 2-3 letter uppercase code');
  if (policy.riskTier && !['LOW', 'STANDARD', 'HIGH'].includes(policy.riskTier)) errors.push('riskTier must be LOW, STANDARD or HIGH');
  if (policy.requestedDiscountPercent !== undefined && (!Number.isFinite(Number(policy.requestedDiscountPercent)) || Number(policy.requestedDiscountPercent) < 0)) errors.push('requestedDiscountPercent must be a non-negative number');
  return { valid: errors.length === 0, errors };
}
module.exports = { validatePolicy };