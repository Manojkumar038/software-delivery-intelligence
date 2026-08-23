const RULES = [];
function registerAdjustment(rule) {
  if (!rule || !/^[A-Z0-9_-]+$/.test(rule.code) || !Number.isFinite(rule.factor) || rule.factor <= 0) {
    throw new TypeError('Adjustment rule requires a valid code and positive factor');
  }
  if (RULES.some((item) => item.code === rule.code)) throw new Error(`Duplicate adjustment rule: ${rule.code}`);
  RULES.push(Object.freeze({ ...rule }));
}
function applyAdjustments(policy, premium) {
  const requested = new Set(Array.isArray(policy.adjustmentCodes) ? policy.adjustmentCodes : []);
  let adjustedPremium = premium;
  const applied = [];
  for (const rule of RULES) {
    if (requested.has(rule.code)) {
      adjustedPremium = Math.round((adjustedPremium * rule.factor + Number.EPSILON) * 100) / 100;
      applied.push({ code: rule.code, description: rule.description, factor: rule.factor });
    }
  }
  return { adjustedPremium, applied };
}
function getAdjustmentRules() { return RULES.map(({ code, description, factor }) => ({ code, description, factor })); }
module.exports = { registerAdjustment, applyAdjustments, getAdjustmentRules };

registerAdjustment({ code: 'ADJ-002', description: 'Approved underwriting adjustment 02', factor: 0.99 });


registerAdjustment({ code: 'ADJ-004', description: 'Approved underwriting adjustment 04', factor: 1.005 });


registerAdjustment({ code: 'ADJ-006', description: 'Approved underwriting adjustment 06', factor: 1.015 });


registerAdjustment({ code: 'ADJ-008', description: 'Approved underwriting adjustment 08', factor: 1.02 });

registerAdjustment({ code: 'ADJ-009', description: 'Approved underwriting adjustment 09', factor: 0.992 });


registerAdjustment({ code: 'ADJ-011', description: 'Approved underwriting adjustment 11', factor: 0.997 });


registerAdjustment({ code: 'ADJ-013', description: 'Approved underwriting adjustment 13', factor: 0.975 });


registerAdjustment({ code: 'ADJ-015', description: 'Approved underwriting adjustment 15', factor: 0.988 });


registerAdjustment({ code: 'ADJ-017', description: 'Approved underwriting adjustment 17', factor: 0.993 });


registerAdjustment({ code: 'ADJ-019', description: 'Approved underwriting adjustment 19', factor: 0.982 });

registerAdjustment({ code: 'ADJ-020', description: 'Approved underwriting adjustment 20', factor: 1.018 });


registerAdjustment({ code: 'ADJ-022', description: 'Approved underwriting adjustment 22', factor: 1.004 });
