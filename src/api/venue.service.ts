import { venueServiceClient } from './client';
import { ENDPOINTS } from '@/lib/constants';
import type { Venue, VenueFilters, ApiResponse } from '@/types';

export const venueService = {
  getVenues: async (filters?: VenueFilters): Promise<Venue[]> => {
    const response = await venueServiceClient.get<ApiResponse<any>>(
      ENDPOINTS.VENUES.LIST,
      { params: filters }
    );
    // Backend returns PageResponse, extract the data array
    return response.data.data?.data || [];
  },

  getVenueById: async (id: number): Promise<Venue> => {
    const response = await venueServiceClient.get<ApiResponse<Venue>>(
      ENDPOINTS.VENUES.DETAILS(id)
    );
    return response.data.data!;
  },

  createVenue: async (data: Omit<Venue, 'id'>): Promise<Venue> => {
    const response = await venueServiceClient.post<ApiResponse<Venue>>(
      ENDPOINTS.VENUES.CREATE,
      data
    );
    return response.data.data!;
  },

  updateVenue: async (id: number, data: Partial<Venue>): Promise<Venue> => {
    const response = await venueServiceClient.put<ApiResponse<Venue>>(
      ENDPOINTS.VENUES.UPDATE(id),
      data
    );
    return response.data.data!;
  },

  deleteVenue: async (id: number): Promise<void> => {
    await venueServiceClient.delete(ENDPOINTS.VENUES.DELETE(id));
  },
};

