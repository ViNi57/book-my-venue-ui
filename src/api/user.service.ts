import { userServiceClient } from './client';
import { ENDPOINTS } from '@/lib/constants';
import type { User, ApiResponse } from '@/types';

export interface UpdateUserRequest {
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  dateOfBirth?: string;
  gender?: string;
  bio?: string;
  city?: string;
  state?: string;
  country?: string;
}

export interface PageResponse<T> {
  content: T[];
  metadata: {
    page: number;
    size: number;
    totalElements: number;
    totalPages: number;
    isFirst: boolean;
    isLast: boolean;
  };
}

export const userService = {
  getCurrentUser: async (): Promise<User> => {
    const response = await userServiceClient.get<ApiResponse<User>>(ENDPOINTS.USERS.ME);
    return response.data.data!;
  },

  getUserById: async (id: number): Promise<User> => {
    const response = await userServiceClient.get<ApiResponse<User>>(ENDPOINTS.USERS.BY_ID(id));
    return response.data.data!;
  },

  updateUser: async (id: number, data: UpdateUserRequest): Promise<User> => {
    const response = await userServiceClient.put<ApiResponse<User>>(
      ENDPOINTS.USERS.UPDATE(id),
      data
    );
    return response.data.data!;
  },

  deleteUser: async (id: number): Promise<void> => {
    await userServiceClient.delete<ApiResponse<void>>(ENDPOINTS.USERS.DELETE(id));
  },

  getAllUsers: async (
    page = 0,
    size = 20,
    sortBy = 'id',
    sortDir: 'ASC' | 'DESC' = 'ASC'
  ): Promise<PageResponse<User>> => {
    const response = await userServiceClient.get<ApiResponse<PageResponse<User>>>(
      ENDPOINTS.USERS.ALL,
      {
        params: { page, size, sortBy, sortDir },
      }
    );
    return response.data.data!;
  },

  searchUsers: async (
    term: string,
    page = 0,
    size = 20,
    sortBy = 'id',
    sortDir: 'ASC' | 'DESC' = 'ASC'
  ): Promise<PageResponse<User>> => {
    const response = await userServiceClient.get<ApiResponse<PageResponse<User>>>(
      ENDPOINTS.USERS.SEARCH,
      {
        params: { term, page, size, sortBy, sortDir },
      }
    );
    return response.data.data!;
  },

  addRole: async (id: number, role: string): Promise<User> => {
    const response = await userServiceClient.patch<ApiResponse<User>>(
      ENDPOINTS.USERS.ADD_ROLE(id, role)
    );
    return response.data.data!;
  },

  removeRole: async (id: number, role: string): Promise<User> => {
    const response = await userServiceClient.delete<ApiResponse<User>>(
      ENDPOINTS.USERS.REMOVE_ROLE(id, role)
    );
    return response.data.data!;
  },
};


