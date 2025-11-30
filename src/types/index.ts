// User types
export const Gender = {
  MALE: 'MALE',
  FEMALE: 'FEMALE',
  OTHER: 'OTHER',
  NOT_SPECIFIED: 'NOT_SPECIFIED',
} as const;

export type Gender = typeof Gender[keyof typeof Gender];

export const Role = {
  ROLE_USER: 'ROLE_USER',
  ROLE_ADMIN: 'ROLE_ADMIN',
  ROLE_VENUE_OWNER: 'ROLE_VENUE_OWNER',
  ROLE_MODERATOR: 'ROLE_MODERATOR',
} as const;

export type Role = typeof Role[keyof typeof Role];

export interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
  dateOfBirth?: string;
  gender?: Gender;
  profilePictureUrl?: string;
  roles: Role[];
  emailVerified: boolean;
  phoneVerified?: boolean;
  active: boolean;
  lastLoginAt?: string;
  bio?: string;
  city?: string;
  state?: string;
  country?: string;
  createdAt: string;
  updatedAt: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
  dateOfBirth?: string;
  gender?: Gender;
  city?: string;
  state?: string;
  country?: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
  user: User;
}

// Venue types
export const VenueType = {
  MARRIAGE_HALL: 'MARRIAGE_HALL',
  CONFERENCE_ROOM: 'CONFERENCE_ROOM',
  BANQUET_HALL: 'BANQUET_HALL',
  PARTY_HALL: 'PARTY_HALL',
  OUTDOOR_VENUE: 'OUTDOOR_VENUE',
} as const;

export type VenueType = typeof VenueType[keyof typeof VenueType];

export const Amenity = {
  PARKING: 'PARKING',
  AC: 'AC',
  CATERING: 'CATERING',
  WIFI: 'WIFI',
  PROJECTOR: 'PROJECTOR',
  SOUND_SYSTEM: 'SOUND_SYSTEM',
  STAGE: 'STAGE',
  GREEN_ROOM: 'GREEN_ROOM',
} as const;

export type Amenity = typeof Amenity[keyof typeof Amenity];

export interface Venue {
  id: number;
  name: string;
  description: string;
  venueType: VenueType;
  capacity: number;
  pricePerHour: number;
  city: string;
  address: string;
  ownerId: number;
  amenities: Amenity[];
  images?: string[];
  rating?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface VenueFilters {
  city?: string;
  venueType?: VenueType;
  minCapacity?: number;
  maxCapacity?: number;
  minPrice?: number;
  maxPrice?: number;
  amenities?: Amenity[];
}

// Booking types
export const BookingStatus = {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  CANCELLED: 'CANCELLED',
  COMPLETED: 'COMPLETED',
} as const;

export type BookingStatus = typeof BookingStatus[keyof typeof BookingStatus];

export interface Booking {
  id: number;
  venueId: number;
  userId: number;
  startTime: string;
  endTime: string;
  status: BookingStatus;
  totalPrice: number;
  guestCount: number;
  venue?: Venue;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateBookingRequest {
  venueId: number;
  startTime: string;
  endTime: string;
  guestCount: number;
}

export interface CheckAvailabilityRequest {
  venueId: number;
  startTime: string;
  endTime: string;
}

export interface CheckAvailabilityResponse {
  available: boolean;
  message?: string;
}

// Payment types
export const PaymentStatus = {
  PENDING: 'PENDING',
  PROCESSING: 'PROCESSING',
  COMPLETED: 'COMPLETED',
  FAILED: 'FAILED',
  REFUNDED: 'REFUNDED',
} as const;

export type PaymentStatus = typeof PaymentStatus[keyof typeof PaymentStatus];

export interface Payment {
  id: number;
  bookingId: number;
  amount: number;
  status: PaymentStatus;
  paymentMethod: string;
  transactionId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProcessPaymentRequest {
  bookingId: number;
  amount: number;
  paymentMethod: string;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  error?: {
    code: string;
    description: string;
    details?: Record<string, string> | any;
  };
  timestamp: string;
}

export interface ApiError {
  message: string;
  status: number;
  errors?: Record<string, string[]>;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
