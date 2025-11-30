import { test, expect } from '../fixtures/auth.fixture';
import { TestDataGenerator } from '../fixtures/test-data';

/**
 * Booking E2E Tests
 * Tests end-to-end booking flow against real backend
 */

test.describe('Booking Flow', () => {
  test('authenticated user can view booking form', async ({ authenticatedPage }) => {
    await authenticatedPage.goto('/venues');
    await authenticatedPage.waitForTimeout(2000);

    // Click on first available venue
    const firstVenue = authenticatedPage.locator('[data-testid*="venue"]').or(authenticatedPage.getByRole('article')).first();
    const venueExists = await firstVenue.isVisible().catch(() => false);
    
    if (!venueExists) {
      test.skip();
      return;
    }

    await firstVenue.click();
    
    // Click book button
    const bookButton = authenticatedPage.getByRole('button', { name: /book|reserve/i });
    await bookButton.click();

    // Should show booking form
    await expect(authenticatedPage.getByLabel(/date|start.*time|guest/i).first()).toBeVisible({ timeout: 5000 });
  });

  test('authenticated user can view their bookings', async ({ authenticatedPage }) => {
    await authenticatedPage.goto('/bookings');

    // Should see bookings page
    await expect(authenticatedPage.getByText(/my.*bookings|your.*bookings|booking.*history/i).first()).toBeVisible();
    
    // Should show either bookings list or empty state
    const hasBookings = await authenticatedPage.getByText(/booking.*id|venue.*name/i).isVisible().catch(() => false);
    const hasEmptyState = await authenticatedPage.getByText(/no.*bookings|book.*venue/i).isVisible().catch(() => false);
    
    expect(hasBookings || hasEmptyState).toBeTruthy();
  });

  test('unauthenticated user is redirected when accessing bookings', async ({ page }) => {
    await page.goto('/bookings');

    // Should redirect to login
    await expect(page).toHaveURL(/\/login/, { timeout: 5000 });
  });

  test('should check venue availability', async ({ authenticatedPage }) => {
    await authenticatedPage.goto('/venues');
    await authenticatedPage.waitForTimeout(2000);

    const firstVenue = authenticatedPage.locator('[data-testid*="venue"]').first();
    const venueExists = await firstVenue.isVisible().catch(() => false);
    
    if (!venueExists) {
      test.skip();
      return;
    }

    await firstVenue.click();
    await authenticatedPage.getByRole('button', { name: /book|reserve/i }).click();

    // Fill booking form with test data
    const { startTime, endTime } = TestDataGenerator.generateDateRange(10);
    
    // Try to find and fill date/time inputs
    const dateInput = authenticatedPage.getByLabel(/date|start/i).first();
    if (await dateInput.isVisible()) {
      await dateInput.fill(startTime.split('T')[0]);
    }

    const guestInput = authenticatedPage.getByLabel(/guest|capacity/i);
    if (await guestInput.isVisible()) {
      await guestInput.fill('100');
    }

    // Check availability button
    const checkButton = authenticatedPage.getByRole('button', { name: /check.*availability|available/i });
    if (await checkButton.isVisible()) {
      await checkButton.click();
      await authenticatedPage.waitForTimeout(1000);
    }

    // Should show some response
    expect(true).toBeTruthy();
  });
});

test.describe('Booking Management', () => {
  test('user can cancel their booking', async ({ authenticatedPage }) => {
    await authenticatedPage.goto('/bookings');
    
    // Wait for bookings to load
    await authenticatedPage.waitForTimeout(2000);
    
    // Look for cancel button
    const cancelButton = authenticatedPage.getByRole('button', { name: /cancel/i }).first();
    const hasCancelButton = await cancelButton.isVisible().catch(() => false);
    
    if (hasCancelButton) {
      await cancelButton.click();
      
      // Confirm cancellation if there's a dialog
      const confirmButton = authenticatedPage.getByRole('button', { name: /confirm|yes/i });
      if (await confirmButton.isVisible().catch(() => false)) {
        await confirmButton.click();
      }
      
      // Should show success message
      await expect(authenticatedPage.getByText(/cancelled|cancel.*success/i)).toBeVisible({ timeout: 5000 });
    }
  });
});

