"use server";

import { authService } from "~/services/authService";
import { SignInRequest, SignUpRequest } from "~/types/auth";
import { User } from "~/types/user";
import * as TokenStorage from "../auth/tokenStorage";

export const loginUser = async ({
  email,
  password,
}: SignInRequest): Promise<{
  success: boolean;
  error?: string;
  user?: User;
  tokens?: { accessToken: string; refreshToken: string };
}> => {
  try {
    const response = await authService.login({ email, password });

    // Store tokens and user in server-side cookies
    await TokenStorage.setTokens(response.accessToken, response.refreshToken);
    await TokenStorage.setUser(response.user);

    return {
      success: true,
      user: response.user,
      tokens: {
        accessToken: response.accessToken,
        refreshToken: response.refreshToken,
      },
    };
  } catch (error: any) {
    return { success: false, error: error.message || "Login failed" };
  }
};

export const registerUser = async (data: SignUpRequest) => {
  try {
    const response = await authService.signUp(data);

    // Store tokens and user in server-side cookies
    await TokenStorage.setTokens(response.accessToken, response.refreshToken);
    await TokenStorage.setUser(response.user);

    return {
      success: true,
      user: response.user,
      tokens: {
        accessToken: response.accessToken,
        refreshToken: response.refreshToken,
      },
    };
  } catch (error: any) {
    return { success: false, error: error.message || "Registration failed" };
  }
};

export const logoutUser = async (): Promise<{
  success: boolean;
  error?: string;
}> => {
  try {
    await authService.logout();
    await TokenStorage.clearAll();
    return { success: true };
  } catch (error: any) {
    console.error("Error during logout:", error);
    return { success: false, error: error.message || "Logout failed" };
  }
};

export const getCurrentUserAction = async (): Promise<
  { success: true; user: User } | { success: false; error: string }
> => {
  try {
    const response = await authService.getProfile();
    await TokenStorage.setUser(response.user);
    return { success: true, user: response.user };
  } catch (error: any) {
    return { success: false, error: error.message || "Failed to get user" };
  }
};
