export const TOKEN_KEYS = {
  ACCESS_TOKEN: "estate_management_access_token",
  REFRESH_TOKEN: "estate_management_refresh_token",
  USER: "estate_management_user",
} as const;

export const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
};
