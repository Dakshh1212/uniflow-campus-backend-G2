// Simple in-memory mock storage for login attempts
export const loginAttempts = [];

export function createLoginAttempt({ identifier = 'unknown', success = false, ip = null, userAgent = null, timestamp = Date.now() } = {}) {
  const attempt = { id: `${timestamp}-${Math.random().toString(36).slice(2,8)}`, identifier, success, ip, userAgent, timestamp };
  loginAttempts.push(attempt);
  return attempt;
}
