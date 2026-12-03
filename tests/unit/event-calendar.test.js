import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import EventCalendar from '../../event-calendar/assets/controllers/event_calendar_controller.js';
import { start, tick } from './helpers.js';

const LABELS = { allDay: 'Journée', noEvents: 'Aucun', more: '+{count}', closed: 'Non ouvré', weekNumber: 'S', weekTitle: 'Semaine {week}', events: '{count} événements', conflict: 'Double', resources: 'Salariés', toggleGroup: 'Plier {group}' };

/** The markup of the Twig component, with the attributes the test needs. */
const markup = ({ items = '', values = {}, extra = '' } = {}) => {
    const data = { view: 'month', date: '2026-06-16', locale: 'fr', 'week-start': 1, labels: JSON.stringify(LABELS), ...values };
    const attributes = Object.entries(data)
        .map(([name, value]) => `data-event-calendar-${name}-value='${typeof value === 'string' ? value : JSON.stringify(value)}'`)
        .join(' ');

    return `<section data-controller="event-calendar" ${attributes}>
        <h2 data-event-calendar-target="title"></h2>
        <input type="search" hidden data-event-calendar-target="search" data-action="input->event-calendar#search">
        <div data-event-calendar-target="status" hidden><span data-event-calendar-target="loading" hidden></span><span data-event-calendar-target="error" hidden></span></div>
        <div hidden data-event-calendar-target="items">${items}</div>
        <div data-event-calendar-target="body"></div>${extra}
    </section>`;
};
const item = (attributes) => `<div data-event-calendar-target="item" ${Object.entries(attributes).map(([name, value]) => `data-${name}="${value}"`).join(' ')}></div>`;

let mounted;
const mount = async (options) => {
    mounted?.stop();
    mounted = await start(markup(options), 'event-calendar', EventCalendar);

    return mounted;
};
const body = () => mounted.element.querySelector('[data-event-calendar-target="body"]');
const cells = () => [...body().querySelectorAll('[role="gridcell"][data-date]')];
const firstDays = () => [...body().querySelectorAll('[role="row"]')].map((row) => row.querySelector('[data-date]')?.dataset.date).filter(Boolean);

beforeEach(() => {
    window.history.replaceState(null, '', '/');
});
afterEach(() => {
    mounted?.stop();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
});

describe('the month grid', () => {
    it('starts on Monday and shows 6 weeks for a month that needs them', async () => {
        await mount({ values: { date: '2026-08-10' } });
        expect(cells()).toHaveLength(42);
        expect(cells()[0].dataset.date).toBe('2026-07-27');
        expect(cells().at(-1).dataset.date).toBe('2026-09-06');
    });

    it('starts on Sunday when asked', async () => {
        await mount({ values: { date: '2026-08-10', 'week-start': 0 } });
        expect(cells()[0].dataset.date).toBe('2026-07-26');
        expect(cells()).toHaveLength(42);
    });

    it('shows 5 weeks for a regular month', async () => {
        await mount({ values: { date: '2026-06-16' } });
        expect(cells()).toHaveLength(35);
        expect(cells()[0].dataset.date).toBe('2026-06-01');
    });

    it('shows 4 weeks for a February that starts on the first day of the week', async () => {
        await mount({ values: { date: '2027-02-10' } });
        expect(cells()).toHaveLength(28);
        expect(cells()[0].dataset.date).toBe('2027-02-01');
        expect(cells().at(-1).dataset.date).toBe('2027-02-28');
    });

    it('does not drift across the daylight saving changes', async () => {
        await mount({ values: { date: '2026-03-15' } });
        const dates = cells().map((cell) => cell.dataset.date);
        expect(new Set(dates).size).toBe(dates.length);
        expect(dates).toContain('2026-03-29');
        expect(dates).toContain('2026-03-30');
        await mount({ values: { date: '2026-10-15' } });
        expect(cells().map((cell) => cell.dataset.date)).toContain('2026-10-25');
    });

    it('names the days and the month with the locale', async () => {
        await mount();
        expect(body().textContent).toContain('lun.');
        expect(mounted.element.querySelector('[data-event-calendar-target="title"]').textContent).toBe('juin 2026');
    });

    it('marks today and the tab stop', async () => {
        vi.useFakeTimers({ toFake: ['Date'] });
        vi.setSystemTime(new Date(2026, 5, 18, 12));
        await mount();
        vi.useRealTimers();
        expect(body().querySelector('[aria-current="date"]').dataset.date).toBe('2026-06-18');
        expect(cells().filter((cell) => cell.tabIndex === 0)).toHaveLength(1);
        expect(body().querySelector('[role="grid"]')).not.toBeNull();
    });
});

