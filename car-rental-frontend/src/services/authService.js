import { authApi } from './api';
import { setToken, removeToken } from '../utils/auth';

// Auth Service (port 8081)
// Controllers:
// - AuthController @ /api/auth
//   • POST /register
//   • POST /login -> ApiResponse<String token>
//   • GET  /profile/{userId}
//   • PUT  /profile/{userId}
// - OtpController  @ /api/auth/otp
//   • POST /send?email=...
//   • POST /verify?email=...&otp=...&role=...
// All functions return the UNWRAPPED data (from the .data field of ApiResponse).

export const login = async (credentials) => {
  const response = await authApi.post('/login', credentials);
  if (response.data?.data) {
    setToken(response.data.data);
  }
  return response.data?.data; // Return unwrapped data (token)
};

export const registerAdmin = async (userData) => {
  const response = await authApi.post('/admin/register', userData);
  return response.data?.data;
};

// Forgot Password APIs
export const sendForgotPasswordOtp = async (email) => {
  const response = await authApi.post(`/forgot-password/send-otp?email=${encodeURIComponent(email)}`);
  return response.data?.data;
};

export const verifyForgotPasswordOtp = async (email, otp) => {
  const response = await authApi.post(`/forgot-password/verify-otp?email=${encodeURIComponent(email)}&otp=${encodeURIComponent(otp)}`);
  return response.data?.data;
};

export const resetPassword = async (email, newPassword) => {
  const response = await authApi.post(`/forgot-password/reset?email=${encodeURIComponent(email)}&newPassword=${encodeURIComponent(newPassword)}`);
  return response.data?.data;
};

export const register = async (userData) => {
  const response = await authApi.post('/register', userData);
  return response.data?.data;
};

export const logout = () => {
  removeToken();
  window.location.href = '/login';
};

export const getUserProfile = async (userId) => {
  const response = await authApi.get(`/profile/${userId}`);
  return response.data?.data;
};

export const updateUserProfile = async (userId, userData) => {
  const response = await authApi.put(`/profile/${userId}`, userData);
  return response.data?.data;
};

// OTP APIs
export const sendOtp = async (email) => {
  const response = await authApi.post(`/otp/send?email=${encodeURIComponent(email)}`);
  return response.data?.data;
};

export const verifyOtp = async (email, otp, role) => {
  const response = await authApi.post(`/otp/verify?email=${encodeURIComponent(email)}&otp=${encodeURIComponent(otp)}&role=${encodeURIComponent(role)}`);
  if (response.data?.data) {
    setToken(response.data.data);
  }
  return response.data?.data;
};
