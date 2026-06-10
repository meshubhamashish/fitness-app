import { randomBytes, scryptSync, timingSafeEqual } from 'crypto';

/**
 * Lightweight password hashing using Node's built-in crypto (scrypt).
 * No external dependency. Each password gets a random salt.
 */
export function hashPassword(password: string): {
  salt: string;
  passwordHash: string;
} {
  const salt = randomBytes(16).toString('hex');
  const passwordHash = scryptSync(password, salt, 64).toString('hex');
  return { salt, passwordHash };
}

export function verifyPassword(
  password: string,
  salt: string,
  passwordHash: string,
): boolean {
  if (!salt || !passwordHash) return false;
  const candidate = scryptSync(password, salt, 64);
  const stored = Buffer.from(passwordHash, 'hex');
  if (candidate.length !== stored.length) return false;
  return timingSafeEqual(candidate, stored);
}