describe('day links', () => {
    it('makes the number a link with dayHref', async () => {
        await mount({ values: { 'day-href': '/jour/{date}' } });
        const link = body().querySelector('[data-date="2026-06-16"] a');
        expect(link.getAttribute('href')).toBe('/jour/2026-06-16');
    });

    it('keeps plain text without dayHref nor dayClickable', async () => {
        await mount();
        expect(body().querySelector('[data-date="2026-06-16"] a, [data-date="2026-06-16"] button')).toBeNull();
    });

    it('fires event-calendar:day and lets a listener cancel the link', async () => {
        await mount({ values: { 'day-href': '/jour/{date}' } });
        const seen = [];
        mounted.element.addEventListener('event-calendar:day', (event) => {
            seen.push(event.detail.date);
            event.preventDefault();
        });
        const click = new MouseEvent('click', { bubbles: true, cancelable: true });
        body().querySelector('[data-date="2026-06-16"] a').dispatchEvent(click);
        expect(seen).toEqual(['2026-06-16']);
        expect(click.defaultPrevented).toBe(true);
    });

    it('goes to the day view by default for a clickable number', async () => {
        await mount({ values: { 'day-clickable': true, views: ['month', 'day'] } });
        body().querySelector('[data-date="2026-06-16"] button').click();
        await tick();
        expect(mounted.controller.viewValue).toBe('day');
        expect(mounted.controller.dateValue).toBe('2026-06-16');
    });
});

describe('closed days', () => {
    it('greys closed weekdays and dates and refuses to create there', async () => {
        await mount({ values: { 'closed-weekdays': [6, 0], 'closed-dates': ['2026-06-17'], creatable: true } });
        const saturday = body().querySelector('[data-date="2026-06-20"]');
        const holiday = body().querySelector('[data-date="2026-06-17"]');
        [saturday, holiday].forEach((cell) => {
            expect(cell.hasAttribute('data-closed')).toBe(true);
            expect(cell.getAttribute('aria-disabled')).toBe('true');
            expect(cell.textContent).toContain('Non ouvré');
        });
        expect(body().querySelector('[data-date="2026-06-16"]').hasAttribute('data-closed')).toBe(false);
        const created = vi.fn();
        mounted.element.addEventListener('event-calendar:create', created);
        saturday.click();
        expect(created).not.toHaveBeenCalled();
        body().querySelector('[data-date="2026-06-16"]').click();
        expect(created).toHaveBeenCalledTimes(1);
    });

    it('applies to the week view too', async () => {
        await mount({ values: { view: 'week', 'closed-weekdays': [0] } });
        expect(body().querySelectorAll('[data-drop="column"][data-closed]')).toHaveLength(1);
    });
});

describe('week numbers', () => {
    it('shows the ISO week in a column and links it', async () => {
        await mount({ values: { 'week-numbers': true, 'week-href': '/semaine/{date}' } });
        const links = [...body().querySelectorAll('a[data-week-link]')];
        expect(links.map((link) => link.textContent)).toEqual(['23', '24', '25', '26', '27']);
        expect(links[0].getAttribute('href')).toBe('/semaine/2026-06-01');
    });

    it('computes the ISO week around new year', async () => {
        await mount({ values: { 'week-numbers': true, date: '2027-01-10' } });
        expect([...body().querySelectorAll('[role="rowheader"]')].map((cell) => cell.textContent.trim())[0]).toBe('53');
    });

    it('fires event-calendar:week with the first day', async () => {
        await mount({ values: { 'week-numbers': true, 'week-clickable': true } });
        const seen = [];
        mounted.element.addEventListener('event-calendar:week', (event) => {
            seen.push([event.detail.date, event.detail.week]);
            event.preventDefault();
        });
        body().querySelectorAll('button[data-week-link]')[1].click();
        expect(seen).toEqual([['2026-06-08', 24]]);
    });

    it('puts a badge in the title of the week view', async () => {
        await mount({ values: { view: 'week', 'week-numbers': true } });
        expect(mounted.element.querySelector('[data-event-calendar-target="title"]').textContent).toContain('Semaine 25');
        expect(mounted.element.querySelector('[data-event-calendar-target="title"]').textContent).toContain('15');
    });
});

