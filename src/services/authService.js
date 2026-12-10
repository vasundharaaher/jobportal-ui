import api from "./api";
import { AUTH_ENDPOINTS } from "./apiConfig";

const authService = {
  register: (data, firebaseIdToken) =>
    api.post(AUTH_ENDPOINTS.register, data, {
      headers: { Authorization: `Bearer ${firebaseIdToken}` },
    }),
  verifyOtp: (data) => api.post(AUTH_ENDPOINTS.otpVerify, data),
  verifyFirebaseEmail: (firebaseIdToken) =>
    api.post(
      AUTH_ENDPOINTS.firebaseVerifyEmail,
      {},
      { headers: { Authorization: `Bearer ${firebaseIdToken}` } }
    ),
  login: (data) => api.post(AUTH_ENDPOINTS.login, data),
  refreshToken: (refresh) =>
    api.post(AUTH_ENDPOINTS.tokenRefresh, { refresh }),
};

export default authService;
