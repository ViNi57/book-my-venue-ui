# BookMyVenue UI - Project Context

**Created**: 2025-11-22  
**Framework**: React 18 + TypeScript + SWC  
**Build Tool**: Vite  
**Purpose**: Modern, scalable UI for BookMyVenue venue booking platform

---

## 🎯 Project Overview

**BookMyVenue** is a microservices-based venue booking platform (marriage halls, conference rooms, banquet halls, etc.) with:
- User authentication & management
- Venue listings & search
- Booking management with slot locking
- Payment processing (Razorpay integration)
- Advanced search capabilities

This UI connects to 5 backend microservices running on ports 8080-8084.

---

## 🏗️ Backend Architecture (Java Spring Boot)

### Services & Endpoints

| Service | Port | Purpose | Base URL |
|---------|------|---------|----------|
| **User Service** | 8080 | Auth, JWT, user management | http://localhost:8080 |
| **Venue Service** | 8081 | Venue CRUD, listings | http://localhost:8081 |
| **Booking Service** | 8082 | Bookings, availability checks | http://localhost:8082 |
| **Payment Service** | 8083 | Payment processing | http://localhost:8083 |
| **Search Service** | 8084 | Advanced venue search | http://localhost:8084 |

### Key API Endpoints

#### Authentication (Port 8080)
```
POST /api/v1/auth/register - Register new user
POST /api/v1/auth/login - Login and get JWT token
GET /api/v1/users/me - Get current user profile
PUT /api/v1/users/me - Update profile
```

#### Venues (Port 8081)
```
GET /api/v1/venues - List all venues (with filters)
GET /api/v1/venues/{id} - Get venue details
POST /api/v1/venues - Create venue (owner only)
PUT /api/v1/venues/{id} - Update venue
DELETE /api/v1/venues/{id} - Delete venue
```

#### Bookings (Port 8082)
```
POST /api/v1/bookings/check-availability - Check slot availability
POST /api/v1/bookings - Create booking
GET /api/v1/bookings - List user bookings
GET /api/v1/bookings/{id} - Get booking details
PUT /api/v1/bookings/{id}/cancel - Cancel booking
```

#### Payments (Port 8083)
```
POST /api/v1/payments - Process payment
GET /api/v1/payments/{id} - Get payment status
```

#### Search (Port 8084)
```
GET /api/v1/search/venues?city={city}&capacity={min}&type={type}
```

### Authentication
- **JWT Bearer Token** required for most endpoints
- Header: `Authorization: Bearer {token}`
- Token obtained from `/api/v1/auth/login`

### Data Models

**User**:
```json
{
  "id": 1,
  "email": "user@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "phoneNumber": "+919876543210",
  "roles": ["ROLE_USER"],
  "emailVerified": true
}
```

**Venue**:
```json
{
  "id": 1,
  "name": "Grand Marriage Hall",
  "description": "Beautiful venue for weddings",
  "venueType": "MARRIAGE_HALL",
  "capacity": 500,
  "pricePerHour": 5000,
  "city": "Mumbai",
  "address": "123 Main St",
  "ownerId": 1,
  "amenities": ["PARKING", "AC", "CATERING"]
}
```

**Booking**:
```json
{
  "id": 1,
  "venueId": 1,
  "userId": 1,
  "startTime": "2025-12-01T10:00:00",
  "endTime": "2025-12-01T18:00:00",
  "status": "CONFIRMED",
  "totalPrice": 40000,
  "guestCount": 200
}
```

---

## 🛠️ Tech Stack Chosen

### Core
- **React 18.3+** - UI library
- **TypeScript 5+** - Type safety
- **Vite 6+** - Build tool with SWC
- **React Router 7** - Routing

### Styling & UI
- **Tailwind CSS 4** - Utility-first CSS
- **Shadcn/ui** - Accessible component library
- **Lucide React** - Icon library
- **Radix UI** - Headless UI primitives

### State & Data
- **TanStack Query (React Query)** - Server state management
- **Zustand** - Client state management
- **Axios** - HTTP client with interceptors

### Forms & Validation
- **React Hook Form** - Form management
- **Zod** - Schema validation

### Additional Tools
- **date-fns** - Date manipulation
- **clsx + tailwind-merge** - Class merging
- **Sonner** - Toast notifications

---

## 📁 Recommended Project Structure

