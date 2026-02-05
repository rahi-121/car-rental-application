import axios from 'axios';
import { getToken } from '../utils/auth';

// Base URLs for microservices (configurable via Vite env):
// - VITE_AUTH_BASE_URL      defaults to http://localhost:8081/api/auth
// - VITE_CAR_BASE_URL       defaults to http://localhost:8082/api
// - VITE_BOOKING_BASE_URL   defaults to http://localhost:8083/api
// - VITE_PAYMENT_BASE_URL   defaults to http://localhost:8083/api/payment
// These map 1:1 to Spring controllers in each backend service.
// Gateway URL:
const GATEWAY_URL = import.meta.env?.VITE_GATEWAY_URL || 'http://localhost:8080/api';

const createAxiosInstance = (baseURL) => {
  const instance = axios.create({
    baseURL,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  instance.interceptors.request.use(
    (config) => {
      const token = getToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  return instance;
};

// Axios instances pointing to Gateway
export const authApi = createAxiosInstance(`${GATEWAY_URL}/auth`);
export const carApi = createAxiosInstance(GATEWAY_URL);
export const bookingApi = createAxiosInstance(GATEWAY_URL);
export const paymentApi = createAxiosInstance(GATEWAY_URL);
