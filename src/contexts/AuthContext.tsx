"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { TokenStorage } from "~/lib/auth/tokenStorage";
import { authService } from "~/services/authService";
import { User } from "~/types/user";

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (
    email: string,
    password: string,
    fullName: string
  ) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load user from storage on mount
  useEffect(() => {
    const initAuth = async () => {
      try {
        const storedUser = TokenStorage.getUser();
        const accessToken = TokenStorage.getAccessToken();

        if (storedUser && accessToken) {
          setUser(storedUser);

          // Optionally verify token with backend
          try {
            const response = await authService.getProfile();
            if (response.user) {
              setUser(response.user);
              TokenStorage.setUser(response.user);
            }
          } catch (error) {
            // Token might be invalid, clear storage
            TokenStorage.clearAll();
            setUser(null);
          }
        }
      } catch (error) {
        console.error("Auth initialization error:", error);
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const response = await authService.login({ email, password });

      const { user, accessToken, refreshToken } = response;

      TokenStorage.setTokens(accessToken, refreshToken);
      TokenStorage.setUser(user);
      setUser(user);
    } catch (error) {
      console.error("Login error:", error);
      throw error;
    }
  };

  const register = async (
    email: string,
    password: string,
    fullName: string
  ) => {
    try {
      const response = await authService.signUp({
        email,
        password,
        fullName,
      });

      const { user, accessToken, refreshToken } = response;

      TokenStorage.setTokens(accessToken, refreshToken);
      TokenStorage.setUser(user);
      setUser(user);
    } catch (error) {
      console.error("Registration error:", error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      TokenStorage.clearAll();
      setUser(null);
      if (typeof window !== "undefined") {
        window.location.href = "/sign-in";
      }
    }
  };

  const refreshUser = async () => {
    try {
      const response = await authService.getProfile();
      if (response.user) {
        setUser(response.user);
        TokenStorage.setUser(response.user);
      }
    } catch (error) {
      console.error("Refresh user error:", error);
      TokenStorage.clearAll();
      setUser(null);
    }
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    register,
    logout,
    refreshUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}
