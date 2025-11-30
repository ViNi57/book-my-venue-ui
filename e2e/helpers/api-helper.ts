import { APIRequestContext } from '@playwright/test';
import { API_ENDPOINTS, TestDataGenerator } from '../fixtures/test-data';
import type { RegisterRequest, User, AuthResponse, Venue, Booking } from '@/types';

/**
 * API Helper for direct backend calls in tests
 * Use these when you need to setup test data before UI testing
 */

export class ApiHelper {
  constructor(private request: APIRequestContext) {}

  /**
   * Register a new user via API
   */
  async registerUser(userData?: Partial<RegisterRequest>): Promise<{ user: User; tokens: AuthResponse; credentials: RegisterRequest }> {
    const credentials = TestDataGenerator.generateUser(userData);
    
    const response = await this.request.post(`${API_ENDPOINTS.user}/api/v1/auth/register`, {
      data: credentials,
    });

    if (!response.ok()) {
      throw new Error(`Failed to register user: ${response.status()} ${await response.text()}`);
    }

    const data = await response.json();
    return {
      user: data.data.user,
      tokens: data.data,
      credentials,
    };
  }

  /**
   * Login existing user
   */
  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await this.request.post(`${API_ENDPOINTS.user}/api/v1/auth/login`, {
      data: { email, password },
    });

    if (!response.ok()) {
      throw new Error(`Failed to login: ${response.status()} ${await response.text()}`);
    }

    const data = await response.json();
    return data.data;
  }

  /**
   * Create a venue via API (requires venue owner token)
   */
  async createVenue(venueData: Partial<Venue>, ownerToken: string): Promise<Venue> {
    const response = await this.request.post(`${API_ENDPOINTS.venue}/api/v1/venues`, {
      data: venueData,
      headers: {
        Authorization: `Bearer ${ownerToken}`,
      },
    });

    if (!response.ok()) {
      throw new Error(`Failed to create venue: ${response.status()} ${await response.text()}`);
    }

    const data = await response.json();
    return data.data;
  }

  /**
   * Get all venues
   */
  async getVenues(filters?: any): Promise<Venue[]> {
    const queryParams = new URLSearchParams(filters || {});
    const response = await this.request.get(`${API_ENDPOINTS.venue}/api/v1/venues?${queryParams}`);

    if (!response.ok()) {
      throw new Error(`Failed to get venues: ${response.status()}`);
    }

    const data = await response.json();
    return data.data;
  }

  /**
   * Create a booking
   */
  async createBooking(bookingData: any, userToken: string): Promise<Booking> {
    const response = await this.request.post(`${API_ENDPOINTS.booking}/api/v1/bookings`, {
      data: bookingData,
      headers: {
        Authorization: `Bearer ${userToken}`,
      },
    });

    if (!response.ok()) {
      throw new Error(`Failed to create booking: ${response.status()} ${await response.text()}`);
    }

    const data = await response.json();
    return data.data;
  }

  /**
   * Get user's bookings
   */
  async getUserBookings(userToken: string): Promise<Booking[]> {
    const response = await this.request.get(`${API_ENDPOINTS.booking}/api/v1/bookings/my-bookings`, {
      headers: {
        Authorization: `Bearer ${userToken}`,
      },
    });

    if (!response.ok()) {
      throw new Error(`Failed to get bookings: ${response.status()}`);
    }

    const data = await response.json();
    return data.data;
  }

  /**
   * Cancel a booking
   */
  async cancelBooking(bookingId: number, userToken: string): Promise<void> {
    const response = await this.request.patch(
      `${API_ENDPOINTS.booking}/api/v1/bookings/${bookingId}/cancel`,
      {
        headers: {
          Authorization: `Bearer ${userToken}`,
        },
      }
    );

    if (!response.ok()) {
      throw new Error(`Failed to cancel booking: ${response.status()}`);
    }
  }

  /**
   * Check venue availability
   */
  async checkAvailability(venueId: number, startTime: string, endTime: string): Promise<boolean> {
    const response = await this.request.post(`${API_ENDPOINTS.booking}/api/v1/bookings/check-availability`, {
      data: { venueId, startTime, endTime },
    });

    if (!response.ok()) {
      return false;
    }

    const data = await response.json();
    return data.data.available;
  }

  /**
   * Health check for all services
   */
  async checkServicesHealth(): Promise<Record<string, boolean>> {
    const services = {
      user: `${API_ENDPOINTS.user}/api/v1/health`,
      venue: `${API_ENDPOINTS.venue}/api/v1/health`,
      booking: `${API_ENDPOINTS.booking}/api/v1/health`,
      payment: `${API_ENDPOINTS.payment}/api/v1/health`,
      search: `${API_ENDPOINTS.search}/api/v1/health`,
    };

    const results: Record<string, boolean> = {};

    for (const [name, url] of Object.entries(services)) {
      try {
        const response = await this.request.get(url);
        results[name] = response.ok();
      } catch {
        results[name] = false;
      }
    }

    return results;
  }
}

/**
 * Setup test data for a complete booking flow
 */
export async function setupBookingScenario(request: APIRequestContext) {
  const api = new ApiHelper(request);

  // 1. Create venue owner
  const owner = await api.registerUser({ email: `owner.${Date.now()}@test.com` });

  // 2. Create venue
  const venueData = TestDataGenerator.generateVenue(owner.user.id);
  const venue = await api.createVenue(venueData, owner.tokens.accessToken);

  // 3. Create regular user
  const user = await api.registerUser();

  return {
    owner,
    venue,
    user,
    api,
  };
}