describe('+N', () => {
    const crowded = [1, 2, 3, 4, 5].map((n) => item({ title: `E${n}`, start: '2026-06-16T0' + n + ':00', id: n })).join('');

    it('shows maxChips chips then the link', async () => {
        await mount({ items: crowded, values: { 'max-chips': 2 } });
        const cell = body().querySelector('[data-date="2026-06-16"]');
        expect(cell.querySelectorAll('[data-chip]')).toHaveLength(2);
        expect(cell.querySelector('[data-more]').textContent).toBe('+3');
    });

    it('can be cancelled; by default it opens the day', async () => {
        await mount({ items: crowded });
        const seen = [];
        mounted.element.addEventListener('event-calendar:more', (event) => {
            seen.push([event.detail.date, event.detail.count]);
            event.preventDefault();
        });
        body().querySelector('[data-more]').click();
        expect(seen).toEqual([['2026-06-16', 2]]);
        expect(mounted.controller.viewValue).toBe('month');
    });

    it('opens the day view when nobody cancels and day is a view', async () => {
        await mount({ items: crowded, values: { views: ['month', 'day'] } });
        body().querySelector('[data-more]').click();
        await tick();
        expect(mounted.controller.viewValue).toBe('day');
    });
});

describe('chips', () => {
    it('is a link when the item has a url and select works without editable', async () => {
        await mount({ items: item({ title: 'Airbus', start: '2026-06-16', url: '/jour/2026-06-16', id: 'a' }) });
        const chip = body().querySelector('[data-chip]');
        expect(chip.tagName).toBe('A');
        expect(chip.getAttribute('href')).toBe('/jour/2026-06-16');
        const selected = vi.fn();
        mounted.element.addEventListener('event-calendar:select', (event) => {
            selected(event.detail.event.id);
            event.preventDefault();
        });
        chip.click();
        expect(selected).toHaveBeenCalledWith('a');
    });

    it('escapes {key} and keeps {html:key} raw in the chip template', async () => {
        await mount({
            items: item({ title: '<b>x</b>', start: '2026-06-16', extra: '{&quot;note&quot;:&quot;<i>ok</i>&quot;}' }),
            extra: '<template data-event-calendar-target="chip"><span class="t">{title}</span><span class="n">{html:note}</span></template>',
        });
        expect(body().querySelector('.t').innerHTML).toBe('&lt;b&gt;x&lt;/b&gt;');
        expect(body().querySelector('.n i')?.textContent).toBe('ok');
    });

    it('applies custom colors as CSS variables', async () => {
        await mount({ items: item({ title: 'X', start: '2026-06-16', color: 'custom', background: '#123456' }) });
        expect(body().querySelector('[data-chip]').style.getPropertyValue('--event-calendar-chip-bg')).toBe('#123456');
    });
});

describe('loading by range', () => {
    const answer = (html) => ({ ok: true, headers: { get: () => 'text/html' }, text: async () => html });
    const stub = (html = item({ title: 'Remote', start: '2026-06-16', id: 'r1' })) => {
        const fetcher = vi.fn(async () => answer(html));
        vi.stubGlobal('fetch', fetcher);

        return fetcher;
    };

    it('asks for the displayed grid, neighbouring days included, with the params', async () => {
        const fetcher = stub();
        await mount({ values: { src: '/events', params: { responsables: [1, 2], q: 'x' } } });
        await tick(10);
        const url = new URL(String(fetcher.mock.calls[0][0]));
        expect(url.searchParams.get('from')).toBe('2026-06-01');
        expect(url.searchParams.get('to')).toBe('2026-07-05');
        expect(url.searchParams.getAll('responsables[]')).toEqual(['1', '2']);
        expect(url.searchParams.get('q')).toBe('x');
        expect(body().querySelector('[data-chip]').textContent).toBe('Remote');
    });

    it('caches the ranges already loaded and loads again after refresh', async () => {
        const fetcher = stub();
        await mount({ values: { src: '/events' } });
        await tick(10);
        mounted.controller.next();
        await tick(10);
        mounted.controller.previous();
        await tick(10);
        expect(fetcher).toHaveBeenCalledTimes(2);
        mounted.controller.refresh();
        await tick(10);
        expect(fetcher).toHaveBeenCalledTimes(3);
    });

    it('cancels the previous request when the period changes', async () => {
        const signals = [];
        vi.stubGlobal('fetch', vi.fn((url, { signal }) => {
            signals.push(signal);

            return new Promise(() => {});
        }));
        await mount({ values: { src: '/events' } });
        await tick();
        expect(mounted.element.hasAttribute('data-loading')).toBe(true);
        mounted.controller.next();
        await tick();
        expect(signals[0].aborted).toBe(true);
        expect(signals[1].aborted).toBe(false);
    });

    it('shows an error with a retry, then recovers', async () => {
        let fail = true;
        vi.stubGlobal('fetch', vi.fn(async () => (fail ? { ok: false, status: 500 } : answer(item({ title: 'Back', start: '2026-06-16', id: 'b' })))));
        await mount({ values: { src: '/events' } });
        await tick(10);
        expect(mounted.element.querySelector('[data-event-calendar-target="error"]').hidden).toBe(false);
        expect(mounted.element.hasAttribute('data-loading')).toBe(false);
        fail = false;
        mounted.controller.retry();
        await tick(10);
        expect(mounted.element.querySelector('[data-event-calendar-target="error"]').hidden).toBe(true);
        expect(body().textContent).toContain('Back');
    });

    it('reads JSON too, and keeps the items of the page', async () => {
        vi.stubGlobal('fetch', vi.fn(async () => ({ ok: true, headers: { get: () => 'application/json' }, json: async () => ({ events: [{ id: 'j', title: 'Json', start: '2026-06-17', data: { room: 'A' } }] }) })));
        await mount({ items: item({ title: 'Static', start: '2026-06-16', id: 's' }), values: { src: '/events' } });
        await tick(10);
        expect(body().textContent).toContain('Json');
        expect(body().textContent).toContain('Static');
    });

    it('reloads when the params change', async () => {
        const fetcher = stub();
        await mount({ values: { src: '/events', params: { a: 1 } } });
        await tick(10);
        mounted.controller.paramsValue = { a: 2 };
        await tick(10);
        expect(fetcher).toHaveBeenCalledTimes(2);
        expect(new URL(String(fetcher.mock.calls[1][0])).searchParams.get('a')).toBe('2');
    });
});

