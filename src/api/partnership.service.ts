import { userServiceClient } from './client';
import { ENDPOINTS } from '@/lib/constants';
import type { ApiResponse } from '@/types';

export interface PartnershipRequest {
  businessName: string;
  ownerName: string;
  email: string;
  phoneNumber: string;
  city: string;
  state: string;
  venueTypes: string;
  numberOfVenues: string;
  message: string;
}

export interface PartnershipRequestDTO extends PartnershipRequest {
  id: number;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  reviewedBy?: number;
  reviewedAt?: string;
  reviewNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ApprovalRequest {
  userId: number;
  notes?: string;
}

export interface RejectionRequest {
  reason: string;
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

export const partnershipService = {
  // Public - Submit partnership request
  submitRequest: async (data: PartnershipRequest): Promise<PartnershipRequestDTO> => {
    const response = await userServiceClient.post<ApiResponse<PartnershipRequestDTO>>(
      ENDPOINTS.PARTNERSHIPS.SUBMIT,
      data
    );
    return response.data.data!;
  },

  // Admin - Get all partnership requests
  getAllRequests: async (
    status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'ALL' = 'ALL',
    page = 0,
    size = 20,
    sortBy = 'createdAt',
    sortDir: 'ASC' | 'DESC' = 'DESC'
  ): Promise<PageResponse<PartnershipRequestDTO>> => {
    const response = await userServiceClient.get<ApiResponse<PageResponse<PartnershipRequestDTO>>>(
      ENDPOINTS.PARTNERSHIPS.LIST,
      {
        params: { status, page, size, sortBy, sortDir },
      }
    );
    return response.data.data!;
  },

  // Admin - Get partnership request by ID
  getRequestById: async (id: number): Promise<PartnershipRequestDTO> => {
    const response = await userServiceClient.get<ApiResponse<PartnershipRequestDTO>>(
      ENDPOINTS.PARTNERSHIPS.BY_ID(id)
    );
    return response.data.data!;
  },

  // Admin - Approve partnership request
  approveRequest: async (id: number, data: ApprovalRequest): Promise<PartnershipRequestDTO> => {
    const response = await userServiceClient.patch<ApiResponse<PartnershipRequestDTO>>(
      ENDPOINTS.PARTNERSHIPS.APPROVE(id),
      data
    );
    return response.data.data!;
  },

  // Admin - Reject partnership request
  rejectRequest: async (id: number, data: RejectionRequest): Promise<PartnershipRequestDTO> => {
    const response = await userServiceClient.patch<ApiResponse<PartnershipRequestDTO>>(
      ENDPOINTS.PARTNERSHIPS.REJECT(id),
      data
    );
    return response.data.data!;
  },
};


