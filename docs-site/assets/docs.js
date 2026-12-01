// Documentation interactions: tabs, copy, responsive width, preview height.
document.addEventListener('click', (event) => {
    const tab = event.target.closest('[data-tab]');
    if (tab) {
        const group = tab.closest('[data-tabs]');
        group.querySelectorAll('[data-tab]').forEach((button) => button.setAttribute('aria-selected', String(button === tab)));
        group.querySelectorAll('[data-panel]').forEach((panel) => { panel.hidden = panel.dataset.panel !== tab.dataset.tab; });
        return;
    }

    const width = event.target.closest('[data-width]');
    if (width) {
        const example = width.closest('[data-example]');
        example.querySelector('iframe').style.width = width.dataset.width;
        example.querySelectorAll('[data-width]').forEach((button) => button.setAttribute('aria-pressed', String(button === width)));
    }
});

window.addEventListener('message', (event) => {
    if (event.data?.type !== 'preview-height') {
        return;
    }
    document.querySelectorAll('iframe[data-preview]').forEach((frame) => {
        if (frame.contentWindow === event.source && !('fixed' in frame.dataset)) {
            frame.style.height = `${Math.ceil(event.data.height)}px`;
        }
    });
});

document.addEventListener('click', (event) => {
    const theme = event.target.closest('[data-theme-set]');
    if (!theme) return;
    try { localStorage.setItem('docs-theme', theme.dataset.themeSet); } catch (error) { /* private mode: the choice lasts for this page only */ }
    window.applyDocsTheme();
});