describe('url synchronisation', () => {
    it('replaces the path and keeps the query string and the history state', async () => {
        window.history.replaceState({ turbo: 1 }, '', '/planning?filtre=a');
        const pushed = vi.spyOn(window.history, 'pushState');
        await mount({ values: { 'url-pattern': '/planning/calendrier/{view}/{date}' } });
        expect(window.location.pathname).toBe('/planning');
        mounted.controller.next();
        expect(window.location.pathname).toBe('/planning/calendrier/month/2026-07-01');
        expect(window.location.search).toBe('?filtre=a');
        expect(window.history.state).toEqual({ turbo: 1 });
        expect(pushed).not.toHaveBeenCalled();
        mounted.controller.goTo('2026-09-03', 'week');
        expect(window.location.pathname).toBe('/planning/calendrier/week/2026-09-03');
    });
});

describe('the year view', () => {
    it('draws 12 months and at most 3 dots per day', async () => {
        const many = ['blue', 'green', 'red', 'amber'].map((color, n) => item({ title: color, start: '2026-06-16', color, id: n })).join('');
        await mount({ values: { view: 'year' }, items: many });
        expect(body().querySelectorAll('section')).toHaveLength(12);
        expect(body().querySelectorAll('[role="gridcell"][data-date]')).toHaveLength(365);
        const cell = body().querySelector('[data-date="2026-06-16"]');
        expect(cell.querySelectorAll('[aria-hidden="true"] > span')).toHaveLength(3);
        expect(cell.getAttribute('aria-label')).toContain('4 événements');
        expect(cell.dataset.tip).toBe('4 événements');
    });

    it('opens the month when its name is chosen unless cancelled', async () => {
        await mount({ values: { view: 'year', views: ['month', 'year'] } });
        body().querySelectorAll('[data-month-link]')[2].click();
        await tick();
        expect(mounted.controller.viewValue).toBe('month');
        expect(mounted.controller.dateValue).toBe('2026-03-01');
    });

    it('goes one year with the arrows', async () => {
        await mount({ values: { view: 'year' } });
        mounted.controller.next();
        expect(mounted.element.querySelector('[data-event-calendar-target="title"]').textContent).toBe('2027');
    });

    it('stays quick with a thousand events', async () => {
        const many = Array.from({ length: 1000 }, (_, n) => item({ title: `E${n}`, start: `2026-${String(1 + (n % 12)).padStart(2, '0')}-${String(1 + (n % 28)).padStart(2, '0')}`, color: ['blue', 'green'][n % 2], id: n })).join('');
        await mount({ values: { view: 'year' }, items: many });
        const before = performance.now();
        mounted.controller.cache = null;
        mounted.controller.render();
        expect(performance.now() - before).toBeLessThan(1500);
        expect(body().querySelectorAll('[role="gridcell"][data-date]')).toHaveLength(365);
    });
});

