import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { bookingService } from '@/api/booking.service';
import { QUERY_KEYS } from '@/lib/constants';
import type { CreateBookingRequest, CheckAvailabilityRequest } from '@/types';

export const useBookings = () => {
  return useQuery({
    queryKey: [QUERY_KEYS.BOOKINGS],
    queryFn: () => bookingService.getBookings(),
  });
};

export const useBooking = (id: number) => {
  return useQuery({
    queryKey: [QUERY_KEYS.BOOKING_DETAILS, id],
    queryFn: () => bookingService.getBookingById(id),
    enabled: !!id,
  });
};

export const useCheckAvailability = () => {
  return useMutation({
    mutationFn: (data: CheckAvailabilityRequest) =>
      bookingService.checkAvailability(data),
  });
};

export const useCreateBooking = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: CreateBookingRequest) =>
      bookingService.createBooking(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.BOOKINGS] });
    },
  });
};

export const useCancelBooking = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (id: number) => bookingService.cancelBooking(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.BOOKINGS] });
    },
  });
};