// Global search: a palette (button in the header, "/" or Ctrl/Cmd+K) over search-index.json, built with the docs.
(() => {
    const dialog = document.querySelector('[data-search-dialog]');
    if (!dialog) return;
    const input = dialog.querySelector('[data-search-input]');
    const list = dialog.querySelector('[data-search-results]');
    const status = dialog.querySelector('[data-search-status]');
    const mac = /Mac|iPhone|iPad/.test(navigator.platform);
    document.querySelectorAll('[data-search-hint]').forEach((hint) => { hint.textContent = mac ? '⌘K' : 'Ctrl K'; });

    let index = null;
    let loading = null;
    let results = [];
    let active = 0;

    const fold = (text) => text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    const escape = (text) => text.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
    const kinds = { component: 'Component', block: 'Block', ux: 'Symfony UX' };

    const load = () => loading ??= fetch('search-index.json')
        .then((response) => response.json())
        .then((entries) => {
            index = entries.map((entry) => ({
                ...entry,
                title: fold(entry.e ?? ''),
                page: fold(entry.t),
                desc: fold(entry.d ?? ''),
                code: fold(entry.c ?? ''),
            }));
        })
        .catch(() => { loading = null; status.textContent = 'The search index could not be loaded.'; });

    const count = (haystack, term) => {
        let n = 0;
        for (let at = haystack.indexOf(term); at !== -1 && n < 5; at = haystack.indexOf(term, at + term.length)) n++;
        return n;
    };

    const search = (query) => {
        const terms = fold(query).split(/\s+/).filter(Boolean);
        if (!terms.length) return [];
        const found = [];
        for (const entry of index) {
            let score = 0;
            let all = true;
            for (const term of terms) {
                const inTitle = entry.title.includes(term);
                const inPage = entry.page.includes(term);
                const inDesc = entry.desc.includes(term);
                const inCode = count(entry.code, term);
                if (!inTitle && !inPage && !inDesc && !inCode) { all = false; break; }
                // A whole word weighs more than a part of one (search, not research).
                const word = new RegExp(`(^|[^a-z0-9])${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-z0-9]|$)`);
                score += (inTitle ? 10 : 0) + (inPage ? 6 : 0) + (inDesc ? 4 : 0) + inCode * 1.5 + (inCode && word.test(entry.code) ? 3 : 0) + (word.test(entry.title) ? 4 : 0);
            }
            // A page entry (no example) ranks first only when its own title matches.
            if (all) found.push({ entry, score: score + (entry.i ? 0 : 2) });
        }
        return found.sort((a, b) => b.score - a.score).slice(0, 60).map((hit) => hit.entry);
    };

    const snippet = (entry, terms) => {
        const lines = (entry.c ?? '').split('\n');
        const line = lines.find((l) => terms.some((term) => fold(l).includes(term)));
        if (!line) return '';
        const text = line.trim();
        const folded = fold(text);
        const first = Math.min(...terms.map((term) => (folded.indexOf(term) === -1 ? Infinity : folded.indexOf(term))));
        const start = Math.max(0, first - 30);
        let out = escape(text.slice(start, start + 110));
        for (const term of terms) out = out.replace(new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), (m) => `<mark class="rounded bg-yellow-200 px-0.5 text-foreground dark:bg-yellow-500/40">${m}</mark>`);
        return `${start > 0 ? '…' : ''}${out}`;
    };

    const paint = () => {
        const terms = fold(input.value).split(/\s+/).filter(Boolean);
        list.innerHTML = results.map((entry, n) => {
            const href = `${entry.p}.html${entry.i ? `#${entry.p}-${entry.i}` : ''}`;
            const code = entry.i ? snippet(entry, terms) : '';
            return `<li role="option" id="search-option-${n}" aria-selected="${n === active}" class="rounded-md aria-selected:bg-accent"><a href="${href}" class="block rounded-md px-3 py-2 outline-none">`
                + `<span class="flex items-center gap-2 text-sm"><span class="font-medium">${escape(entry.t)}</span>${entry.e ? `<span class="text-muted-foreground">›</span><span>${escape(entry.e)}</span>` : ''}<span class="ms-auto rounded-full border border-border px-2 text-xs text-muted-foreground">${kinds[entry.k] ?? ''}</span></span>`
                + (entry.d && !entry.i ? `<span class="mt-0.5 block truncate text-xs text-muted-foreground">${escape(entry.d)}</span>` : '')
                + (code ? `<code class="mt-1 block truncate font-mono text-xs text-muted-foreground">${code}</code>` : '')
                + '</a></li>';
        }).join('');
        input.setAttribute('aria-activedescendant', results.length ? `search-option-${active}` : '');
        list.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
        status.textContent = !terms.length ? 'Type to search the names, descriptions and code of every example.' : results.length ? `${results.length}${results.length === 60 ? '+' : ''} result${results.length > 1 ? 's' : ''}` : 'No result.';
    };

    const run = async () => {
        if (!index) { status.textContent = 'Loading…'; await load(); if (!index) return; }
        results = search(input.value);
        active = 0;
        paint();
    };

    const open = () => { if (!dialog.open) dialog.showModal(); input.focus(); input.select(); run(); };

    document.addEventListener('click', (event) => {
        if (event.target.closest('[data-search-open]')) open();
        else if (event.target === dialog) dialog.close();
        else if (dialog.open && event.target.closest('[data-search-results] a')) dialog.close();
    });
    document.addEventListener('keydown', (event) => {
        const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable;
        if (((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') || (event.key === '/' && !typing && !dialog.open)) {
            event.preventDefault();
            open();
        }
    });
    input.addEventListener('input', run);
    input.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            if (!results.length) return;
            active = (active + (event.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length;
            paint();
        } else if (event.key === 'Enter' && results[active]) {
            event.preventDefault();
            list.querySelector('[aria-selected="true"] a')?.click();
        }
    });
    // Landing on a result: the example is scrolled to, and the sticky header must not hide it (scroll-mt on the section).
})();

