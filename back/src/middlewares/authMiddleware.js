const jwt = require("jsonwebtoken")

/**
 * Refactored to async/await pattern for better error handling
 * Middleware to verify JWT token
 * Protects routes that require authentication
 */
exports.authenticateToken = async (req, res, next) => {
  try {
    // Get token from header
    const authHeader = req.headers["authorization"]
    const token = authHeader && authHeader.split(" ")[1] // Bearer TOKEN

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Access denied. No token provided.",
      })
    }

    // Verify token
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET)
      // Add user info to request
      req.userId = decoded.userId
      req.userEmail = decoded.email
      next()
    } catch (error) {
      if (error.name === "TokenExpiredError") {
        return res.status(401).json({
          success: false,
          message: "Token has expired",
        })
      }
      return res.status(403).json({
        success: false,
        message: "Invalid token",
      })
    }
  } catch (error) {
    console.error("Auth middleware error:", error)
    return res.status(500).json({
      success: false,
      message: "Authentication error",
    })
  }
}
