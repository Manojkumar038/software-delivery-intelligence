const config = require('../config');
const { validatePolicy } = require('../services/validationService');
const { calculatePremium } = require('../services/premiumService');
const { getRatingConfiguration } = require('../services/ratingConfigService');
const { createPolicyReport } = require('../services/reportService');
function validate(req, res) { res.json(validatePolicy(req.body)); }
function quote(req, res) {
  const result = validatePolicy(req.body);
  if (!result.valid) return res.status(422).json({ error: { code: 'INVALID_POLICY', message: 'Policy validation failed', details: result.errors } });
  res.json({ policyId: req.body.policyId, ...calculatePremium(req.body, config) });
}
function configuration(req, res) { res.json(getRatingConfiguration()); }
function report(req, res) {
  if (!Array.isArray(req.body.policies)) return res.status(400).json({ error: { code: 'VALIDATION_ERROR', message: 'policies must be an array' } });
  const invalid = req.body.policies.map(validatePolicy).filter((r) => !r.valid);
  if (invalid.length) return res.status(422).json({ error: { code: 'INVALID_POLICY', message: 'One or more policies are invalid', details: invalid } });
  res.json(createPolicyReport(req.body.policies, config));
}
module.exports = { validate, quote, configuration, report };