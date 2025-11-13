function notFoundHandler(req, res, next) {
  res.status(404).json({ message: 'Route not found' });
}

function errorHandler(err, req, res, next) {
  console.error(err);

  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map(e => e.message);
    return res.status(400).json({ message: 'Validation error', errors: messages });
  }

  if (err.code && err.code === 11000) {
    return res.status(400).json({ message: 'Duplicate value error', error: err.keyValue });
  }

  if (err.message && err.message.startsWith('Failed')) {
    return res.status(500).json({ message: err.message });
  }

  res.status(500).json({ message: err.message || 'Unexpected error' });
}

module.exports = { notFoundHandler, errorHandler };
