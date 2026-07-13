import { expect, test } from '@playwright/test';

test('shows public quests and supports category URLs', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /まちの隠れた魅力/ })).toBeVisible();

  await page.goto('/quests?category=nature');
  await expect(page).toHaveURL(/category=nature/);
  await expect(page.getByText('件のクエスト')).toBeVisible();
});
