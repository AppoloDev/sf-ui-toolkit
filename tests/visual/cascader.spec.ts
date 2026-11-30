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
// Rows are found by CSS: the popup is not always in the accessibility tree, so getByRole would not see it.
const row = (page: Page, text: string) => page.locator(rows, { hasText: text }).first();

// In columns, pointing at a branch opens it and redraws the columns, so the row under the pointer is replaced.
// Point first, let the redraw happen, then click: the same order a person follows.
async function click(page: Page, text: string) {
    await row(page, text).hover();
    await page.waitForTimeout(150);
    await row(page, text).click();
}

test('columns: choosing through the columns shows the full path', async ({ page }, info) => {
    test.skip(info.project.name.startsWith('mobile'), 'drill-down on narrow screens');
    await show(page, 'cascader-1.html');
    await click(page, 'Americas');
    await click(page, 'United States');
    await click(page, 'California');
    const display = page.locator('[data-cascader-target=display]').first();
    await expect(display).toContainText('California');
    await expect(display).toContainText('Americas');
});

test('drill down: a tap on a branch shows its children', async ({ page }) => {
    await show(page, 'cascader-2.html');
    await row(page, 'Development').click();
    await expect(row(page, 'PHP')).toBeVisible();
    await row(page, 'PHP').click();
    await expect(page.locator('[data-cascader-target=display]').first()).toContainText('PHP');
});

test('selectable branches: a tap opens the branch, the "Select" row chooses it', async ({ page }) => {
    await show(page, 'cascader-5.html');
    // Columns (desktop) choose the branch with a click; drill-down (mobile) opens it and offers a row to choose it.
    await click(page, 'Documents');
    const select = page.locator('[role=option][data-select=true]');
    if (await select.count()) await select.click();
    await expect(page.locator('[data-cascader-target=display]').first()).toContainText('Documents');
});

test('Escape closes the popup', async ({ page }) => {
    await show(page, 'cascader-2.html');
    await expect(page.locator(rows).first()).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator(rows).first()).toBeHidden();
});
