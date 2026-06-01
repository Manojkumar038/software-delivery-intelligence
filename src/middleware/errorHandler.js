const { AppError } = require('../utils/errors');
function notFound(req, res, next) { next(new AppError(`Route not found: ${req.method} ${req.path}`, 404, 'NOT_FOUND')); }
function errorHandler(err, req, res, next) {
  const status = err instanceof AppError ? err.statusCode : 500;
  const body = { error: { code: err.code || 'INTERNAL_ERROR', message: status === 500 ? 'An unexpected error occurred' : err.message } };
  if (err.details) body.error.details = err.details;
  if (process.env.NODE_ENV !== 'test' && status === 500) console.error(err);
  res.status(status).json(body);
}
module.exports = { notFound, errorHandler };