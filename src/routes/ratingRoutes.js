const express = require('express');
const controller = require('../controllers/ratingController');
const { validateBody } = require('../middleware/validate');
const router = express.Router();
router.get('/config', controller.configuration);
router.post('/policies/validate', controller.validate);
router.post('/ratings/quote', validateBody(['policyId', 'policyType', 'coverageAmount', 'termMonths']), controller.quote);
router.post('/reports/policies', controller.report);
module.exports = router;