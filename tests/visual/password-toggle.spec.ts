import { expect, test } from '@playwright/test';
import { open, previews } from './helpers';

// Behavior in a real browser, then the look of every example hidden and revealed, in light and dark, on desktop and mobile.
for (const file of previews('password-toggle')) {
    test(`${file}: reveals and hides the password`, async ({ page }) => {
        await open(page, file);
        const toggles = page.locator('[data-slot="password-toggle"]');
        const count = await toggles.count();
        expect(count).toBeGreaterThan(0);

        for (let i = 0; i < count; i++) {
            const toggle = toggles.nth(i);
            await expect(toggle).toHaveAttribute('aria-pressed', 'false');
            await toggle.click();
            await expect(toggle).toHaveAttribute('aria-pressed', 'true');
            await expect(toggle).toHaveAttribute('aria-label', (await toggle.getAttribute('data-hide-label')) ?? '');
            await toggle.click();
            await expect(toggle).toHaveAttribute('aria-pressed', 'false');
        }
    });

    test(`${file}: look`, async ({ page }) => {
        await open(page, file);
        await expect(page).toHaveScreenshot(`${file}-hidden.png`);

        const toggles = page.locator('[data-slot="password-toggle"]');
        for (let i = 0; i < (await toggles.count()); i++) {
            await toggles.nth(i).click();
        }
        // Move the pointer away so no hover state is captured.
        await page.mouse.move(0, 0);
        await expect(page).toHaveScreenshot(`${file}-revealed.png`);
    });
}
