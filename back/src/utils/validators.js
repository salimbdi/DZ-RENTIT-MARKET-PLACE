/**
 * Validation utility functions
 * Reusable validators for common fields
 */

const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

const validatePassword = (password) => {
  // At least 8 characters, 1 uppercase, 1 number
  const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/
  return passwordRegex.test(password)
}

const validatePhoneNumber = (phone) => {
  // Accept various phone formats
  const phoneRegex = /^[\d\s\-+$$$$]{10,}$/
  return phoneRegex.test(phone)
}

const validateStringLength = (str, minLength = 1, maxLength = 500) => {
  return str && str.toString().trim().length >= minLength && str.toString().trim().length <= maxLength
}

const validateAlphabetic = (str) => {
  const nameRegex = /^[a-zA-Z\s\-']+$/
  return nameRegex.test(str)
}

module.exports = {
  validateEmail,
  validatePassword,
  validatePhoneNumber,
  validateStringLength,
  validateAlphabetic,
}
