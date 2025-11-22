/**
 * Client-side token storage using localStorage
 * Used by axios interceptors and client components
 */

import { TOKEN_KEYS } from "./tokenKeys";

/**
 * Get access token (synchronous)
 */
export function getAccessToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEYS.ACCESS_TOKEN);
}

/**
 * Set access token
 */
export function setAccessToken(token: string): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(TOKEN_KEYS.ACCESS_TOKEN, token);
}

/**
 * Get refresh token (synchronous)
 */
export function getRefreshToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEYS.REFRESH_TOKEN);
}

/**
 * Set refresh token
 */
export function setRefreshToken(token: string): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(TOKEN_KEYS.REFRESH_TOKEN, token);
}

/**
 * Get user data (synchronous)
 */
export function getUser(): any | null {
  if (typeof window === "undefined") return null;
  const user = localStorage.getItem(TOKEN_KEYS.USER);
  return user ? JSON.parse(user) : null;
}

/**
 * Set user data
 */
export function setUser(user: any): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(TOKEN_KEYS.USER, JSON.stringify(user));
}

/**
 * Set both tokens at once
 */
export function setTokens(accessToken: string, refreshToken: string): void {
  setAccessToken(accessToken);
  setRefreshToken(refreshToken);
}

/**
 * Clear all auth data
 */
export function clearAll(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(TOKEN_KEYS.ACCESS_TOKEN);
  localStorage.removeItem(TOKEN_KEYS.REFRESH_TOKEN);
  localStorage.removeItem(TOKEN_KEYS.USER);
}

/**
 * Check if user is authenticated (has access token)
 */
export function isAuthenticated(): boolean {
  return !!getAccessToken();
}
