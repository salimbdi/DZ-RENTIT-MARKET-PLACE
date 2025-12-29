/**
 * Generate a random verification code
 * @param {number} length - Length of the code (default: 6)
 * @returns {string} - Random numeric code
 */
const generateVerificationCode = (length = 6) => {
  let code = '';
  for (let i = 0; i < length; i++) {
    code += Math.floor(Math.random() * 10);
  }
  return code;
};

module.exports = { generateVerificationCode };
