import { logger } from '../utils/logger.js';

export function notFound(req, res) {
  res.status(404).json({
    success: false,
    message: `Not found: ${req.method} ${req.originalUrl}`,
  });
}

export function errorHandler(err, req, res, next) {
  const status = err.statusCode || 500;
  logger.error(
    { err, status, path: req.originalUrl, method: req.method },
    'Unhandled error',
  );

  res.status(status).json({
    success: false,
    message:
      process.env.NODE_ENV === 'production'
        ? 'Something went wrong'
        : err.message,
  });
}

