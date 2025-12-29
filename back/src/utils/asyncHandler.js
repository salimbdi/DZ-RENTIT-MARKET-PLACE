/**
 * Async Error Handler Wrapper
 * Wraps async route handlers to automatically catch errors
 * Eliminates need for try-catch blocks in every controller
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next)
}

module.exports = { asyncHandler }
