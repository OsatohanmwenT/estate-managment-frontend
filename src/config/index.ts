import "dotenv";

export const APP_CONFIG = {
  API_URL: process.env.NEXT_PUBLIC_API_URL || process.env.API_URL || "",
};
