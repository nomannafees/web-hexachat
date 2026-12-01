export const DISAPPEARING_OPTIONS = [0, 60, 86400, 604800, 7776000]; // off, 24h, 7d, 90d

// Expiry date for a new message in this conversation (null when the timer is off).
export function expiryFor(conversation) {
  const seconds = Number(conversation?.disappearingSeconds) || 0;
  return seconds > 0 ? new Date(Date.now() + seconds * 1000) : null;
}

// Use as `expiresAt: notExpired()` in queries. Matches messages with no expiry or a future one.
export const notExpired = () => ({ $not: { $lte: new Date() } });