import { userServiceClient } from './client';
import { ENDPOINTS } from '@/lib/constants';
import type { LoginRequest, RegisterRequest, AuthResponse, ApiResponse } from '@/types';

export const authService = {
  register: async (data: RegisterRequest): Promise<AuthResponse> => {
    const response = await userServiceClient.post<ApiResponse<AuthResponse>>(
      ENDPOINTS.AUTH.REGISTER,
      data
    );
    return response.data.data!;
  },

  login: async (data: LoginRequest): Promise<AuthResponse> => {
    const response = await userServiceClient.post<ApiResponse<AuthResponse>>(
      ENDPOINTS.AUTH.LOGIN,
      data
    );
    return response.data.data!;
  },

  refresh: async (refreshToken: string): Promise<AuthResponse> => {
    const response = await userServiceClient.post<ApiResponse<AuthResponse>>(
      ENDPOINTS.AUTH.REFRESH,
      {},
      {
        headers: {
          Authorization: `Bearer ${refreshToken}`,
        },
      }
    );
    return response.data.data!;
  },

  logout: async (): Promise<void> => {
    await userServiceClient.post<ApiResponse<void>>(ENDPOINTS.AUTH.LOGOUT);
  },
};