describe('keyboard on the grids', () => {
    const press = (target, key) => target.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));

    it('moves with arrows, Home, End and the page keys', async () => {
        await mount();
        const at = (iso) => body().querySelector(`[data-date="${iso}"]`);
        at('2026-06-16').focus();
        press(at('2026-06-16'), 'ArrowRight');
        expect(document.activeElement.dataset.date).toBe('2026-06-17');
        press(document.activeElement, 'ArrowDown');
        expect(document.activeElement.dataset.date).toBe('2026-06-24');
        press(document.activeElement, 'Home');
        expect(document.activeElement.dataset.date).toBe('2026-06-22');
        press(document.activeElement, 'End');
        expect(document.activeElement.dataset.date).toBe('2026-06-28');
        expect(document.activeElement.tabIndex).toBe(0);
        expect(at('2026-06-16').tabIndex).toBe(-1);
        press(document.activeElement, 'PageDown');
        await tick();
        expect(mounted.controller.dateValue).toBe('2026-07-28');
        expect(document.activeElement.dataset.date).toBe('2026-07-28');
    });

    it('opens the day with Enter', async () => {
        await mount({ values: { 'day-href': '#{date}' } });
        const seen = [];
        mounted.element.addEventListener('event-calendar:day', (event) => {
            seen.push(event.detail.date);
            event.preventDefault();
        });
        const cell = body().querySelector('[data-date="2026-06-16"]');
        cell.focus();
        press(cell, 'Enter');
        expect(seen).toEqual(['2026-06-16']);
    });
});

describe('the week view without time grid', () => {
    it('stacks cards with a title, a subtitle and a badge', async () => {
        await mount({
            values: { view: 'week', 'time-grid': false, 'closed-weekdays': [0] },
            items: item({ title: 'Airbus', start: '2026-06-16', end: '2026-06-17', subtitle: 'Toulouse', badge: '4 pers.', id: 'a' }),
        });
        expect(body().querySelectorAll('[data-drop="cell"]')).toHaveLength(7);
        expect(body().querySelectorAll('[data-chip]')).toHaveLength(2);
        expect(body().querySelector('[data-chip]').textContent).toContain('Toulouse');
        expect(body().querySelector('[data-chip]').textContent).toContain('4 pers.');
        expect(body().querySelectorAll('[data-closed]')).toHaveLength(1);
        expect(body().textContent).not.toContain('7 AM');
    });

    it('uses the card template with the keys of the data', async () => {
        await mount({
            values: { view: 'week', 'time-grid': false },
            items: item({ title: 'T', start: '2026-06-16', extra: '{&quot;site&quot;:&quot;Nord&quot;}' }),
            extra: '<template data-event-calendar-target="card"><b class="c">{title}/{site}</b></template>',
        });
        expect(body().querySelector('.c').textContent).toBe('T/Nord');
    });
});

describe('the timeline', () => {
    const resources = Array.from({ length: 500 }, (_, n) => ({ id: `e${n}`, title: `Salarié ${n}`, subtitle: `Poste ${n}`, group: n % 2 ? 'Soudeur' : 'Peintre' }));
    const base = { view: 'time', 'timeline-days': 14, date: '2026-06-16', resources };

    it('draws one column per day and starts on the first day of the week', async () => {
        await mount({ values: base });
        expect(mounted.controller.range().from.getDate()).toBe(15);
        expect(body().querySelectorAll('[data-scroller] .grid > .grid > div')).toHaveLength(14);
    });

    it('draws only the rows in the viewport', async () => {
        await mount({ values: base });
        const rows = body().querySelectorAll('[role="row"]');
        expect(rows.length).toBeGreaterThan(5);
        expect(rows.length).toBeLessThan(60);
    });

    it('spans events over columns and stacks overlaps on sub-lines, flagging the double booking', async () => {
        const items = [
            item({ title: 'A', start: '2026-06-16', end: '2026-06-18', resource: 'e0', id: 'a' }),
            item({ title: 'B', start: '2026-06-17', end: '2026-06-17', resource: 'e0', id: 'b' }),
            item({ title: 'C', start: '2026-06-22', resource: 'e0', id: 'c' }),
        ].join('');
        await mount({ values: { ...base, resources: resources.slice(0, 2) }, items });
        const bars = [...body().querySelectorAll('[data-chip]')];
        const [a, b, c] = ['A', 'B', 'C'].map((title) => bars.find((bar) => bar.textContent === title));
        expect(parseFloat(a.style.width.replace('calc(', ''))).toBeCloseTo((3 / 14) * 100, 2);
        expect(a.style.top).not.toBe(b.style.top);
        expect(c.style.top).toBe(a.style.top);
        expect(a.hasAttribute('data-conflict') && b.hasAttribute('data-conflict')).toBe(true);
        expect(c.hasAttribute('data-conflict')).toBe(false);
    });

    it('folds a group and filters by search', async () => {
        await mount({ values: { ...base, resources: resources.slice(0, 6), searchable: true } });
        const groupButtons = () => [...body().querySelectorAll('button[aria-expanded]')];
        expect(groupButtons()).toHaveLength(2);
        expect(groupButtons()[0].textContent).toContain('3');
        const before = body().querySelectorAll('[role="rowheader"]').length;
        groupButtons()[0].click();
        expect(body().querySelectorAll('[role="rowheader"]').length).toBe(before - 3);
        const search = mounted.element.querySelector('[data-event-calendar-target="search"]');
        expect(search.hidden).toBe(false);
        search.value = 'salarie 5';
        search.dispatchEvent(new Event('input', { bubbles: true }));
        expect([...body().querySelectorAll('[role="rowheader"]')].map((row) => row.textContent)).toEqual([expect.stringContaining('Salarié 5')]);
    });

    it('fires select on an empty cell with the resource and the date', async () => {
        await mount({ values: { ...base, resources: resources.slice(0, 2) } });
        const area = body().querySelector('[data-lane-area]');
        area.getBoundingClientRect = () => ({ left: 0, width: 1400, top: 0, height: 36 });
        const seen = [];
        mounted.element.addEventListener('event-calendar:select', (event) => seen.push(event.detail));
        area.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: 150 }));
        expect(seen).toEqual([{ event: null, resource: area.dataset.resource, date: '2026-06-16' }]);
    });

    it('handles 10000 events on 500 rows over 31 days quickly', async () => {
        const items = Array.from({ length: 10000 }, (_, n) => item({ title: `E${n}`, start: `2026-06-${String(1 + (n % 28)).padStart(2, '0')}`, resource: `e${n % 500}`, id: n })).join('');
        await mount({ values: { ...base, 'timeline-days': 31 }, items });
        const before = performance.now();
        mounted.controller.render();
        expect(performance.now() - before).toBeLessThan(1500);
        expect(body().querySelectorAll('[data-chip]').length).toBeLessThan(2000);
    });
});