```
src/
├── api/                    # API client & services
│   ├── client.ts          # Axios instance with auth interceptor
│   ├── auth.service.ts    # Auth API calls
│   ├── venue.service.ts   # Venue API calls
│   ├── booking.service.ts # Booking API calls
│   └── types/             # API response types
├── components/            # Reusable components
│   ├── ui/               # Shadcn components
│   ├── layout/           # Layout components
│   ├── features/         # Feature-specific components
│   │   ├── auth/
│   │   ├── venues/
│   │   └── bookings/
│   └── common/           # Shared components
├── pages/                # Route pages
│   ├── Home.tsx
│   ├── Login.tsx
│   ├── Register.tsx
│   ├── Venues.tsx
│   ├── VenueDetails.tsx
│   ├── Bookings.tsx
│   └── Profile.tsx
├── hooks/                # Custom React hooks
│   ├── useAuth.ts
│   ├── useVenues.ts
│   └── useBookings.ts
├── store/                # Zustand stores
│   └── authStore.ts
├── lib/                  # Utilities
│   ├── utils.ts
│   └── constants.ts
├── types/                # TypeScript types
│   └── index.ts
├── routes/               # Route configuration
│   └── index.tsx
└── App.tsx
```

---

## 🎨 Key Features to Implement

### Phase 1: Core Features
1. ✅ Project setup (Vite + React + TypeScript)
2. ⏳ Install dependencies (Tailwind, Shadcn, etc.)
3. ⏳ Setup API client with auth interceptor
4. ⏳ Authentication pages (Login, Register)
5. ⏳ Protected routes setup

### Phase 2: Venue Features
6. ⏳ Venue listing page with filters
7. ⏳ Venue details page
8. ⏳ Venue search functionality
9. ⏳ Image gallery component

### Phase 3: Booking Features
10. ⏳ Availability checker
11. ⏳ Booking form
12. ⏳ My Bookings page
13. ⏳ Booking cancellation

### Phase 4: User Features
14. ⏳ User profile page
15. ⏳ Profile editing
16. ⏳ Booking history

### Phase 5: Polish
17. ⏳ Loading states
18. ⏳ Error handling
19. ⏳ Toast notifications
20. ⏳ Responsive design
21. ⏳ Dark mode toggle

---

## 🎯 Design Goals

- **Modern & Beautiful**: State-of-the-art UI with smooth animations
- **Responsive**: Mobile-first design
- **Accessible**: WCAG 2.1 AA compliance
- **Performance**: Fast load times, optimistic updates
- **Scalable**: Feature-based architecture
- **Type-Safe**: Full TypeScript coverage

---

## 🚀 Next Steps

1. **Navigate to project**: `cd book-my-venue-ui`
2. **Install dependencies**: `npm install`
3. **Install Tailwind**: `npm install -D tailwindcss postcss autoprefixer`
4. **Initialize Tailwind**: `npx tailwindcss init -p`
5. **Install Shadcn**: `npx shadcn@latest init`
6. **Install core packages**:
   ```bash
   npm install @tanstack/react-query axios zustand react-router-dom
   npm install react-hook-form zod @hookform/resolvers
   npm install date-fns clsx tailwind-merge lucide-react sonner
   ```

---

## 📝 Important Notes

- Backend services must be running on localhost:8080-8084
- CORS is configured on backend to allow localhost:5173 (Vite default)
- JWT tokens expire after 24 hours (configurable)
- All dates use ISO 8601 format
- Currency is INR (Indian Rupees)
- Phone numbers use international format (+91...)

---

## 🔗 Related Documentation

- Backend Project: `../book-my-venue/`
- Backend Quickstart: `../book-my-venue/QUICKSTART.md`
- Backend README: `../book-my-venue/README.md`
- Backend Architecture: `../book-my-venue/ARCHITECTURE.md`

---

## 💡 Tips for AI Assistant

When continuing this project:
1. Always maintain TypeScript type safety
2. Use React Query for all API calls (caching, refetching)
3. Follow Shadcn/ui patterns for components
4. Use Tailwind CSS utilities (no custom CSS unless necessary)
5. Implement error boundaries for each major feature
6. Add loading skeletons (not spinners) for better UX
7. Use optimistic updates where appropriate
8. Keep components small and focused
9. Extract business logic to custom hooks
10. Write clean, readable code with proper comments

---

**Status**: Project initialized, ready for dependency installation and development

**Current Step**: Install dependencies and setup Tailwind + Shadcn


