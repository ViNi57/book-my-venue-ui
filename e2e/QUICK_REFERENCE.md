# 🚀 Quick Reference - E2E Testing

## Fast Commands
```bash
# Run tests
npm test                    # All tests
npm run test:smoke          # Quick check (~30s)
npm run test:headed         # See browser

# AI Generate tests (BEST FOR SOLO DEV!)
npm run test:codegen        # Record actions → Get code

# View results
npm run test:report         # Open HTML report
```

## Generate Dummy Data
```typescript
import { TestDataGenerator } from '../fixtures/test-data';

// Random user
const user = TestDataGenerator.generateUser();
// user.email, user.password, user.firstName, etc.

// Random venue
const venue = TestDataGenerator.generateVenue(ownerId);

// Random booking
const booking = TestDataGenerator.generateBooking(venueId);

// Date range (7 days from now, 4 hours duration)
const { startTime, endTime } = TestDataGenerator.generateDateRange(7, 4);
```

## Simple Test Template
```typescript
import { test, expect } from '@playwright/test';

test('my test', async ({ page }) => {
  await page.goto('/my-page');
  await page.getByLabel('Search').fill('Mumbai');
  await page.getByRole('button', { name: 'Search' }).click();
  await expect(page.getByText('Results')).toBeVisible();
});
```

## Authenticated Test
```typescript
import { test, expect } from '../fixtures/auth.fixture';

test('logged in test', async ({ authenticatedPage }) => {
  // User already logged in!
  await authenticatedPage.goto('/bookings');
  await expect(authenticatedPage.getByText('My Bookings')).toBeVisible();
});
```

## Find Elements
```typescript
// By role (BEST)
page.getByRole('button', { name: 'Login' })
page.getByRole('link', { name: /venues/i })

// By label
page.getByLabel('Email')

// By text
page.getByText('Welcome')

// By placeholder
page.getByPlaceholder('Search venues')
```

## Common Actions
```typescript
// Navigate
await page.goto('/venues');

// Click
await page.getByRole('button', { name: 'Search' }).click();

// Fill input
await page.getByLabel('Email').fill('test@example.com');

// Select dropdown
await page.getByLabel('City').selectOption('Mumbai');

// Check checkbox
await page.getByLabel('Remember me').check();

// Wait
await page.waitForTimeout(2000); // 2 seconds
```

## Assertions
```typescript
// Visible
await expect(page.getByText('Success')).toBeVisible();

// URL
await expect(page).toHaveURL(/\/dashboard/);

// Text content
await expect(page.getByRole('heading')).toHaveText('Welcome');

// Count
await expect(page.getByTestId('venue-card')).toHaveCount(5);

// Disabled
await expect(page.getByRole('button')).toBeDisabled();
```

## API Calls in Tests
```typescript
import { ApiHelper } from '../helpers/api-helper';

test('test with API setup', async ({ page, request }) => {
  const api = new ApiHelper(request);
  
  // Create test user via API
  const { user, tokens } = await api.registerUser();
  
  // Set tokens in browser
  await page.goto('/');
  await page.evaluate((authTokens) => {
    localStorage.setItem('access_token', authTokens.accessToken);
  }, tokens);
  
  // Now test UI
  await page.goto('/profile');
});
```

## Debug Tips
```bash
# Debug mode (step through)
npm run test:debug

# Run with browser visible
npm run test:headed

# Run single test file
npx playwright test auth.spec.ts

# Run test at specific line
npx playwright test auth.spec.ts:25
```

## Before Running Tests
```
✅ Start backend services (8080-8084)
✅ Frontend will auto-start via npm test
```

## Pro Tips for Solo Developers

### 1. Use Codegen (Save 90% time!)
```bash
npm run test:codegen
# Click through your app → Copy code → Paste → Done!
```

### 2. Test Critical Flows Only
- ✅ Login/Register
- ✅ Main user journey (browse → book → pay)
- ✅ Error cases
- ❌ Don't test every tiny detail

### 3. Use Dummy Data
```typescript
// ✅ Good - Fresh data every time
const user = TestDataGenerator.generateUser();

// ❌ Bad - Will fail second time
const user = { email: 'test@test.com' };
```

### 4. Run Smoke Tests Daily
```bash
npm run test:smoke  # Quick check everything works
```

### 5. Full Tests Weekly
```bash
npm test  # Run everything before deploying
```

---

**Need more?** See [TESTING_GUIDE.md](./TESTING_GUIDE.md) for complete documentation.

## 📁 All Testing Files

Everything is in the `e2e/` directory:
- `e2e/TESTING_GUIDE.md` - Full documentation
- `e2e/QUICK_REFERENCE.md` - This file
- `e2e/tests/` - All test files
- `e2e/fixtures/` - Data generators
- `e2e/helpers/` - API helpers
- `e2e/examples/` - Example flows