describe('methods and events', () => {
    it('fires ready and change with the range', async () => {
        const ready = vi.fn();
        document.addEventListener('event-calendar:ready', ready, { once: true });
        await mount();
        expect(ready).toHaveBeenCalled();
        const changed = [];
        mounted.element.addEventListener('event-calendar:change', (event) => changed.push(event.detail));
        mounted.controller.goTo('2026-09-03', 'week');
        expect(changed.at(-1)).toMatchObject({ view: 'week', date: '2026-09-03', from: '2026-08-31', to: '2026-09-06' });
    });

    it('localizes the title of the week', async () => {
        await mount({ values: { view: 'week' } });
        expect(mounted.element.querySelector('[data-event-calendar-target="title"]').textContent).toMatch(/^15\s?[–-]\s?21 juin 2026$/);
    });

    it('leaves no listener on the document after disconnect', async () => {
        const spy = vi.spyOn(document, 'removeEventListener');
        await mount();
        mounted.element.remove();
        await tick();
        expect(spy.mock.calls.some(([type]) => type === 'turbo:before-cache')).toBe(true);
    });

    it('keeps no English text of its own', async () => {
        await mount({ values: { view: 'agenda', labels: {} } });
        expect(body().textContent).toBe('');
    });
});

describe('closed days stay plain', () => {
    it('never turns the number of a closed day into a link, in any view', async () => {
        for (const view of ['month', 'year', 'week', 'day']) {
            for (const timeGrid of [true, false]) {
                await mount({ values: { view, date: '2026-06-20', 'day-href': '/jour/{date}', 'closed-weekdays': [6], 'time-grid': timeGrid } });
                const saturday = [...body().querySelectorAll('[data-day-link]')].filter((node) => node.dataset.dayLink === '2026-06-20');
                expect(saturday, `${view} ${timeGrid}`).toHaveLength(0);
                expect(body().querySelectorAll('[data-day-link]').length > 0 || view === 'day').toBe(true);
            }
        }
        await mount({ values: { 'day-href': '/jour/{date}', 'closed-weekdays': [6] } });
        const number = body().querySelector('[data-date="2026-06-20"] span[aria-label]');
        expect(number.tagName).toBe('SPAN');
        expect(number.hasAttribute('href') || number.hasAttribute('tabindex')).toBe(false);
        expect(number.getAttribute('aria-label')).toContain('20');
        expect(body().querySelector('[data-date="2026-06-19"] a')).not.toBeNull();
    });

    it('ignores Enter and a direct activation on a closed day, but keeps week numbers', async () => {
        await mount({ values: { 'day-clickable': true, 'closed-weekdays': [6], 'week-numbers': true, 'week-clickable': true } });
        const seen = vi.fn();
        mounted.element.addEventListener('event-calendar:day', seen);
        const cell = body().querySelector('[data-date="2026-06-20"]');
        cell.focus();
        cell.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
        mounted.controller.activateDay('2026-06-20');
        expect(seen).not.toHaveBeenCalled();
        expect(mounted.controller.viewValue).toBe('month');
        expect(body().querySelectorAll('button[data-week-link]').length).toBeGreaterThan(0);
    });
});

