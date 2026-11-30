import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';

export default defineConfig({
    // The controllers live outside this folder: resolve their bare imports from here.
    resolve: {
        alias: { '@hotwired/stimulus': fileURLToPath(new URL('./node_modules/@hotwired/stimulus/dist/stimulus.js', import.meta.url)) },
    },
    test: {
        environment: 'jsdom',
        include: ['*.test.js'],
        setupFiles: ['./setup.js'],
    },
});
