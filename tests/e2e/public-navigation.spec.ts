import { expect, test } from '@playwright/test';

test('shows public quests and supports category URLs', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /まちの隠れた魅力/ })).toBeVisible();

  await page.goto('/quests?category=nature');
  await expect(page).toHaveURL(/category=nature/);
  await expect(page.getByText('件のクエスト')).toBeVisible();
});

test('browses published spots and opens a spot detail page', async ({ page }) => {
  await page.goto('/spots');
  await expect(page.getByRole('heading', { name: 'みんなのスポット' })).toBeVisible();

  const firstSpot = page.locator('main a[href^="/spots/"]:not([href="/spots/register"])').first();
  await expect(firstSpot).toBeVisible();
  await firstSpot.click();
  await expect(page).toHaveURL(/\/spots\/[^/]+$/);
  await expect(page.getByText('登録者：')).toBeVisible();
});
