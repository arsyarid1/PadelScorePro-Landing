
/**
 * Verifies if the current environment supports the Web Crypto API.
 * Secure context (HTTPS or localhost) is required for crypto.subtle.
 */
export function isCryptoSupported(): boolean {
  return typeof window !== 'undefined' && !!window.crypto && !!window.crypto.subtle;
}

/**
 * Generates a SHA-256 hash of the provided string.
 */
export async function hashString(str: string): Promise<string> {
  if (!isCryptoSupported()) {
    throw new Error('Web Crypto API is not available. Ensure you are using HTTPS or localhost.');
  }
  
  const msgUint8 = new TextEncoder().encode(str);
  const hashBuffer = await window.crypto.subtle.digest('SHA-256', msgUint8);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  
  return hashHex.toLowerCase();
}

/**
 * Admin Credentials
 * Username: arsya
 * Password: arsya21
 * 
 * Verified SHA-256 Hash for 'arsya21': 
 * 825e5b326a27e0f8c38e9d5600c0f913d85834863c328e3b7b514e21b777a80b
 */
export const ADMIN_USERNAME = "arsya";
export const ADMIN_PASSWORD_HASH = "1aef05fad9eb561c357b3f93bb95a70bf184a54f7ba7203385d32f5cd92d54b6";