describe('+N follows dayHref', () => {
    const crowded = [1, 2, 3].map((n) => item({ title: `E${n}`, start: '2026-06-16T0' + n + ':00', id: n })).join('');

    it('is a link with dayHref, fires the event first and stays cancelable', async () => {
        await mount({ items: crowded, values: { 'max-chips': 1, 'day-href': '/jour/{date}' } });
        const more = body().querySelector('[data-more]');
        expect(more.tagName).toBe('A');
        expect(more.getAttribute('href')).toBe('/jour/2026-06-16');
        const seen = vi.fn((event) => event.preventDefault());
        mounted.element.addEventListener('event-calendar:more', seen);
        const click = new MouseEvent('click', { bubbles: true, cancelable: true });
        more.dispatchEvent(click);
        expect(seen).toHaveBeenCalledTimes(1);
        expect(click.defaultPrevented).toBe(true);
        expect(mounted.controller.viewValue).toBe('month');
    });

    it('does not switch to the day view with dayHref when nobody cancels', async () => {
        await mount({ items: crowded, values: { 'max-chips': 1, 'day-href': '#x' } });
        body().querySelector('[data-more]').addEventListener('click', (event) => event.preventDefault());
        body().querySelector('[data-more]').click();
        await tick();
        expect(mounted.controller.viewValue).toBe('month');
    });

    it('fires the event but stays on the month when day is not a view', async () => {
        await mount({ items: crowded, values: { 'max-chips': 1, views: ['month'] } });
        const seen = vi.fn();
        mounted.element.addEventListener('event-calendar:more', seen);
        body().querySelector('[data-more]').click();
        await tick();
        expect(seen).toHaveBeenCalledTimes(1);
        expect(mounted.controller.viewValue).toBe('month');
    });

    it('is plain text on a closed day', async () => {
        await mount({ items: crowded, values: { 'max-chips': 1, 'closed-dates': ['2026-06-16'] } });
        const cell = body().querySelector('[data-date="2026-06-16"]');
        expect(cell.querySelector('[data-more]')).toBeNull();
        expect(cell.textContent).toContain('+2');
    });
});

describe('page items and src', () => {
    const answer = (html) => ({ ok: true, headers: { get: () => 'text/html' }, text: async () => html });

    it('does not show an event twice when src sends back an item of the page', async () => {
        const fetcher = vi.fn(async () => answer(item({ title: 'Same', start: '2026-06-16', id: 'a' }) + item({ title: 'Only remote', start: '2026-06-17', id: 'b' })));
        vi.stubGlobal('fetch', fetcher);
        await mount({ items: item({ title: 'Same', start: '2026-06-16', id: 'a' }), values: { src: '/events' } });
        await tick(10);
        expect(body().textContent.match(/Same/g)).toHaveLength(1);
        expect(body().textContent).toContain('Only remote');
        expect(body().querySelectorAll('[data-conflict]')).toHaveLength(0);
    });

    it('never merges items without an id', async () => {
        vi.stubGlobal('fetch', vi.fn(async () => answer(item({ title: 'Free', start: '2026-06-16' }))));
        await mount({ items: item({ title: 'Free', start: '2026-06-16' }), values: { src: '/events' } });
        await tick(10);
        expect(body().textContent.match(/Free/g)).toHaveLength(2);
    });

    it('does not call src for the range the page holds, and calls it for the next one only once', async () => {
        const fetcher = vi.fn(async () => answer(''));
        vi.stubGlobal('fetch', fetcher);
        await mount({ values: { src: '/events', 'loaded-from': '2026-06-01', 'loaded-to': '2026-07-05' } });
        await tick(10);
        expect(fetcher).not.toHaveBeenCalled();
        mounted.controller.next();
        await tick(10);
        expect(fetcher).toHaveBeenCalledTimes(1);
        mounted.controller.previous();
        await tick(10);
        expect(fetcher).toHaveBeenCalledTimes(1);
        mounted.controller.refresh();
        await tick(10);
        expect(fetcher).toHaveBeenCalledTimes(2);
    });

    it('warns once per answer about duplicate ids and merges them', async () => {
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
        vi.stubGlobal('fetch', vi.fn(async () => answer(item({ title: 'One', start: '2026-06-16', id: 'd' }) + item({ title: 'Two', start: '2026-06-17', id: 'd' }))));
        await mount({ values: { src: '/events' } });
        await tick(10);
        expect(warn).toHaveBeenCalledTimes(1);
        expect(body().querySelectorAll('[data-chip]')).toHaveLength(1);
    });

    it('keeps the page items as the only source without src', async () => {
        await mount({ items: item({ title: 'A', start: '2026-06-16', id: 'a' }) + item({ title: 'B', start: '2026-06-16', id: 'a' }) });
        expect(body().querySelectorAll('[data-chip]')).toHaveLength(2);
    });
});

