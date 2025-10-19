import { cookies } from "next/headers";

export const TOKEN_KEYS = {
  ACCESS_TOKEN: "access_token",
  REFRESH_TOKEN: "refresh_token",
  USER: "user",
} as const;

const cookieStore = await cookies();

export class TokenStorage {
  /**
   * Store access token
   */
  static setAccessToken(token: string): void {
    if (typeof window !== "undefined") {
      localStorage.setItem(TOKEN_KEYS.ACCESS_TOKEN, token);
    }
  }

  /**
   * Get access token
   */
  static getAccessToken(): string | null {
    if (typeof window !== "undefined") {
      return localStorage.getItem(TOKEN_KEYS.ACCESS_TOKEN);
    }
    return null;
  }

  /**
   * Store refresh token
   */
  static setRefreshToken(token: string): void {
    if (typeof window !== "undefined") {
      localStorage.setItem(TOKEN_KEYS.REFRESH_TOKEN, token);
    }
  }

  /**
   * Get refresh token
   */
  static getRefreshToken(): string | null {
    if (typeof window !== "undefined") {
      return localStorage.getItem(TOKEN_KEYS.REFRESH_TOKEN);
    }
    return null;
  }

  /**
   * Store user data
   */
  static setUser(user: any): void {
    if (typeof window !== "undefined") {
      localStorage.setItem(TOKEN_KEYS.USER, JSON.stringify(user));
    }
  }

  /**
   * Get user data
   */
  static getUser(): any | null {
    if (typeof window !== "undefined") {
      const user = localStorage.getItem(TOKEN_KEYS.USER);
      return user ? JSON.parse(user) : null;
    }
    return null;
  }

  /**
   * Store both tokens at once
   */
  static setTokens(access_token: string, refresh_token: string): void {
    this.setAccessToken(access_token);
    this.setRefreshToken(refresh_token);
  }

  /**
   * Clear all auth data
   */
  static clearAll(): void {
    if (typeof window !== "undefined") {
      localStorage.removeItem(TOKEN_KEYS.ACCESS_TOKEN);
      localStorage.removeItem(TOKEN_KEYS.REFRESH_TOKEN);
      localStorage.removeItem(TOKEN_KEYS.USER);
    }
  }

  /**
   * Check if user is authenticated (has access token)
   */
  static isAuthenticated(): boolean {
    return !!this.getAccessToken();
  }
}