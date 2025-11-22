/**
 * Token Refresh Manager
 * Handles automatic token refresh logic
 */

import { refreshService } from "~/services/refreshService";
import * as TokenStorage from "./tokenStorage";

let isRefreshing = false;
let refreshSubscribers: ((token: string) => void)[] = [];

/**
 * Subscribe to token refresh
 */
function subscribeTokenRefresh(callback: (token: string) => void): void {
  refreshSubscribers.push(callback);
}

/**
 * Notify all subscribers when token is refreshed
 */
function onTokenRefreshed(token: string): void {
  refreshSubscribers.forEach((callback) => callback(token));
  refreshSubscribers = [];
}

/**
 * Refresh the access token using refresh token
 */
export async function refreshAccessToken(): Promise<string | null> {
  const refreshToken = await TokenStorage.getRefreshToken();

  if (!refreshToken) {
    await TokenStorage.clearAll();
    return null;
  }

  // If already refreshing, wait for it to complete
  if (isRefreshing) {
    return new Promise((resolve) => {
      subscribeTokenRefresh((token: string) => {
        resolve(token);
      });
    });
  }

  isRefreshing = true;

  try {
    const response = await refreshService.refreshAccessToken(refreshToken);

    const { accessToken, refreshToken: newRefreshToken } = response.tokens;

    await TokenStorage.setTokens(accessToken, newRefreshToken);

    onTokenRefreshed(accessToken);

    return accessToken;
  } catch (error) {
    console.error("Token refresh failed:", error);

    await TokenStorage.clearAll();

    if (typeof window !== "undefined") {
      window.location.href = "/sign-in";
    }

    return null;
  } finally {
    isRefreshing = false;
  }
}

/**
 * Check if token is expired (decode JWT and check exp)
 * Note: This is a simple check. For production, consider using a library like jwt-decode
 */
export function isTokenExpired(token: string): boolean {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    const exp = payload.exp * 1000;
    return Date.now() >= exp;
  } catch (error) {
    return true;
  }
}

/**
 * Get valid access token (refresh if needed)
 */
export async function getValidAccessToken(): Promise<string | null> {
  const accessToken = await TokenStorage.getAccessToken();

  if (!accessToken) {
    return null;
  }

  // Check if token is expired
  if (isTokenExpired(accessToken)) {
    return await refreshAccessToken();
  }

  return accessToken;
}