describe('range covered by loadedFrom and loadedTo', () => {
    const answer = { ok: true, headers: { get: () => 'text/html' }, text: async () => '' };

    it('needs the whole grid of the month, neighbouring days included', async () => {
        const fetcher = vi.fn(async () => answer);
        vi.stubGlobal('fetch', fetcher);
        await mount({ values: { date: '2026-12-10', src: '/events', 'loaded-from': '2026-11-30', 'loaded-to': '2027-01-03' } });
        await tick(10);
        expect(fetcher).not.toHaveBeenCalled();
        mounted.controller.next();
        await tick(10);
        mounted.controller.previous();
        await tick(10);
        expect(fetcher).toHaveBeenCalledTimes(1);
    });

    it('still calls src when the range is the calendar month only', async () => {
        const fetcher = vi.fn(async () => answer);
        vi.stubGlobal('fetch', fetcher);
        await mount({ values: { date: '2026-12-10', src: '/events', 'loaded-from': '2026-12-01', 'loaded-to': '2026-12-31' } });
        await tick(10);
        expect(fetcher).toHaveBeenCalledTimes(1);
        const change = [];
        mounted.element.addEventListener('event-calendar:change', (event) => change.push(event.detail));
        mounted.controller.goTo('2026-12-10', 'month');
        expect(change.at(-1)).toMatchObject({ from: '2026-11-30', to: '2027-01-03' });
    });
});

describe('the timeline and closed days', () => {
    const base = { view: 'time', 'timeline-days': 14, date: '2026-06-16', 'closed-weekdays': [6, 0], editable: true, resources: [{ id: 'e1', title: 'Ada' }] };
    const drop = (area, clientX) => {
        const event = new Event('drop', { bubbles: true, cancelable: true });
        Object.assign(event, { clientX, clientY: 0 });
        area.dispatchEvent(event);

        return event;
    };
    const over = (area, clientX) => {
        const event = new Event('dragover', { bubbles: true, cancelable: true });
        Object.assign(event, { clientX, clientY: 0 });
        area.dispatchEvent(event);

        return event;
    };

    it('marks the closed headers and shades the lanes once', async () => {
        await mount({ values: base });
        expect(body().querySelectorAll('[aria-disabled="true"][data-closed]')).toHaveLength(4);
        expect(body().querySelector('[data-lane-area]').style.backgroundImage).toContain('var(--muted) 60%');
    });

    it('refuses to drop on a closed day and does not fire move', async () => {
        await mount({ values: base, items: item({ title: 'Job', start: '2026-06-16', end: '2026-06-18', resource: 'e1', id: 'j' }) });
        const area = body().querySelector('[data-lane-area]');
        area.getBoundingClientRect = () => ({ left: 0, width: 1400, top: 0, height: 36 });
        mounted.controller.drag = { item: mounted.controller.items[0], grab: 0 };
        const moved = vi.fn();
        mounted.element.addEventListener('event-calendar:move', moved);
        // Day index 5 is Saturday 20 June (the timeline starts on Monday 15), index 3 is Thursday 18.
        expect(over(area, 5.5 * 100).defaultPrevented).toBe(false);
        expect(over(area, 3.5 * 100).defaultPrevented).toBe(true);
        drop(area, 5.5 * 100);
        expect(moved).not.toHaveBeenCalled();
        drop(area, 3.5 * 100);
        expect(moved).toHaveBeenCalledTimes(1);
        expect(moved.mock.calls[0][0].detail.start).toBe('2026-06-18');
    });

    it('lets an event that spans a closed day move to open days', async () => {
        await mount({ values: base, items: item({ title: 'Long', start: '2026-06-18', end: '2026-06-22', resource: 'e1', id: 'l' }) });
        const area = body().querySelector('[data-lane-area]');
        area.getBoundingClientRect = () => ({ left: 0, width: 1400, top: 0, height: 36 });
        mounted.controller.drag = { item: mounted.controller.items[0], grab: 0 };
        const moved = vi.fn();
        mounted.element.addEventListener('event-calendar:move', moved);
        drop(area, 1.5 * 100);
        expect(moved).toHaveBeenCalledTimes(1);
    });
});

describe('the year view without the month view', () => {
    it('fires event-calendar:month but stays on the year', async () => {
        await mount({ values: { view: 'year', views: ['year'] } });
        const seen = vi.fn();
        mounted.element.addEventListener('event-calendar:month', seen);
        body().querySelectorAll('[data-month-link]')[2].click();
        await tick();
        expect(seen).toHaveBeenCalledTimes(1);
        expect(mounted.controller.viewValue).toBe('year');
    });
});
