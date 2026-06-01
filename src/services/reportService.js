const { calculatePremium } = require('./premiumService');
function createPolicyReport(policies, config) {
  const rows = policies.map((policy) => ({ policyId: policy.policyId, policyType: policy.policyType, ...calculatePremium(policy, config) }));
  const totalPremium = Number(rows.reduce((sum, row) => sum + row.finalPremium, 0).toFixed(2));
  return { generatedAt: new Date().toISOString(), policyCount: rows.length, totalPremium, currency: config.currency, policies: rows };
}
module.exports = { createPolicyReport };