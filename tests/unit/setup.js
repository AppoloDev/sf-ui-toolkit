// jsdom lacks CSS.escape and requestAnimationFrame callbacks are not needed to run synchronously.
if (!globalThis.CSS) globalThis.CSS = {};
if (!CSS.escape) CSS.escape = (value) => String(value).replace(/[^a-zA-Z0-9_-]/g, (char) => `\\${char}`);
