# 🧪 E2E Testing Suite

Complete end-to-end testing setup for BookMyVenue using Playwright, Faker.js, and AI test generation.

## 📁 Directory Structure

```
e2e/
├── playwright.config.ts          # Playwright configuration
├── TESTING_GUIDE.md              # Complete testing documentation
├── QUICK_REFERENCE.md            # Quick command reference
├── tests/                        # Test files
│   ├── smoke.spec.ts            # Quick health checks
│   ├── auth.spec.ts             # Authentication tests
│   ├── venues.spec.ts           # Venue browsing tests
│   └── booking.spec.ts          # Booking flow tests
├── fixtures/                     # Test fixtures and helpers
│   ├── test-data.ts             # Dummy data generators
│   └── auth.fixture.ts          # Authentication helpers
├── helpers/                      # Utility functions
│   └── api-helper.ts            # Direct API calls
└── examples/                     # Example test scenarios
    └── complete-flow.spec.ts    # Full user journey examples
```

## 🚀 Quick Start

### Prerequisites
1. Start all backend services (ports 8080-8084)
2. Frontend will auto-start when running tests

### Run Tests
```bash
# From project root:
npm run test:smoke      # Quick smoke tests
npm test                # Run all tests
npm run test:headed     # See browser in action
npm run test:ui         # Interactive UI mode
```

### Generate Tests with AI
```bash
npm run test:codegen    # Opens browser, records your actions
```

## 📚 Documentation

- **[TESTING_GUIDE.md](./TESTING_GUIDE.md)** - Complete guide with examples
- **[QUICK_REFERENCE.md](./QUICK_REFERENCE.md)** - Quick commands and code snippets

## 🎯 Test Suites

### Smoke Tests (`smoke.spec.ts`)
Quick tests to verify basic functionality:
- Home page loads
- Navigation works
- Backend services are reachable
- ~30 seconds

### Auth Tests (`auth.spec.ts`)
User authentication flows:
- Register new user
- Login existing user
- Invalid credentials handling
- Logout

### Venue Tests (`venues.spec.ts`)
Venue browsing and search:
- Browse venues
- Search by city
- View venue details
- Filter by type

### Booking Tests (`booking.spec.ts`)
Booking management:
- Create booking
- View user bookings
- Check availability
- Cancel booking

### Example Flows (`examples/complete-flow.spec.ts`)
Complete user journeys from registration to booking

## 🎲 Test Data

Generate realistic dummy data:
```typescript
import { TestDataGenerator } from '../fixtures/test-data';

const user = TestDataGenerator.generateUser();
const venue = TestDataGenerator.generateVenue();
const booking = TestDataGenerator.generateBooking(venueId);
```

## 🔧 Configuration

Edit `playwright.config.ts` to customize:
- Test timeout
- Browser selection
- Retry strategy
- Report format
- Video/screenshot settings

## 📊 Test Reports

After running tests:
```bash
npm run test:report    # Open HTML report
```

Reports include:
- Pass/Fail status
- Screenshots of failures
- Video recordings
- Execution times
- Detailed logs

## 🎓 Tips for Solo Developers

1. **Use AI Codegen** - `npm run test:codegen` saves 90% of time
2. **Run smoke tests daily** - Quick check everything works
3. **Use dummy data generators** - Avoid conflicts
4. **Test critical flows only** - Focus on important user journeys
5. **Watch tests run** - `npm run test:headed` helps debugging

## 🤝 Contributing

When adding new features:
1. Record test with `npm run test:codegen`
2. Replace hardcoded values with `TestDataGenerator`
3. Add test to appropriate spec file
4. Run `npm run test:smoke` to verify

---

**Start testing:** `npm run test:codegen` 🚀

