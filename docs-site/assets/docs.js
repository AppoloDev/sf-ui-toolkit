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
        if (frame.contentWindow === event.source) {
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
    // and the page of a component show it; a component without test shows nothing.
    const STATUS_URL = 'https://raw.githubusercontent.com/AppoloDev/sf-ui-toolkit/test-status/unit.json';
    const element = (tag, className, text) => {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (undefined !== text) node.textContent = text;

        return node;
    };
    const icon = (status) => ('passed' === status ? '✅' : '❌');
    const paintStatus = (data) => {
        document.querySelectorAll('[data-test-status]').forEach((node) => {
            const recipe = data.recipes[node.dataset.testStatus];
            if (!recipe) return;
            node.textContent = icon(recipe.status);
            node.title = 'failed' === recipe.status ? `${recipe.failed} of ${recipe.total} tests fail` : `${recipe.total} tests pass`;
        });
        document.querySelectorAll('[data-test-badge]').forEach((node) => {
            const recipe = data.recipes[node.dataset.testBadge];
            if (!recipe) return;
            node.textContent = 'failed' === recipe.status ? `❌ ${recipe.failed} of ${recipe.total} tests fail` : `✅ ${recipe.total} tests pass`;
            node.className = 'rounded-full border px-2.5 py-0.5 text-sm font-medium ' + ('failed' === recipe.status ? 'border-destructive/40 text-destructive' : 'border-border text-muted-foreground');
        });
        document.querySelectorAll('[data-test-details]').forEach((section) => {
            const recipe = data.recipes[section.dataset.testDetails];
            if (!recipe) return;
            const when = data.updated ? new Date(data.updated).toLocaleString() : '';
            section.replaceChildren(
                element('h2', 'mt-12 text-xl font-semibold', 'Tests'),
                element('p', 'mt-2 text-sm text-muted-foreground', `${icon(recipe.status)} ${recipe.passed} passed, ${recipe.failed} failed. Unit tests of the controller, run by the CI${data.commit ? ` on ${data.commit}` : ''}${when ? `, ${when}` : ''}.`),
            );
            const suites = new Map();
            recipe.tests.forEach((test) => suites.set(test.suite, [...(suites.get(test.suite) ?? []), test]));
            suites.forEach((tests, suite) => {
                const failed = tests.some((test) => 'failed' === test.status);
                const group = element('details', 'mt-3 rounded-lg border border-border');
                if (failed) group.open = true;
                group.append(element('summary', 'cursor-pointer px-3 py-2 text-sm font-medium', `${failed ? '❌' : '✅'} ${suite || 'Tests'} (${tests.length})`));
                const list = element('ul', 'space-y-1.5 border-t border-border px-3 py-2 text-sm');
                tests.forEach((test) => {
                    const item = element('li', '', `${icon(test.status)} ${test.name}`);
                    if (test.error) item.append(element('pre', 'mt-1 overflow-x-auto rounded-md bg-muted p-2 text-xs text-destructive', test.error));
                    list.append(item);
                });
                group.append(list);
                section.append(group);
            });
            section.hidden = false;
        });
        // The link of the badge opens the section, and a link to /#tests lands on it once it exists.
        if ('#tests' === location.hash) document.getElementById('tests')?.scrollIntoView({ block: 'start' });
    };
    if (document.querySelector('[data-test-status], [data-test-badge], [data-test-details]')) {
        fetch(STATUS_URL, { cache: 'no-cache' }).then((response) => (response.ok ? response.json() : null)).then((data) => data && paintStatus(data)).catch(() => {});
    }
})();
