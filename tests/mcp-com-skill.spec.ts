import { test, expect } from '@playwright/test';

test.describe('TAT Customer Service Center', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/index.html');
  });

  test('displays a success message when submitting with only the required fields filled', async ({ page }) => {
    await page.getByLabel('First name').fill('Ana');
    await page.getByLabel('Last name').fill('Silva');
    await page.getByLabel('Email').fill('ana.silva@example.com');
    await page.getByLabel('How can we help you?').fill('I need help accessing my course.');

    await page.getByRole('button', { name: 'Send' }).click();

    // The message is always in the DOM and is shown for about 3 seconds.
    const successMessage = page.getByText('Message successfully sent.', { exact: true });
    await expect(successMessage).toBeVisible();
  });
});
