import axios, { type AxiosInstance, type InternalAxiosRequestConfig } from 'axios';
import { STORAGE_KEYS } from '@/lib/constants';

// Create axios instances for each service
export const createApiClient = (baseURL: string): AxiosInstance => {
  const client = axios.create({
    baseURL,
    headers: {
      'Content-Type': 'application/json',
    },
    timeout: 10000,
  });

  // Request interceptor to add auth token
  client.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      const accessToken = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
      if (accessToken && config.headers) {
        config.headers.Authorization = `Bearer ${accessToken}`;
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  // Response interceptor for error handling and token refresh
  client.interceptors.response.use(
    (response) => response,
    async (error) => {
      const originalRequest = error.config;
      
      // If 401 and not already retried
      if (error.response?.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;
        
        try {
          // Try to refresh token
          const refreshToken = localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
          if (refreshToken) {
            const response = await axios.post(
              `${baseURL}/api/v1/auth/refresh`,
              {},
              {
                headers: {
                  Authorization: `Bearer ${refreshToken}`,
                },
              }
            );
            
            const { data } = response.data;
            if (data?.accessToken && data?.refreshToken) {
              localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, data.accessToken);
              localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, data.refreshToken);
              
              // Retry original request with new token
              originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
              return client(originalRequest);
            }
          }
        } catch (refreshError) {
          // Refresh failed - clear auth and redirect to login
          localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
          localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
          localStorage.removeItem(STORAGE_KEYS.USER);
          window.location.href = '/login';
        }
      }
      
      return Promise.reject(error);
    }
  );

  return client;
};

// Export configured clients for each service
export const userServiceClient = createApiClient('http://localhost:8080');
export const venueServiceClient = createApiClient('http://localhost:8081');
export const bookingServiceClient = createApiClient('http://localhost:8082');
export const paymentServiceClient = createApiClient('http://localhost:8083');
export const searchServiceClient = createApiClient('http://localhost:8084');

