import { useQuery } from '@tanstack/react-query';
import { venueService } from '@/api/venue.service';
import { QUERY_KEYS } from '@/lib/constants';
import type { VenueFilters } from '@/types';

export const useVenues = (filters?: VenueFilters) => {
  return useQuery({
    queryKey: [QUERY_KEYS.VENUES, filters],
    queryFn: () => venueService.getVenues(filters),
  });
};

export const useVenue = (id: number) => {
  return useQuery({
    queryKey: [QUERY_KEYS.VENUE_DETAILS, id],
    queryFn: () => venueService.getVenueById(id),
    enabled: !!id,
  });
};


