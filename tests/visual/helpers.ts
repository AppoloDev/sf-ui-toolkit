import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Page } from '@playwright/test';

const dist = resolve(process.env.SWEEP_DIST ?? '../../dist');

/** The preview pages of the examples of a recipe: dist/preview/<recipe>-<n>.html, in order. */
export function previews(recipe: string): string[] {
    return readdirSync(`${dist}/preview`)
        .filter((file) => new RegExp(`^${recipe}-\\d+\\.html$`).test(file))
        .sort((a, b) => parseInt(a.replace(/\D+/g, ''), 10) - parseInt(b.replace(/\D+/g, ''), 10));
}

/** Opens a preview and waits until the Stimulus controllers are registered and the page has settled. */
export async function open(page: Page, file: string): Promise<void> {
    await page.goto(`/preview/${file}`, { waitUntil: 'load' });
    await page.evaluate(() => (window as unknown as { controllersReady?: Promise<unknown> }).controllersReady);
    // The Tailwind browser runtime and the icons need a moment after load.
    await page.waitForTimeout(700);
}
