import { expect, test, type Page } from '@playwright/test';
import { open, previews } from './helpers';

const rows = '[role=option], [role=treeitem]';

/** Opens the first popup of the example (embedded examples have none) and returns the root of the cascader. */
async function show(page: Page, file: string) {
    await open(page, file);
    const trigger = page.locator('[data-cascader-target=trigger]').first();
    if (await trigger.count()) {
        await trigger.click();
        await page.waitForTimeout(300);
    }
}

// Every example: it renders, opens, lists rows, and logs no error.
for (const file of previews('cascader')) {
    test(`${file}: opens and lists rows`, async ({ page }) => {
        const errors: string[] = [];
        page.on('pageerror', (error) => errors.push(error.message));
        await show(page, file);
        await expect(page.locator(rows).first()).toBeVisible();
        expect(errors).toEqual([]);
    });

    test(`${file}: look`, async ({ page }) => {
        await open(page, file);
        // Avatars come from an external service: keep their box, not their pixels.
        const masks = [page.locator('img')];
        await expect(page).toHaveScreenshot(`${file}-closed.png`, { mask: masks });
        await show(page, file);
        await page.mouse.move(0, 0);
        await expect(page).toHaveScreenshot(`${file}-open.png`, { mask: masks });
    });
}

// Behavior of the main examples. Below 640px the columns mode becomes a drill-down, tested apart.
test('columns: choosing through the columns shows the full path', async ({ page }, info) => {
    test.skip(info.project.name.startsWith('mobile'), 'drill-down on narrow screens');
    await show(page, 'cascader-1.html');
    await page.getByRole('option', { name: 'Americas' }).click();
    await page.getByRole('option', { name: 'United States' }).click();
    await page.getByRole('option', { name: 'California' }).click();
    await expect(page.locator('[data-cascader-target=display]').first()).toContainText('California');
    await expect(page.locator('[data-cascader-target=display]').first()).toContainText('Americas');
});

test('drill down: a tap on a branch opens it and a "Select" row chooses it', async ({ page }) => {
    await show(page, 'cascader-2.html');
    await page.getByRole('option', { name: 'Development' }).click();
    await expect(page.getByRole('option', { name: 'PHP' })).toBeVisible();
    await page.locator('[role=option][data-select=true]').click();
    await expect(page.locator('[data-cascader-target=display]').first()).toContainText('Development');
});

test('Escape closes the popup', async ({ page }) => {
    await show(page, 'cascader-2.html');
    await expect(page.locator(rows).first()).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator(rows).first()).toBeHidden();
});
