const { AppError } = require('../utils/errors');
function validateBody(requiredFields) {
  return (req, res, next) => {
    const missing = requiredFields.filter((field) => req.body?.[field] === undefined || req.body?.[field] === null);
    if (missing.length) return next(new AppError(`Missing required fields: ${missing.join(', ')}`, 400, 'VALIDATION_ERROR', { missing }));
    next();
  };
}
module.exports = { validateBody };