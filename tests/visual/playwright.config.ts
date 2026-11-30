import { defineConfig } from '@playwright/test';
import { resolve } from 'node:path';

const dist = resolve(process.env.SWEEP_DIST ?? '../../dist');
const port = Number(process.env.VISUAL_PORT ?? 4174);

// One spec per recipe (tests/visual/<recipe>.spec.ts) opens the preview pages of its examples in a real browser,
// checks the behavior and compares screenshots with the references. The references are made by the CI (Linux, the same
// fonts every time) and kept on the `test-status` branch: VISUAL_SNAPSHOTS points to that folder.
export default defineConfig({
    testDir: '.',
    testMatch: '*.spec.ts',
    fullyParallel: true,
    timeout: 60_000,
    workers: 4,
    retries: 1,
    reporter: [['line'], ['json', { outputFile: 'results.json' }]],
    snapshotPathTemplate: `${process.env.VISUAL_SNAPSHOTS ?? resolve('__snapshots__')}/{testFileName}/{projectName}/{arg}{ext}`,
    expect: {
        toHaveScreenshot: { animations: 'disabled', caret: 'hide', maxDiffPixelRatio: 0.002 },
    },
    projects: [
        { name: 'desktop-light', use: { viewport: { width: 1024, height: 700 }, colorScheme: 'light' } },
        { name: 'desktop-dark', use: { viewport: { width: 1024, height: 700 }, colorScheme: 'dark' } },
        { name: 'mobile-light', use: { viewport: { width: 375, height: 700 }, colorScheme: 'light', hasTouch: true, isMobile: true, deviceScaleFactor: 2 } },
        { name: 'mobile-dark', use: { viewport: { width: 375, height: 700 }, colorScheme: 'dark', hasTouch: true, isMobile: true, deviceScaleFactor: 2 } },
    ],
    use: { baseURL: `http://127.0.0.1:${port}` },
    webServer: {
        command: `python3 -m http.server ${port} --bind 127.0.0.1 --directory "${dist}"`,
        url: `http://127.0.0.1:${port}/index.html`,
        reuseExistingServer: true,
        timeout: 30_000,
    },
});
