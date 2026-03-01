import { test, expect } from '@playwright/test';

test.describe('Home page', () => {
  test('loads and shows login or register when not authenticated', async ({ page }) => {
    await page.goto('/home');
    await expect(page.getByRole('link', { name: 'LOGIN' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'REGISTER' })).toBeVisible();
  });
});
