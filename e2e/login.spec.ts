import { test, expect } from '@playwright/test';

test.describe('Login page', () => {
  test('shows login form and heading', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: /player login/i })).toBeVisible();
    await expect(page.getByLabel(/email/i)).toBeVisible();
    await expect(page.getByLabel(/password/i)).toBeVisible();
    await expect(page.getByRole('button', { name: /login/i })).toBeVisible();
  });

  test('can fill and submit login form', async ({ page }) => {
    await page.goto('/');
    await page.getByLabel(/email/i).fill('test@example.com');
    await page.getByLabel(/password/i).fill('password123');
    await page.getByRole('button', { name: /^login$/i }).click();
    await page.waitForTimeout(3000);
    const path = new URL(page.url()).pathname;
    expect(['/', '/login', '/home']).toContain(path);
  });

  test('has link to register', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('link', { name: /register here/i })).toBeVisible();
  });
});
