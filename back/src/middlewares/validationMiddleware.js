/**
 * Request validation middleware
 * Validates common request payloads before they reach controllers
 */
const {
  validateEmail,
  validatePassword,
  validatePhoneNumber,
  validateStringLength,
  validateAlphabetic,
} = require("../utils/validators")

/**
 * Validate signup request
 */
const validateSignup = (req, res, next) => {
  const { email, password, firstName, lastName, phoneNumber } = req.body

  // Check required fields
  if (!email || !password || !firstName || !lastName) {
    return res.status(400).json({
      success: false,
      message: "Missing required fields: email, password, firstName, lastName",
    })
  }

  // Validate email format
  if (!validateEmail(email)) {
    return res.status(400).json({
      success: false,
      message: "Invalid email format",
    })
  }

  // Validate password strength
  if (!validatePassword(password)) {
    return res.status(400).json({
      success: false,
      message: "Password must be at least 8 characters with 1 uppercase letter and 1 number",
    })
  }

  // Validate names
  if (!validateAlphabetic(firstName) || !validateStringLength(firstName, 2, 50)) {
    return res.status(400).json({
      success: false,
      message: "First name must be 2-50 alphabetic characters",
    })
  }

  if (!validateAlphabetic(lastName) || !validateStringLength(lastName, 2, 50)) {
    return res.status(400).json({
      success: false,
      message: "Last name must be 2-50 alphabetic characters",
    })
  }

  // Validate phone if provided
  if (phoneNumber && !validatePhoneNumber(phoneNumber)) {
    return res.status(400).json({
      success: false,
      message: "Invalid phone number format",
    })
  }

  next()
}

/**
 * Validate login request
 */
const validateLogin = (req, res, next) => {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required",
    })
  }

  if (!validateEmail(email)) {
    return res.status(400).json({
      success: false,
      message: "Invalid email format",
    })
  }

  next()
}

/**
 * Validate verify email request
 */
const validateVerifyEmail = (req, res, next) => {
  const { email, code } = req.body

  if (!email || !code) {
    return res.status(400).json({
      success: false,
      message: "Email and verification code are required",
    })
  }

  if (!validateEmail(email)) {
    return res.status(400).json({
      success: false,
      message: "Invalid email format",
    })
  }

  if (!validateStringLength(code, 4, 10)) {
    return res.status(400).json({
      success: false,
      message: "Invalid verification code format",
    })
  }

  next()
}

/**
 * Validate resend code request
 */
const validateResendCode = (req, res, next) => {
  const { email } = req.body

  if (!email) {
    return res.status(400).json({
      success: false,
      message: "Email is required",
    })
  }

  if (!validateEmail(email)) {
    return res.status(400).json({
      success: false,
      message: "Invalid email format",
    })
  }

  next()
}

/**
 * Validate message request
 */
const validateMessage = (req, res, next) => {
  const { content } = req.body

  if (!content || !validateStringLength(content, 1, 5000)) {
    return res.status(400).json({
      success: false,
      message: "Message must be 1-5000 characters",
    })
  }

  next()
}

/**
 * Validate conversation creation
 */
const validateConversation = (req, res, next) => {
  const { participant2Id } = req.body

  if (!participant2Id) {
    return res.status(400).json({
      success: false,
      message: "Participant ID is required",
    })
  }

  next()
}

module.exports = {
  validateSignup,
  validateLogin,
  validateVerifyEmail,
  validateResendCode,
  validateMessage,
  validateConversation,
}
