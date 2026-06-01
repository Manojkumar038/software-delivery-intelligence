const defaults = {
  port: Number(process.env.PORT || 3000),
  currency: process.env.DEFAULT_CURRENCY || 'USD',
  maxDiscountPercent: Number(process.env.MAX_DISCOUNT_PERCENT || 30),
  ratingVersion: process.env.RATING_VERSION || '2026.08'
};
function validateConfig(config = defaults) {
  if (!Number.isInteger(config.port) || config.port < 1 || config.port > 65535) throw new Error('PORT must be a valid TCP port');
  if (!Number.isFinite(config.maxDiscountPercent) || config.maxDiscountPercent < 0 || config.maxDiscountPercent > 100) throw new Error('MAX_DISCOUNT_PERCENT must be between 0 and 100');
  if (!/^[A-Z]{3}$/.test(config.currency)) throw new Error('DEFAULT_CURRENCY must be a 3-letter currency code');
  return Object.freeze({ ...config });
}
module.exports = { ...validateConfig(), validateConfig };
