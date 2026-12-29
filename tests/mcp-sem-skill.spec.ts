import { test, expect } from '@playwright/test';

test('envia o formulário preenchendo apenas os campos obrigatórios', async ({ page }) => {
  await page.goto('/index.html');

  const firstName = page.getByRole('textbox', { name: 'First name' });
  const lastName = page.getByRole('textbox', { name: 'Last name' });
  const email = page.getByRole('textbox', { name: 'Email' });
  const message = page.getByRole('textbox', { name: 'How can we help you?' });

  await firstName.fill('Ana');
  await lastName.fill('Silva');
  await email.fill('ana.silva@example.com');
  await message.fill('Gostaria de saber mais sobre os cursos.');
  await page.getByRole('button', { name: 'Send' }).click();

  await expect(page.getByText('Message successfully sent.')).toBeVisible();
  await expect(page.getByText('Validate the required fields!')).toBeHidden();

  await expect(firstName).toHaveValue('');
  await expect(lastName).toHaveValue('');
  await expect(email).toHaveValue('');
  await expect(message).toHaveValue('');
});
