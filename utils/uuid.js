// utils/uuid.js

/**
 * Generates a UUID v4 using the Web Crypto API
 * Works in both browser and Node.js environments
 * @returns {string} A UUID v4 string
 */
export function generateUUID() {
  // Check if running in browser with crypto support
  if (typeof window !== "undefined" && window.crypto?.randomUUID) {
    return window.crypto.randomUUID();
  }

  // Fallback for Node.js or older browsers
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  // Fallback for environments without crypto.randomUUID support
  // Note: This is less secure than the crypto API version
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}
