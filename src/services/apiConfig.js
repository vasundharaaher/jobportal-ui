const configuredApiBaseUrl = import.meta.env.VITE_API_BASE_URL;

if (import.meta.env.PROD && !configuredApiBaseUrl) {
  throw new Error("VITE_API_BASE_URL must be set for production builds.");
}

export const API_BASE_URL = (
  configuredApiBaseUrl || "http://127.0.0.1:8000/api"
).replace(/\/+$/, "");

export const MEDIA_BASE_URL = API_BASE_URL.replace(/\/api\/?$/, "");

export const AUTH_ENDPOINTS = Object.freeze({
  register: "/auth/register/",
  otpVerify: "/auth/otp-verify/",
  firebaseVerifyEmail: "/auth/firebase/verify-email/",
  login: "/auth/login/",
  tokenRefresh: "/auth/token/refresh/",
});