// Shareable examples: the "#" next to an example title copies its link; a link with a hash lands on the example even
// though the previews above it (lazy iframes) change height while they load.
(() => {
    document.addEventListener('click', async (event) => {
        const anchor = event.target.closest('[data-anchor]');
        if (!anchor) return;
        event.preventDefault();
        history.replaceState(null, '', anchor.getAttribute('href'));
        document.getElementById(anchor.getAttribute('href').slice(1))?.scrollIntoView({ block: 'start' });
        try {
            await navigator.clipboard.writeText(location.href);
            const label = anchor.getAttribute('aria-label');
            anchor.textContent = 'Copied';
            anchor.style.opacity = '1';
            setTimeout(() => { anchor.textContent = '#'; anchor.style.opacity = ''; anchor.setAttribute('aria-label', label); }, 1500);
        } catch (error) {
            // The clipboard is not available: the address bar already holds the link.
        }
    });

    const land = () => {
        if (!location.hash) return;
        const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (target) target.scrollIntoView({ block: 'start' });
    };
    addEventListener('load', () => { land(); setTimeout(land, 500); setTimeout(land, 1500); });
    addEventListener('hashchange', land);
    // Test status: the CI publishes the result of the tests of each component to the `test-status` branch. The sidebar
    // and the page of a component show it; a component without test shows nothing. The detail mirrors the markup of the
    // TestResults component of this kit (test-results recipe), built here because the data arrives after the page.
    const STATUS_BASE = 'https://raw.githubusercontent.com/AppoloDev/sf-ui-toolkit/test-status/';
    // One file per kind of test: unit tests of the controller (unit.json) and tests in a real browser (visual.json).
    const STATUS_FILES = { 'unit.json': 'Unit', 'visual.json': 'Browser' };
    const SVG = 'http://www.w3.org/2000/svg';
    const ICONS = {
        passed: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
        failed: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
        skipped: '<circle cx="12" cy="12" r="10"/><path d="M8 12h8"/>',
        chevron: '<path d="m9 18 6-6-6-6"/>',
    };
    const TONES = { passed: 'text-green-600 dark:text-green-400', failed: 'text-destructive', skipped: 'text-muted-foreground' };
    const element = (tag, className, text) => {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (undefined !== text) node.textContent = text;

        return node;
    };
    const svg = (name, className) => {
        const node = document.createElementNS(SVG, 'svg');
        node.setAttribute('viewBox', '0 0 24 24');
        node.setAttribute('fill', 'none');
        node.setAttribute('stroke', 'currentColor');
        node.setAttribute('stroke-width', '2');
        node.setAttribute('stroke-linecap', 'round');
        node.setAttribute('stroke-linejoin', 'round');
        node.setAttribute('aria-hidden', 'true');
        node.setAttribute('class', className);
        node.innerHTML = ICONS[name];

        return node;
    };
    const count = (status, number, label, tone) => {
        const span = element('span', `inline-flex items-center gap-1 ${tone}`);
        span.append(svg(status, 'size-4'), ` ${number} ${label}`);

        return span;
    };
    const results = (recipe, data) => {
        // The whole panel is a native <details>, closed by default: the header (title, counts, bar) is its summary.
        const root = element('details', 'group/results overflow-hidden rounded-lg border bg-card text-sm text-card-foreground');
        root.dataset.slot = 'test-results';
        root.setAttribute('aria-label', 'Test results');
        const header = element('summary', 'grid cursor-pointer list-none gap-2 p-3 outline-none hover:bg-accent/40 focus-visible:ring-[3px] focus-visible:ring-ring/50 group-open/results:border-b [&::-webkit-details-marker]:hidden');
        const line = element('div', 'flex flex-wrap items-center gap-x-4 gap-y-1');
        line.append(svg('chevron', 'size-4 shrink-0 text-muted-foreground transition-transform group-open/results:rotate-90'));
        const failed = recipe.failed > 0;
        line.append(
            element('h3', 'm-0 text-sm font-semibold', failed ? `❌ ${recipe.failed} of ${recipe.total} tests fail` : `✅ ${recipe.total} tests pass`),
            count('passed', recipe.passed, 'passed', TONES.passed),
            count('failed', recipe.failed, 'failed', failed ? TONES.failed : TONES.skipped),
        );
        const when = data.updated ? new Date(data.updated).toLocaleString() : '';
        const ran = [data.commit, when].filter(Boolean).join(', ');
        if (ran) line.append(element('span', 'ml-auto text-xs text-muted-foreground', `${recipe.kinds.join(' and ')} tests, last run on ${ran}`));
        const bar = element('div', 'flex h-1.5 overflow-hidden rounded-full bg-muted');
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', `${recipe.passed} passed, ${recipe.failed} failed`);
        const part = (className, share) => { const span = element('span', className); span.style.width = `${share * 100}%`; return span; };
        bar.append(part('bg-green-500', recipe.passed / recipe.total), part('bg-destructive', recipe.failed / recipe.total));
        header.append(line, bar);
        root.append(header);

        const suites = new Map();
        recipe.tests.forEach((test) => suites.set(test.suite, [...(suites.get(test.suite) ?? []), test]));
        suites.forEach((tests, name) => {
            const suiteFailed = tests.filter((test) => 'failed' === test.status).length;
            const group = element('details', 'group border-b last:border-b-0');
            group.open = suiteFailed > 0;
            const summary = element('summary', 'flex cursor-pointer list-none items-center gap-2 px-3 py-2 outline-none hover:bg-accent/40 focus-visible:ring-[3px] focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden');
            summary.append(
                svg('chevron', 'size-4 shrink-0 transition-transform group-open:rotate-90'),
                svg(suiteFailed ? 'failed' : 'passed', `size-4 shrink-0 ${suiteFailed ? TONES.failed : TONES.passed}`),
                element('span', 'min-w-0 flex-1 truncate font-medium', name || 'Tests'),
                element('span', 'text-xs text-muted-foreground', String(tests.length)),
            );
            const list = element('ul', 'm-0 list-none p-0 pb-1');
            tests.forEach((test) => {
                const item = element('li', 'px-3 py-1 pl-9');
                const row = element('div', 'flex items-center gap-2');
                row.append(svg(test.status, `size-3.5 shrink-0 ${TONES[test.status]}`), element('span', 'min-w-0 flex-1 truncate', test.name));
                item.append(row);
                if (test.error) item.append(element('pre', 'mt-1 overflow-x-auto whitespace-pre-wrap rounded-md bg-destructive/5 p-2 font-mono text-xs text-destructive', test.error));
                list.append(item);
            });
            group.append(summary, list);
            root.append(group);
        });

        return root;
    };
    // Puts the files together: the tests of each recipe get the kind of test in front of their suite, the counts add up.
    const merge = (files) => {
        const merged = { updated: '', commit: '', recipes: {} };
        Object.entries(files).forEach(([file, data]) => {
            if (!data) return;
            if (data.updated > merged.updated) Object.assign(merged, { updated: data.updated, commit: data.commit });
            Object.entries(data.recipes).forEach(([slug, recipe]) => {
                const entry = (merged.recipes[slug] ??= { tests: [], passed: 0, failed: 0, total: 0, kinds: [] });
                entry.kinds.push(STATUS_FILES[file]);
                entry.tests.push(...recipe.tests.map((test) => ({ ...test, suite: `${STATUS_FILES[file]} · ${test.suite || 'Tests'}` })));
                entry.passed += recipe.passed;
                entry.failed += recipe.failed;
                entry.total += recipe.total;
            });
        });
        Object.values(merged.recipes).forEach((entry) => { entry.status = entry.failed ? 'failed' : 'passed'; });

        return merged;
    };
    const paintStatus = (data) => {
        document.querySelectorAll('[data-test-status]').forEach((node) => {
            const recipe = data.recipes[node.dataset.testStatus];
            if (!recipe) return;
            node.textContent = 'passed' === recipe.status ? '✅' : '❌';
            node.title = 'failed' === recipe.status ? `${recipe.failed} of ${recipe.total} tests fail` : `${recipe.total} tests pass`;
        });
        document.querySelectorAll('[data-test-details]').forEach((section) => {
            const recipe = data.recipes[section.dataset.testDetails];
            if (!recipe) return;
            section.replaceChildren(element('h2', 'mt-6 mb-3 text-xl font-semibold', 'Tests'), results(recipe, data));
            section.hidden = false;
        });
        if ('#tests' === location.hash) {
            document.querySelector('[data-test-details] details')?.setAttribute('open', '');
            document.getElementById('tests')?.scrollIntoView({ block: 'start' });
        }
    };
    if (document.querySelector('[data-test-status], [data-test-details]')) {
        Promise.all(Object.keys(STATUS_FILES).map((file) => fetch(STATUS_BASE + file, { cache: 'no-cache' }).then((response) => (response.ok ? response.json() : null)).catch(() => null)))
            .then((results) => paintStatus(merge(Object.fromEntries(Object.keys(STATUS_FILES).map((file, index) => [file, results[index]])))));
    }
})();
