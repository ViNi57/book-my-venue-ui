import { faker } from '@faker-js/faker';
import type { RegisterRequest, CreateBookingRequest, Venue, VenueType, Amenity } from '@/types';

/**
 * Generate random test data using Faker
 * This creates realistic dummy data for testing with actual backend
 */

export class TestDataGenerator {
  /**
   * Generate a random user registration data
   */
  static generateUser(overrides?: Partial<RegisterRequest>): RegisterRequest {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    
    return {
      email: faker.internet.email({ firstName, lastName }).toLowerCase(),
      password: 'Test@123456', // Use consistent password for testing
      firstName,
      lastName,
      phoneNumber: faker.phone.number('+91##########'),
      dateOfBirth: faker.date.birthdate({ min: 18, max: 65, mode: 'age' }).toISOString().split('T')[0],
      gender: faker.helpers.arrayElement(['MALE', 'FEMALE', 'OTHER'] as const),
      city: faker.location.city(),
      state: faker.location.state(),
      country: 'India',
      ...overrides,
    };
  }

  /**
   * Generate venue owner registration data
   */
  static generateVenueOwner(): RegisterRequest {
    return this.generateUser({
      email: `owner.${faker.string.alphanumeric(8)}@test.com`,
    });
  }

  /**
   * Generate venue data
   */
  static generateVenue(ownerId?: number): Partial<Venue> {
    const venueTypes: VenueType[] = ['MARRIAGE_HALL', 'CONFERENCE_ROOM', 'BANQUET_HALL', 'PARTY_HALL', 'OUTDOOR_VENUE'];
    const amenityList: Amenity[] = ['PARKING', 'AC', 'CATERING', 'WIFI', 'PROJECTOR', 'SOUND_SYSTEM', 'STAGE', 'GREEN_ROOM'];
    
    return {
      name: `${faker.company.name()} ${faker.helpers.arrayElement(['Hall', 'Venue', 'Palace', 'Resort'])}`,
      description: faker.commerce.productDescription(),
      venueType: faker.helpers.arrayElement(venueTypes),
      capacity: faker.number.int({ min: 50, max: 1000 }),
      pricePerHour: faker.number.int({ min: 5000, max: 50000 }),
      city: faker.location.city(),
      address: faker.location.streetAddress(true),
      ownerId: ownerId || faker.number.int({ min: 1, max: 100 }),
      amenities: faker.helpers.arrayElements(amenityList, { min: 2, max: 6 }),
      images: [
        faker.image.urlLoremFlickr({ category: 'venue' }),
        faker.image.urlLoremFlickr({ category: 'hall' }),
      ],
    };
  }

  /**
   * Generate booking data
   */
  static generateBooking(venueId: number): CreateBookingRequest {
    const startDate = faker.date.soon({ days: 30 });
    const endDate = new Date(startDate.getTime() + (4 * 60 * 60 * 1000)); // 4 hours later
    
    return {
      venueId,
      startTime: startDate.toISOString(),
      endTime: endDate.toISOString(),
      guestCount: faker.number.int({ min: 50, max: 500 }),
    };
  }

  /**
   * Generate unique email for testing
   */
  static generateUniqueEmail(): string {
    return `test.${faker.string.alphanumeric(10)}.${Date.now()}@example.com`.toLowerCase();
  }

  /**
   * Generate Indian phone number
   */
  static generateIndianPhone(): string {
    return `+91${faker.string.numeric(10)}`;
  }

  /**
   * Generate future date for booking
   */
  static generateFutureDate(daysFromNow: number = 7): string {
    return faker.date.soon({ days: daysFromNow }).toISOString();
  }

  /**
   * Generate date range for booking
   */
  static generateDateRange(daysFromNow: number = 7, durationHours: number = 4): { startTime: string; endTime: string } {
    const startDate = faker.date.soon({ days: daysFromNow });
    const endDate = new Date(startDate.getTime() + (durationHours * 60 * 60 * 1000));
    
    return {
      startTime: startDate.toISOString(),
      endTime: endDate.toISOString(),
    };
  }

  /**
   * Generate search keywords
   */
  static generateSearchKeyword(): string {
    return faker.helpers.arrayElement([
      'wedding',
      'conference',
      'party',
      'banquet',
      'marriage hall',
      'corporate event',
    ]);
  }
}

/**
 * Predefined test users for consistent testing
 */
export const TEST_USERS = {
  regularUser: {
    email: 'testuser@example.com',
    password: 'Test@123456',
    firstName: 'Test',
    lastName: 'User',
  },
  venueOwner: {
    email: 'venueowner@example.com',
    password: 'Test@123456',
    firstName: 'Venue',
    lastName: 'Owner',
  },
  admin: {
    email: 'admin@example.com',
    password: 'Admin@123456',
    firstName: 'Admin',
    lastName: 'User',
  },
};

/**
 * API endpoints for testing
 */
export const API_ENDPOINTS = {
  user: 'http://localhost:8080',
  venue: 'http://localhost:8081',
  booking: 'http://localhost:8082',
  payment: 'http://localhost:8083',
  search: 'http://localhost:8084',
};

