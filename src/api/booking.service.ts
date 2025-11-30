import { bookingServiceClient } from './client';
import { ENDPOINTS } from '@/lib/constants';
import type {
  Booking,
  CreateBookingRequest,
  CheckAvailabilityRequest,
  CheckAvailabilityResponse,
  ApiResponse,
} from '@/types';

export const bookingService = {
  checkAvailability: async (
    data: CheckAvailabilityRequest
  ): Promise<CheckAvailabilityResponse> => {
    const response = await bookingServiceClient.post<ApiResponse<CheckAvailabilityResponse>>(
      ENDPOINTS.BOOKINGS.CHECK_AVAILABILITY,
      data
    );
    return response.data.data!;
  },

  createBooking: async (data: CreateBookingRequest): Promise<Booking> => {
    const response = await bookingServiceClient.post<ApiResponse<Booking>>(
      ENDPOINTS.BOOKINGS.CREATE,
      data
    );
    return response.data.data!;
  },

  getBookings: async (): Promise<Booking[]> => {
    const response = await bookingServiceClient.get<ApiResponse<any>>(
      ENDPOINTS.BOOKINGS.LIST
    );
    // Backend returns PageResponse, extract the data array
    return response.data.data?.data || [];
  },

  getBookingById: async (id: number): Promise<Booking> => {
    const response = await bookingServiceClient.get<ApiResponse<Booking>>(
      ENDPOINTS.BOOKINGS.DETAILS(id)
    );
    return response.data.data!;
  },

  cancelBooking: async (id: number): Promise<Booking> => {
    const response = await bookingServiceClient.put<ApiResponse<Booking>>(
      ENDPOINTS.BOOKINGS.CANCEL(id)
    );
    return response.data.data!;
  },
};

