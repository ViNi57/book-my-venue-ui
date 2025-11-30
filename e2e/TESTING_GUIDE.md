# 🧪 Testing Guide - Playwright E2E Testing

Complete guide for testing your BookMyVenue app with **real backend** using Playwright and dummy data.

## 📋 Table of Contents
- [Quick Start](#quick-start)
- [Test Commands](#test-commands)
- [Writing Tests](#writing-tests)
- [AI Test Generation](#ai-test-generation)
- [Test Data Generation](#test-data-generation)
- [Best Practices](#best-practices)

---

## 🚀 Quick Start

### 1. Start Your Backend Services
```bash
# Start all 5 microservices
# User Service: http://localhost:8080
# Venue Service: http://localhost:8081
# Booking Service: http://localhost:8082
# Payment Service: http://localhost:8083
# Search Service: http://localhost:8084
```

### 2. Run Tests
```bash
# Run smoke tests first (fastest - checks if everything is working)
npm run test:smoke

# Run all tests
npm test

# Run specific test suites
npm run test:auth      # Authentication tests
npm run test:venues    # Venue browsing tests
npm run test:booking   # Booking flow tests
```

### 3. View Test Results
```bash
# Open interactive HTML report
npm run test:report
```

---

## 🎯 Test Commands

### Basic Commands
```bash
npm test                  # Run all tests in headless mode
npm run test:headed       # Run with browser visible (see what's happening)
npm run test:ui           # Open Playwright UI (interactive mode)
npm run test:debug        # Debug mode with step-by-step execution
```

### Specific Test Suites
```bash
npm run test:smoke        # Quick smoke tests (~30 seconds)
npm run test:auth         # User authentication tests
npm run test:venues       # Venue browsing and search
npm run test:booking      # Booking flow tests
```

### AI Test Generation (GAME CHANGER! 🤖)
```bash
npm run test:codegen
```
This opens a browser where you can:
1. Click through your app like a normal user
2. Playwright records your actions automatically
3. Generates test code for you!
4. Copy-paste the code into your test files

**Example:**
1. Run `npm run test:codegen`
2. Navigate to register page
3. Fill the form
4. Click submit
5. Playwright generates the test code automatically!

---

## ✍️ Writing Tests

### Basic Test Structure

```typescript
import { test, expect } from '@playwright/test';

test('test description', async ({ page }) => {
  // Navigate to page
  await page.goto('/venues');
  
  // Interact with elements
  await page.getByLabel('City').fill('Mumbai');
  await page.getByRole('button', { name: 'Search' }).click();
  
  // Assert results
  await expect(page.getByText('Mumbai')).toBeVisible();
});
```

### Testing with Authenticated User

```typescript
import { test, expect } from '../fixtures/auth.fixture';

test('user can view bookings', async ({ authenticatedPage }) => {
  // User is already logged in!
  await authenticatedPage.goto('/bookings');
  
  await expect(authenticatedPage.getByText('My Bookings')).toBeVisible();
});
```

### Using Dummy Data

```typescript
import { TestDataGenerator } from '../fixtures/test-data';

test('register new user', async ({ page }) => {
  // Generate random realistic data
  const userData = TestDataGenerator.generateUser();
  
  await page.goto('/register');
  await page.getByLabel('Email').fill(userData.email);
  await page.getByLabel('Password').fill(userData.password);
  // ... rest of the form
});
```

---

## 🎲 Test Data Generation

The `TestDataGenerator` class provides realistic dummy data using Faker.js:

### Available Methods

```typescript
// Generate random user
const user = TestDataGenerator.generateUser();
// Returns: { email, password, firstName, lastName, phone, etc. }

// Generate venue owner
const owner = TestDataGenerator.generateVenueOwner();

// Generate venue data
const venue = TestDataGenerator.generateVenue(ownerId);

// Generate booking
const booking = TestDataGenerator.generateBooking(venueId);

// Generate unique email
const email = TestDataGenerator.generateUniqueEmail();

// Generate date range
const { startTime, endTime } = TestDataGenerator.generateDateRange(7, 4);
// 7 days from now, 4 hours duration
```

### Predefined Test Users

```typescript
import { TEST_USERS } from '../fixtures/test-data';

// Use consistent test users
TEST_USERS.regularUser    // { email: 'testuser@example.com', password: 'Test@123456' }
TEST_USERS.venueOwner     // { email: 'venueowner@example.com', ... }
TEST_USERS.admin          // { email: 'admin@example.com', ... }
```

---

## 🎨 AI Test Generation Workflow

### Scenario: Test User Registration

**Old Way (Manual):**
```typescript
// You write everything manually
test('user registration', async ({ page }) => {
  await page.goto('/register');
  await page.locator('#email').fill('test@example.com');
  await page.locator('#password').fill('password');
  // ... 20 more lines
});
```

**New Way (AI Codegen):**
1. Run: `npm run test:codegen`
2. Click through your app as a user would
3. AI generates:
```typescript
// Playwright auto-generated this!
test('user registration', async ({ page }) => {
  await page.goto('/register');
  await page.getByLabel('Email').fill('test@example.com');
  await page.getByLabel('Password').fill('password');
  await page.getByRole('button', { name: 'Register' }).click();
  await expect(page).toHaveURL('/dashboard');
});
```
4. Copy, modify with dummy data, done!

---

## 📊 Test Reports

After running tests:
```bash
npm run test:report
```

You'll get:
- ✅ Pass/Fail status for each test
- 📸 Screenshots of failures
- 🎥 Video recordings of test runs
- ⏱️ Execution times
- 📝 Detailed logs

Reports are saved in `playwright-report/` directory.

---

## 🔧 Advanced Usage

### Testing Specific Files
```bash
npx playwright test auth.spec.ts              # Run one file
npx playwright test auth.spec.ts:10           # Run test at line 10
npx playwright test --grep "login"            # Run tests matching "login"
```

### Debugging Failed Tests
```bash
# Debug a specific test
npx playwright test auth.spec.ts --debug

# Run with browser visible
npm run test:headed

# Generate trace on failure (already enabled by default)
npx playwright show-trace trace.zip
```

### Parallel Execution
```typescript
// In playwright.config.ts
workers: process.env.CI ? 1 : 4  // Run 4 tests in parallel
```

---

## 🏗️ Project Structure

```
book-my-venue-ui/
├── e2e/
│   ├── fixtures/
│   │   ├── test-data.ts        # Dummy data generators
│   │   └── auth.fixture.ts     # Authentication helpers
│   └── tests/
│       ├── smoke.spec.ts       # Quick health checks
│       ├── auth.spec.ts        # Login/Register tests
│       ├── venues.spec.ts      # Venue browsing tests
│       └── booking.spec.ts     # Booking flow tests
├── playwright.config.ts        # Playwright configuration
└── package.json               # Test scripts
```

---

## 🎯 Best Practices

### 1. Always Start with Smoke Tests
```bash
npm run test:smoke  # Run this first to ensure basics work
```

### 2. Use Test Data Generators
```typescript
// ✅ Good - Random data, no conflicts
const user = TestDataGenerator.generateUser();

// ❌ Bad - Hardcoded data, will fail on re-runs
const user = { email: 'test@test.com', password: '123' };
```

### 3. Test User Flows, Not Implementation
```typescript
// ✅ Good - Tests what user sees
await page.getByRole('button', { name: 'Login' }).click();

// ❌ Bad - Depends on implementation details
await page.locator('.btn-login-class-name-xyz').click();
```

### 4. Use Meaningful Test Names
```typescript
// ✅ Good
test('user can book venue for wedding on future date', ...)

// ❌ Bad
test('test1', ...)
```

### 5. Keep Tests Independent
Each test should work alone - don't depend on previous tests.

---

## 🚨 Troubleshooting

### Backend Not Reachable
```bash
# Check if backend services are running
curl http://localhost:8080/api/v1/health
curl http://localhost:8081/api/v1/health
```

### Tests Timeout
```typescript
// Increase timeout in playwright.config.ts
timeout: 60 * 1000  // 60 seconds
```

### Element Not Found
```typescript
// Use flexible selectors
await page.getByRole('button', { name: /login|sign in/i })
// Works for "Login", "login", "Sign In", etc.
```

### Frontend Not Starting
```bash
# Make sure port 5173 is free
netstat -ano | findstr :5173

# Or change port in vite.config.ts
```

---

## 🎓 Learning Resources

- [Playwright Docs](https://playwright.dev)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)
- [Faker.js Documentation](https://fakerjs.dev/)

---

## 💡 Example Workflow for Solo Developer

### Daily Development:
```bash
# 1. Start backend services
# 2. Start frontend
npm run dev

# 3. When you add a feature, record a test
npm run test:codegen
# Click through the new feature
# Copy generated code to test file

# 4. Run tests before committing
npm run test:smoke
npm test
```

### Weekly:
```bash
# Run full test suite
npm test

# Review test report
npm run test:report

# Add more tests for critical flows
```

---

## 🎉 Quick Wins

**You can now:**
1. ✅ Test entire app without manual clicking
2. ✅ Use AI to generate tests automatically
3. ✅ Generate realistic dummy data instantly
4. ✅ Run tests against real backend
5. ✅ Get visual reports with screenshots/videos
6. ✅ Save hours of manual testing time!

**Start testing:** `npm run test:codegen` and let AI do the work! 🚀

