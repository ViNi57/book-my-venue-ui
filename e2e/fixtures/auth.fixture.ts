import { test as base, expect } from '@playwright/test';
import { TestDataGenerator, API_ENDPOINTS } from './test-data';
import type { User, AuthResponse } from '@/types';

/**
 * Extended test fixture with authentication helpers
 * This allows you to easily test authenticated flows
 */

type AuthFixtures = {
  authenticatedUser: { user: User; tokens: AuthResponse };
  authenticatedPage: any;
};

/**
 * Create a user and authenticate them
 */
async function createAndAuthenticateUser(request: any) {
  const userData = TestDataGenerator.generateUser();
  
  // Register user
  const registerResponse = await request.post(`${API_ENDPOINTS.user}/api/v1/auth/register`, {
    data: userData,
  });
  
  expect(registerResponse.ok()).toBeTruthy();
  const authData = await registerResponse.json();
  
  return {
    user: authData.data.user,
    tokens: authData.data,
    credentials: { email: userData.email, password: userData.password },
  };
}

export const test = base.extend<AuthFixtures>({
  /**
   * Fixture that provides an authenticated user
   * Usage: async ({ authenticatedUser }) => { ... }
   */
  authenticatedUser: async ({ request }, use) => {
    const { user, tokens } = await createAndAuthenticateUser(request);
    await use({ user, tokens });
  },

  /**
   * Fixture that provides a page with authenticated context
   * Usage: async ({ authenticatedPage }) => { ... }
   */
  authenticatedPage: async ({ page, request }, use) => {
    const { tokens } = await createAndAuthenticateUser(request);
    
    // Set auth tokens in localStorage
    await page.goto('/');
    await page.evaluate((authData) => {
      localStorage.setItem('access_token', authData.accessToken);
      localStorage.setItem('refresh_token', authData.refreshToken);
      localStorage.setItem('user', JSON.stringify(authData.user));
    }, tokens);
    
    await use(page);
  },
});

export { expect };

