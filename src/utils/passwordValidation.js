/**
 * Validates a password based on specific rules.
 * @param {string} password The password string to validate.
 * @returns {string|null} An error message if invalid, or null if valid.
 */
export const validatePassword = (password) => {
  if (password.length < 6) {
    return 'Password must be at least 6 characters long.';
  }
  if (!/[A-Z]/.test(password)) {
    return 'Password must contain at least one uppercase letter.';
  }
  if (!/[a-z]/.test(password)) {
    return 'Password must contain at least one lowercase letter.';
  }
  return null;
};