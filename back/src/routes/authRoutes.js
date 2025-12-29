const express = require("express")
const { signup, verifyEmail, resendVerificationCode, login, getProfile } = require("../controllers/authController")
const { authenticateToken } = require("../middlewares/authMiddleware")
const { googleAuth } = require("../controllers/googleAuthController")
const {
  validateSignup,
  validateLogin,
  validateVerifyEmail,
  validateResendCode,
} = require("../middlewares/validationMiddleware")

const router = express.Router()

/**
 * @route   POST /api/auth/signup
 * @desc    Register a new user
 * @access  Public
 */
router.post("/signup", validateSignup, signup)

/**
 * @route   POST /api/auth/google
 * @desc    Authenticate with Google
 * @access  Public
 */
router.post("/google", googleAuth)

/**
 * @route   POST /api/auth/verify-email
 * @desc    Verify user's email with code
 * @access  Public
 */
router.post("/verify-email", validateVerifyEmail, verifyEmail)

/**
 * @route   POST /api/auth/resend-code
 * @desc    Resend verification code
 * @access  Public
 */
router.post("/resend-code", validateResendCode, resendVerificationCode)

/**
 * @route   POST /api/auth/login
 * @desc    Login user
 * @access  Public
 */
router.post("/login", validateLogin, login)

/**
 * @route   GET /api/auth/profile
 * @desc    Get current user profile
 * @access  Private (requires authentication)
 */
router.get("/profile", authenticateToken, getProfile)

module.exports = router
