import { test, expect } from '@playwright/test';
import { TestDataGenerator } from '../fixtures/test-data';

/**
 * Authentication E2E Tests
 * Tests user registration, login, and logout flows against real backend
 */

test.describe('User Authentication', () => {
  test.beforeEach(async ({ page }) => {
    // Start from home page
    await page.goto('/');
  });

  test('should register a new user successfully', async ({ page }) => {
    const userData = TestDataGenerator.generateUser();

    // Click register link
    await page.getByRole('link', { name: /register|sign up/i }).click();
    
    // Wait for register page
    await expect(page).toHaveURL(/\/register/);

    // Fill registration form
    await page.getByLabel(/first name/i).fill(userData.firstName);
    await page.getByLabel(/last name/i).fill(userData.lastName);
    await page.getByLabel(/email/i).fill(userData.email);
    await page.getByLabel(/password/i).first().fill(userData.password);
    
    // Optional fields
    if (userData.phoneNumber) {
      await page.getByLabel(/phone/i).fill(userData.phoneNumber);
    }
    if (userData.city) {
      await page.getByLabel(/city/i).fill(userData.city);
    }

    // Submit form
    await page.getByRole('button', { name: /register|sign up/i }).click();

    // Should redirect to home or dashboard
    await expect(page).toHaveURL(/\/(home|dashboard)?/, { timeout: 10000 });
    
    // Should see user's name in header
    await expect(page.getByText(userData.firstName, { exact: false })).toBeVisible();
  });

  test('should login with existing user', async ({ page }) => {
    // First, create a user via API
    const userData = TestDataGenerator.generateUser();
    await page.request.post('http://localhost:8080/api/v1/auth/register', {
      data: userData,
    });

    // Now login through UI
    await page.getByRole('link', { name: /login|sign in/i }).click();
    await expect(page).toHaveURL(/\/login/);

    await page.getByLabel(/email/i).fill(userData.email);
    await page.getByLabel(/password/i).fill(userData.password);
    await page.getByRole('button', { name: /login|sign in/i }).click();

    // Should be logged in
    await expect(page).toHaveURL(/\/(home|dashboard)?/, { timeout: 10000 });
    await expect(page.getByText(userData.firstName, { exact: false })).toBeVisible();
  });

  test('should show error for invalid credentials', async ({ page }) => {
    await page.getByRole('link', { name: /login|sign in/i }).click();

    await page.getByLabel(/email/i).fill('wrong@example.com');
    await page.getByLabel(/password/i).fill('WrongPassword123!');
    await page.getByRole('button', { name: /login|sign in/i }).click();

    // Should show error message
    await expect(page.getByText(/invalid.*credentials|incorrect.*email.*password/i)).toBeVisible();
  });

  test('should logout successfully', async ({ page }) => {
    // Create and login user
    const userData = TestDataGenerator.generateUser();
    const registerResponse = await page.request.post('http://localhost:8080/api/v1/auth/register', {
      data: userData,
    });
    const authData = await registerResponse.json();

    // Set auth tokens
    await page.evaluate((tokens) => {
      localStorage.setItem('access_token', tokens.accessToken);
      localStorage.setItem('refresh_token', tokens.refreshToken);
      localStorage.setItem('user', JSON.stringify(tokens.user));
    }, authData.data);

    await page.goto('/');
    await expect(page.getByText(userData.firstName, { exact: false })).toBeVisible();

    // Logout
    await page.getByRole('button', { name: /logout|sign out/i }).click();

    // Should be logged out
    await expect(page.getByRole('link', { name: /login|sign in/i })).toBeVisible();
  });
});

