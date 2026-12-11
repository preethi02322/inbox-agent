// Central error handler
const errorHandler = (err, req, res, next) => {
  const isObject = err && typeof err === 'object';
  const message =
    (err instanceof Error) ||
    (isObject && typeof err.message === 'string' && err.message)
      ? err.message
      : typeof err === 'string' && err
        ? err
        : 'Internal Server Error';
  const error = err instanceof Error ? err : new Error(message);
  console.error(error.stack);
  const rawStatus = isObject ? (err.status ?? err.statusCode) : undefined;
  const status =
    Number.isInteger(rawStatus) && rawStatus >= 400 && rawStatus <= 599
      ? rawStatus
      : 500;
  res.status(status).json({
    error: {
      message: error.message || 'Internal Server Error',
      ...(process.env.NODE_ENV === 'development' && { stack: error.stack })
    }
  });
};

module.exports = errorHandler;
