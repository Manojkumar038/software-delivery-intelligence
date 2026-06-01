const { AppError } = require('../utils/errors');
function evaluateDiscount({ basePremium, policyType, riskTier = 'STANDARD', loyaltyYears = 0, requestedDiscountPercent = 0 }, config) {
  const requested = Number(requestedDiscountPercent);
  if (!Number.isFinite(requested) || requested < 0) throw new AppError('Discount percent must be a non-negative number', 422, 'INVALID_DISCOUNT');
  const eligibility = [];
  let eligible = true;
  if (policyType === 'COMMERCIAL' && requested > 10) { eligible = false; eligibility.push('Commercial policies are capped at 10% discretionary discount'); }
  if (riskTier === 'HIGH' && requested > 5) { eligible = false; eligibility.push('High-risk policies are capped at 5% discount'); }
  if (loyaltyYears >= 5) eligibility.push('Loyalty discount eligible');
  const applied = eligible ? Math.min(requested, config.maxDiscountPercent) : 0;
  return { eligible, requestedDiscountPercent: requested, appliedDiscountPercent: applied, discountAmount: Number((basePremium * applied / 100).toFixed(2)), reasons: eligibility };
}
module.exports = { evaluateDiscount };