import { Controller } from '@hotwired/stimulus';

const COLORS = {
    blue: 'border-blue-300 bg-blue-100 text-blue-900 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-100',
    green: 'border-green-300 bg-green-100 text-green-900 dark:border-green-800 dark:bg-green-950 dark:text-green-100',
    red: 'border-red-300 bg-red-100 text-red-900 dark:border-red-800 dark:bg-red-950 dark:text-red-100',
    amber: 'border-amber-300 bg-amber-100 text-amber-900 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-100',
    violet: 'border-violet-300 bg-violet-100 text-violet-900 dark:border-violet-800 dark:bg-violet-950 dark:text-violet-100',
    slate: 'border-border bg-muted text-foreground',
    custom: 'border-[var(--event-calendar-chip-border,var(--border))] bg-[var(--event-calendar-chip-bg,var(--muted))] text-[var(--event-calendar-chip-text,var(--foreground))]',
};
const DOTS = {
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    red: 'bg-red-500',
    amber: 'bg-amber-500',
    violet: 'bg-violet-500',
    slate: 'bg-muted-foreground',
    custom: 'bg-[var(--event-calendar-chip-bg,var(--muted-foreground))]',
};
const CHIP_BASE = 'block w-full truncate rounded border px-1.5 py-0.5 text-left text-xs leading-tight outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 data-[conflict]:ring-2 data-[conflict]:ring-destructive';
const CARD_BASE = 'grid w-full gap-0.5 rounded-md border px-2 py-1.5 text-left text-xs leading-snug outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 data-[conflict]:ring-2 data-[conflict]:ring-destructive';
const LABEL_WIDTH = '11rem';
const GROUP_HEIGHT = 32;
const LANE_PADDING = 4;
const OVERSCAN = 240;
const MAX_SPAN = 3660;

const escapeHtml = (text) => String(text).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const pad = (number) => String(number).padStart(2, '0');
const isoDate = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
const isoDateTime = (date) => `${isoDate(date)}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
const startOfDay = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());
const addDays = (date, count) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + count, date.getHours(), date.getMinutes());
const addMinutes = (date, count) => new Date(date.getTime() + count * 60000);
/** The number of the day since 1970, immune to daylight saving time. */
const dayNumber = (date) => Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
const parse = (text) => {
    const [day, time] = String(text).split('T');
    const [year, month, date] = day.split('-').map(Number);
    const [hours, minutes] = time ? time.split(':').map(Number) : [0, 0];
    return new Date(year, month - 1, date, hours, minutes);
};
/** The ISO 8601 week of a date. */
const isoWeek = (date) => {
    const target = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    target.setUTCDate(target.getUTCDate() + 4 - (target.getUTCDay() || 7));
    const first = new Date(Date.UTC(target.getUTCFullYear(), 0, 1));

    return Math.ceil(((target - first) / 86400000 + 1) / 7);
};
const normalize = (text) => String(text ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const make = (tag, className = '', attributes = {}) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    Object.entries(attributes).forEach(([name, value]) => node.setAttribute(name, value));

    return node;
};

/**
 * A calendar of events with month, week, day, agenda, year and timeline views.
 *
 * Events are `EventCalendar:Item` elements (hidden, inside the `items` target) and/or records loaded from `src`:
 * `id`, `title`, `start`, `end`, `color`, `resource`, `subtitle`, `badge`, `url`, `background`, `border`, `text` and
 * `data` (extra keys), with dates as `YYYY-MM-DDTHH:mm` (or `YYYY-MM-DD` for events of whole days, `end` inclusive).
 * Add, change or remove an item and the calendar redraws.
 *
 * @target title        The title of the period shown.
 * @target viewButton   A button of the view switcher.
 * @target body         Where the view is drawn.
 * @target items        The hidden container of the items.
 * @target item         One event.
 * @target chip         Optional template of a chip: {title}, {time}, {color}, {resource}, {subtitle}, {badge}, {url}, the keys of the event, {html:key} for trusted HTML.
 * @target card         Optional template of a card (week view without time grid), same placeholders.
 * @target search       The search field of the timeline.
 * @target status       The live region of the loading and error state.
 * @target loading      The loading text. @target error  The error text with the retry button.
 * @value  view, views, date, weekStart, locale, resources, editable, creatable, startHour, endHour, slotMinutes, hourHeight, timeGrid,
 *         closedWeekdays, closedDates, dayHref, dayClickable, weekNumbers, weekHref, weekClickable, maxChips, src, params,
 *         urlPattern, timelineDays, searchable, laneHeight, timelineHeight, labels
 * @event  event-calendar:ready    The first view is drawn.
 * @event  event-calendar:select   An event, or an empty cell of the timeline, was chosen: `detail.event` (null for a cell), `detail.resource`, `detail.date`. Cancelable for an item with a `url`.
 * @event  event-calendar:move     An event was dropped elsewhere (cancelable): `detail.event`, `detail.start`, `detail.end`, `detail.resource`.
 * @event  event-calendar:create   A free slot was chosen (creatable): `detail.start`, `detail.end`, `detail.allDay`, `detail.resource`.
 * @event  event-calendar:change   The period or the view changed: `detail.view`, `detail.date`, `detail.from`, `detail.to`.
 * @event  event-calendar:day      A day was chosen (cancelable): `detail.date`.
 * @event  event-calendar:week     A week number was chosen (cancelable): `detail.date` (first day), `detail.week`.
 * @event  event-calendar:month    A month name of the year view was chosen (cancelable): `detail.date`.
 * @event  event-calendar:more     "+N" was chosen (cancelable): `detail.date`, `detail.count`.
 * @event  event-calendar:loaded   `src` answered: `detail.from`, `detail.to`, `detail.count`.
 * @event  event-calendar:error    `src` failed: `detail.message`.
 */
export default class extends Controller {
    static targets = ['title', 'viewButton', 'body', 'chip', 'card', 'items', 'item', 'search', 'status', 'loading', 'error'];
    static values = {
        view: { type: String, default: 'month' },
        views: Array,
        date: String,
        weekStart: { type: Number, default: 1 },
        locale: { type: String, default: 'en' },
        resources: Array,
        editable: Boolean,
        creatable: Boolean,
        startHour: { type: Number, default: 7 },
        endHour: { type: Number, default: 20 },
        slotMinutes: { type: Number, default: 30 },
        hourHeight: { type: Number, default: 48 },
        timeGrid: { type: Boolean, default: true },
        closedWeekdays: Array,
        closedDates: Array,
        dayHref: String,
        dayClickable: Boolean,
        weekNumbers: Boolean,
        weekHref: String,
        weekClickable: Boolean,
        maxChips: { type: Number, default: 3 },
        src: String,
        loadedFrom: String,
        loadedTo: String,
        params: Object,
        urlPattern: String,
        timelineDays: { type: Number, default: 14 },
        searchable: Boolean,
        laneHeight: { type: Number, default: 28 },
        timelineHeight: { type: Number, default: 480 },
        labels: Object,
    };

    // ---- Lifecycle ----

    connect() {
        this.cursor = startOfDay(this.hasDateValue && this.dateValue ? parse(this.dateValue) : new Date());
        this.appliedView = this.viewValue;
        this.drag = null;
        this.pending = false;
        this.remote = new Map();
        this.ranges = [];
        this.collapsed = new Set();
        this.query = '';
        this.focusIso = null;
        this.cache = null;
        this.cleanups = [];
        this.uid = Math.random().toString(36).slice(2, 8);
        this.element.removeAttribute('data-loading');
        if (this.loadedFromValue && this.loadedToValue) this.ranges.push([this.loadedFromValue, this.loadedToValue]);
        this.observer = new MutationObserver(() => this.schedule());
        if (this.hasItemsTarget) {
            this.observer.observe(this.itemsTarget, { childList: true, subtree: true, attributes: true });
        }
        const listen = (target, type, handler) => {
            target.addEventListener(type, handler);
            this.cleanups.push(() => target.removeEventListener(type, handler));
        };
        if (this.hasBodyTarget) {
            const body = this.bodyTarget;
            listen(body, 'click', (event) => this.onClick(event));
            listen(body, 'keydown', (event) => this.onKeydown(event));
            listen(body, 'focusin', (event) => this.onFocusIn(event));
            listen(body, 'dragover', (event) => this.onDragOver(event));
            listen(body, 'dragleave', (event) => event.target.closest?.('[data-drop]')?.removeAttribute('data-over'));
            listen(body, 'drop', (event) => this.onDrop(event));
            listen(body, 'mouseover', (event) => this.onTipOver(event));
            listen(body, 'mouseout', () => this.hideTip());
            listen(body, 'focusout', () => this.hideTip());
        }
        listen(document, 'turbo:before-cache', () => this.beforeCache());
        this.render();
        this.load();
        this.dispatch('ready', { detail: { view: this.viewValue, date: isoDate(this.cursor) } });
    }

    disconnect() {
        this.observer?.disconnect();
        this.abort?.abort();
        this.abort = null;
        this.cleanups.forEach((cleanup) => cleanup());
        this.cleanups = [];
        this.tip?.remove();
        this.tip = null;
        if (this.frame) cancelAnimationFrame(this.frame);
        this.frame = null;
    }

    /** Leaves a clean page in the Turbo cache: no request, no loading state, no floating tooltip. */
    beforeCache() {
        this.abort?.abort();
        this.abort = null;
        this.element.removeAttribute('data-loading');
        this.element.removeAttribute('aria-busy');
        this.hideTip();
    }

    schedule() {
        if (this.pending) return;
        this.pending = true;
        queueMicrotask(() => {
            this.pending = false;
            this.cache = null;
            if (this.element.isConnected) this.render();
        });
    }

    resourcesValueChanged() {
        if (this.cursor) this.render();
    }

    viewValueChanged(value) {
        if (this.cursor && value !== this.appliedView) this.commit();
    }

    dateValueChanged(value) {
        if (this.cursor && value && value !== isoDate(this.cursor)) {
            this.cursor = startOfDay(parse(value));
            this.commit();
        }
    }

    paramsValueChanged(value, previous) {
        if (this.cursor && JSON.stringify(value) !== JSON.stringify(previous)) {
            this.refresh();
        }
    }

    // ---- Navigation ----

    previous() {
        this.shift(-1);
    }

    next() {
        this.shift(1);
    }

    shift(direction) {
        const cursor = this.cursor;
        const view = this.viewValue;
        if (view === 'week') this.cursor = addDays(cursor, 7 * direction);
        else if (view === 'day') this.cursor = addDays(cursor, direction);
        else if (view === 'year') this.cursor = new Date(cursor.getFullYear() + direction, cursor.getMonth(), 1);
        else if (view === 'time') {
            const { days } = this.timelineRange();
            this.cursor = days >= 28 && days <= 31 ? new Date(cursor.getFullYear(), cursor.getMonth() + direction, 1) : addDays(this.timelineRange().from, days * direction);
        } else this.cursor = new Date(cursor.getFullYear(), cursor.getMonth() + direction, 1);
        this.commit();
    }

    today() {
        this.cursor = startOfDay(new Date());
        this.commit();
    }

    setView(event) {
        this.go(this.cursor, event.params.view);
    }

    /** Shows a date, and optionally another view. Also an action: `data-event-calendar-date-param`, `-view-param`. */
    goTo(date, view) {
        if (date && date.params) {
            this.go(date.params.date ?? this.cursor, date.params.view);
        } else {
            this.go(date ?? this.cursor, view);
        }
    }

    go(date, view) {
        this.cursor = startOfDay(typeof date === 'string' ? parse(date) : date);
        if (view) this.viewValue = view;
        this.commit(view);
    }

    /** Draws the new period, loads its events, keeps the address bar and tells the page. */
    commit(view) {
        this.appliedView = view ?? this.viewValue;
        if (this.viewValue !== this.appliedView) this.viewValue = this.appliedView;
        this.dateValue = isoDate(this.cursor);
        this.render();
        this.load();
        this.syncUrl();
        const { from, to } = this.range();
        this.dispatch('change', { detail: { view: this.viewValue, date: isoDate(this.cursor), from: isoDate(from), to: isoDate(to) } });
    }

    syncUrl() {
        if (!this.hasUrlPatternValue || !this.urlPatternValue) return;
        const path = this.urlPatternValue.replace('{view}', this.viewValue).replace('{date}', isoDate(this.cursor));
        const target = `${path}${window.location.search}${window.location.hash}`;
        if (target !== `${window.location.pathname}${window.location.search}${window.location.hash}`) {
            window.history.replaceState(window.history.state, '', target);
        }
    }

    // ---- Data ----

    label(name) {
        return this.labelsValue?.[name] ?? '';
    }

    /** Reads the attributes of an item element into a plain record. */
    readElement(element, index) {
        let extra = {};
        try {
            extra = JSON.parse(element.dataset.extra || '{}');
        } catch (error) {
            extra = {};
        }
        const { id, title, start, end, color, resource, subtitle, badge, url, background, border, text } = element.dataset;
        const raw = { ...extra, id: id ?? (index === null ? undefined : `item-${index}`), title: title ?? '', start, end: end || undefined, color, resource, subtitle, badge, url, background, border, text };
        Object.keys(raw).forEach((key) => raw[key] === undefined && delete raw[key]);

        return raw;
    }

    normalize(raw, element = null) {
        const allDay = !String(raw.start).includes('T');
        const start = parse(raw.start);
        let end = raw.end ? parse(raw.end) : allDay ? start : addMinutes(start, 60);
        if (allDay) end = addDays(startOfDay(end), 1);
        else if (end <= start) end = addMinutes(start, 60);
        const firstDay = dayNumber(start);
        const lastDay = Math.max(firstDay, dayNumber(new Date(end.getTime() - 1)));
        const colorKey = COLORS[raw.color] ? raw.color : 'slate';

        return {
            raw, element, allDay, start, end, firstDay, lastDay, colorKey,
            id: String(raw.id), title: raw.title ?? '', subtitle: raw.subtitle ?? '', badge: raw.badge ?? '', url: raw.url ?? '',
            resource: raw.resource || null, conflict: false,
            style: { bg: raw.background, border: raw.border, text: raw.text },
        };
    }

    /** Every event: the items of the page and the records loaded from `src`. Computed once per change. */
    get items() {
        if (!this.cache) {
            const items = this.itemTargets.map((element, index) => this.normalize(this.readElement(element, index), element));
            // An item written in the page wins over a record of the same `id` that `src` sends back.
            const known = new Set(this.itemTargets.filter((element) => element.dataset.id !== undefined).map((element) => element.dataset.id));
            this.remote.forEach((raw) => {
                if (raw.id === undefined || !known.has(String(raw.id))) items.push(this.normalize(raw));
            });
            this.cache = { items, byDay: null, byResource: null };
            this.markConflicts(items);
        }

        return this.cache.items;
    }

    /** Events by day number, for the grids that draw a lot of days. */
    get byDay() {
        const cache = (this.items, this.cache);
        if (!cache.byDay) {
            cache.byDay = new Map();
            cache.items.forEach((item) => {
                const last = Math.min(item.lastDay, item.firstDay + MAX_SPAN);
                for (let day = item.firstDay; day <= last; day++) {
                    if (!cache.byDay.has(day)) cache.byDay.set(day, []);
                    cache.byDay.get(day).push(item);
                }
            });
            cache.byDay.forEach((list) => list.sort((a, b) => a.start - b.start || b.end - a.end));
        }

        return cache.byDay;
    }

    get byResource() {
        const cache = (this.items, this.cache);
        if (!cache.byResource) {
            cache.byResource = new Map();
            cache.items.forEach((item) => {
                if (item.resource === null) return;
                if (!cache.byResource.has(item.resource)) cache.byResource.set(item.resource, []);
                cache.byResource.get(item.resource).push(item);
            });
            cache.byResource.forEach((list) => list.sort((a, b) => a.start - b.start || b.end - a.end));
        }

        return cache.byResource;
    }

    /** Flags the events of a resource that overlap another one of the same resource (`data-conflict`). */
    markConflicts(items) {
        const groups = new Map();
        items.forEach((item) => {
            if (item.resource === null) return;
            if (!groups.has(item.resource)) groups.set(item.resource, []);
            groups.get(item.resource).push(item);
        });
        groups.forEach((list) => {
            list.sort((a, b) => a.start - b.start || b.end - a.end);
            let top = null;
            list.forEach((item) => {
                if (top && item.start < top.end) {
                    item.conflict = true;
                    top.conflict = true;
                }
                if (!top || item.end > top.end) top = item;
            });
        });
    }

    on(item, from, to) {
        return item.start < to && item.end > from;
    }

    formatter(options) {
        return new Intl.DateTimeFormat(this.localeValue, options);
    }

    time(item) {
        return item.allDay ? '' : this.formatter({ hour: 'numeric', minute: '2-digit' }).format(item.start);
    }

    weekStartOf(date) {
        const offset = (date.getDay() - this.weekStartValue + 7) % 7;
        return addDays(startOfDay(date), -offset);
    }

    /** The ISO week number of the week that starts at `first`: the one that holds its Thursday. */
    weekNumberOf(first) {
        return isoWeek(addDays(first, (4 - this.weekStartValue + 7) % 7));
    }

    isClosed(date) {
        if (!this.closed) {
            this.closed = { weekdays: new Set(this.closedWeekdaysValue.map(Number)), dates: new Set(this.closedDatesValue) };
        }

        return this.closed.weekdays.has(date.getDay()) || this.closed.dates.has(isoDate(date));
    }

    closedWeekdaysValueChanged() {
        this.closed = null;
        if (this.cursor) this.render();
    }

    closedDatesValueChanged() {
        this.closed = null;
        if (this.cursor) this.render();
    }

    monthGrid() {
        const cursor = this.cursor;
        const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
        const days = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0).getDate();
        const weeks = Math.ceil((((first.getDay() - this.weekStartValue + 7) % 7) + days) / 7);

        return { first, gridStart: this.weekStartOf(first), weeks, days };
    }

    /** The first day of the timeline and its length. 28 to 31 days is the whole month; a multiple of 7 starts on the first day of the week. */
    timelineRange() {
        const length = Math.max(1, this.timelineDaysValue);
        if (length >= 28 && length <= 31) {
            const first = new Date(this.cursor.getFullYear(), this.cursor.getMonth(), 1);

            return { from: first, days: new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate() };
        }

        return { from: length % 7 === 0 ? this.weekStartOf(this.cursor) : this.cursor, days: length };
    }

    /** The first and the last day actually shown by the current view, for example the neighbouring days of a month grid. */
    range() {
        const cursor = this.cursor;
        const view = this.viewValue;
        if (view === 'week') {
            const from = this.weekStartOf(cursor);

            return { from, to: addDays(from, 6) };
        }
        if (view === 'day') return { from: cursor, to: cursor };
        if (view === 'year') return { from: new Date(cursor.getFullYear(), 0, 1), to: new Date(cursor.getFullYear(), 11, 31) };
        if (view === 'time') {
            const { from, days } = this.timelineRange();

            return { from, to: addDays(from, days - 1) };
        }
        if (view === 'agenda') return { from: new Date(cursor.getFullYear(), cursor.getMonth(), 1), to: new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0) };
        const { gridStart, weeks } = this.monthGrid();

        return { from: gridStart, to: addDays(gridStart, weeks * 7 - 1) };
    }

    // ---- Loading from the server ----

    covered(from, to) {
        return this.ranges.some(([start, end]) => start <= from && end >= to);
    }

    /** Forgets what was loaded and asks the server again. */
    refresh() {
        this.remote.clear();
        this.ranges = [];
        this.cache = null;
        this.load(true);
    }

    retry() {
        this.load(true);
    }

    async load(force = false) {
        if (!this.hasSrcValue || !this.srcValue) return;
        const { from, to } = this.range();
        const start = isoDate(from);
        const end = isoDate(to);
        if (!force && this.covered(start, end)) return;
        this.abort?.abort();
        const controller = new AbortController();
        this.abort = controller;
        this.setStatus('loading');
        try {
            const url = new URL(this.srcValue, window.location.href);
            url.searchParams.set('from', start);
            url.searchParams.set('to', end);
            Object.entries(this.paramsValue ?? {}).forEach(([key, value]) => {
                if (value === null || value === undefined) return;
                if (Array.isArray(value)) value.forEach((entry) => url.searchParams.append(`${key}[]`, String(entry)));
                else url.searchParams.set(key, String(value));
            });
            const response = await fetch(url, { signal: controller.signal, headers: { Accept: 'text/html, application/json' }, credentials: 'same-origin' });
            if (!response.ok) throw new Error(`${response.status}`);
            const records = await this.records(response);
            if (this.abort !== controller) return;
            const ids = records.map((raw) => raw.id).filter((id) => id !== undefined && id !== null).map(String);
            if (new Set(ids).size !== ids.length) {
                console.warn('EventCalendar: the answer of `src` holds several events with the same `id`; they are merged into one.');
            }
            records.forEach((raw, index) => this.remote.set(String(raw.id ?? `${raw.start}|${raw.title}|${index}`), { ...raw, id: raw.id ?? `${raw.start}|${raw.title}|${index}` }));
            this.ranges.push([start, end]);
            this.cache = null;
            this.setStatus('idle');
            this.render({ keepScroll: true });
            this.dispatch('loaded', { detail: { from: start, to: end, count: records.length } });
        } catch (error) {
            if (error?.name === 'AbortError') return;
            if (this.abort === controller) {
                this.setStatus('error');
                this.dispatch('error', { detail: { message: String(error?.message ?? error) } });
            }
        } finally {
            if (this.abort === controller) {
                this.abort = null;
            }
        }
    }

    /** Reads an answer made of `EventCalendar:Item` markup, or JSON. */
    async records(response) {
        const type = response.headers.get('Content-Type') ?? '';
        if (type.includes('json')) {
            const json = await response.json();

            return (Array.isArray(json) ? json : (json.events ?? [])).map(({ data, ...rest }) => ({ ...(data ?? {}), ...rest }));
        }
        const template = document.createElement('template');
        template.innerHTML = await response.text();

        return [...template.content.querySelectorAll('[data-event-calendar-target="item"]')].map((element, index) => this.readElement(element, null));
    }

    setStatus(state) {
        const busy = state === 'loading';
        if (busy) {
            this.element.setAttribute('data-loading', '');
            this.element.setAttribute('aria-busy', 'true');
        } else {
            this.element.removeAttribute('data-loading');
            this.element.removeAttribute('aria-busy');
        }
        if (this.hasStatusTarget) {
            this.statusTarget.hidden = state === 'idle';
            if (this.hasLoadingTarget) this.loadingTarget.hidden = !busy;
            if (this.hasErrorTarget) this.errorTarget.hidden = state !== 'error';
        }
    }

    // ---- Rendering ----

    render({ keepScroll = false } = {}) {
        if (!this.hasBodyTarget) return;
        // Read the templates once: a Stimulus target lookup scans the whole scope, which holds every item.
        this.templates = { chip: this.hasChipTarget ? this.chipTarget.innerHTML : null, card: this.hasCardTarget ? this.cardTarget.innerHTML : null };
        const scroll = keepScroll ? this.bodyTarget.querySelector('[data-scroller]')?.scrollTop : null;
        this.viewButtonTargets.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.eventCalendarViewParam === this.viewValue)));
        if (this.hasSearchTarget) this.searchTarget.hidden = !(this.viewValue === 'time' && this.searchableValue);
        const view = this.viewValue;
        this.hideTip();
        this.activeCell = null;
        this.bodyTarget.replaceChildren();
        this.bodyTarget.removeAttribute('role');
        if (view === 'week' || view === 'day') {
            if (this.timeGridValue) this.renderGrid(view === 'day');
            else this.renderCards(view === 'day');
        } else if (view === 'agenda') this.renderAgenda();
        else if (view === 'year') this.renderYear();
        else if (view === 'time') this.renderTimeline();
        else this.renderMonth();
        if (this.hasTitleTarget) this.renderTitle();
        if (scroll) {
            const scroller = this.bodyTarget.querySelector('[data-scroller]');
            if (scroller) scroller.scrollTop = scroll;
        }
        if (this.focusIso) {
            this.focusCell(this.focusIso);
            this.focusIso = null;
        }
    }

    formatRange(first, last) {
        const format = this.formatter({ day: 'numeric', month: 'long', year: 'numeric' });

        return typeof format.formatRange === 'function' ? format.formatRange(first, last) : `${format.format(first)} – ${format.format(last)}`;
    }

    titleText() {
        const cursor = this.cursor;
        const view = this.viewValue;
        if (view === 'day') return this.formatter({ dateStyle: 'full' }).format(cursor);
        if (view === 'week') {
            const first = this.weekStartOf(cursor);

            return this.formatRange(first, addDays(first, 6));
        }
        if (view === 'year') return this.formatter({ year: 'numeric' }).format(cursor);
        if (view === 'time') {
            const { from, days } = this.timelineRange();

            return days >= 28 && days <= 31 ? this.formatter({ month: 'long', year: 'numeric' }).format(from) : this.formatRange(from, addDays(from, days - 1));
        }

        return this.formatter({ month: 'long', year: 'numeric' }).format(cursor);
    }

    renderTitle() {
        const target = this.titleTarget;
        target.textContent = this.titleText();
        if (this.weekNumbersValue && this.viewValue === 'week') {
            const badge = make('span', 'ml-2 rounded-full border bg-muted px-2 py-0.5 align-middle text-[11px] font-medium text-muted-foreground');
            badge.textContent = this.label('weekTitle').replace('{week}', String(this.weekNumberOf(this.weekStartOf(this.cursor))));
            target.append(badge);
        }
    }

    /** A day number: a link with `dayHref`, a button with `dayClickable`, plain text otherwise. */
    dayNode(day, className) {
        const iso = isoDate(day);
        let node;
        if (this.isClosed(day)) {
            node = make('span', className);
        } else if (this.hasDayHrefValue && this.dayHrefValue) {
            node = make('a', className, { href: this.dayHrefValue.replace('{date}', iso) });
        } else if (this.dayClickableValue) {
            node = make('button', className, { type: 'button' });
        } else {
            node = make('span', className);
        }
        node.textContent = String(day.getDate());
        if (node.tagName !== 'SPAN') {
            node.dataset.dayLink = iso;
            node.classList.add('outline-none', 'hover:underline', 'focus-visible:ring-[3px]', 'focus-visible:ring-ring/50');
        }
        node.setAttribute('aria-label', this.formatter({ dateStyle: 'full' }).format(day));

        return node;
    }

    weekNode(first, className) {
        const week = this.weekNumberOf(first);
        const iso = isoDate(first);
        let node;
        if (this.hasWeekHrefValue && this.weekHrefValue) {
            node = make('a', className, { href: this.weekHrefValue.replace('{date}', iso) });
        } else if (this.weekClickableValue) {
            node = make('button', className, { type: 'button' });
        } else {
            node = make('span', className);
        }
        node.textContent = String(week);
        node.setAttribute('aria-label', `${this.label('weekNumber')} ${week}`);
        if (node.tagName !== 'SPAN') {
            node.dataset.weekLink = iso;
            node.dataset.week = String(week);
            node.classList.add('outline-none', 'hover:underline', 'focus-visible:ring-[3px]', 'focus-visible:ring-ring/50');
        }

        return node;
    }

    closedMark(cell, day) {
        cell.dataset.closed = '';
        cell.setAttribute('aria-disabled', 'true');
        const text = this.label('closed');
        if (text) {
            const mark = make('span', 'block truncate text-[10px] uppercase tracking-wide text-muted-foreground');
            mark.textContent = text;
            cell.append(mark);
        }

        return day;
    }

    /** The content, the link and the colors of an event. Shared by chips and cards. */
    decorate(node, item) {
        node.dataset.id = item.id;
        node.dataset.chip = '';
        if (item.conflict) {
            node.dataset.conflict = '';
        }
        if (item.colorKey === 'custom') {
            if (item.style.bg) node.style.setProperty('--event-calendar-chip-bg', item.style.bg);
            if (item.style.border) node.style.setProperty('--event-calendar-chip-border', item.style.border);
            if (item.style.text) node.style.setProperty('--event-calendar-chip-text', item.style.text);
        }
        const time = this.time(item);
        node.setAttribute('aria-label', `${item.title}${time ? `, ${time}` : ''}${item.conflict && this.label('conflict') ? `, ${this.label('conflict')}` : ''}`);
        node.addEventListener('click', (event) => {
            event.stopPropagation();
            const accepted = this.dispatch('select', { detail: { event: item.raw, resource: item.resource, date: isoDate(item.start) }, cancelable: Boolean(item.url) });
            if (accepted.defaultPrevented) event.preventDefault();
        });
        if (this.editableValue) {
            node.draggable = true;
            node.addEventListener('dragstart', (event) => {
                const rect = node.getBoundingClientRect();
                this.drag = { item, grab: event.clientY - rect.top };
                event.dataTransfer.effectAllowed = 'move';
                event.dataTransfer.setData('text/plain', item.id);
            });
            node.addEventListener('dragend', () => {
                this.drag = null;
                this.element.querySelectorAll('[data-over]').forEach((target) => target.removeAttribute('data-over'));
            });
        }

        return time;
    }

    /** Fills a template: {key} is escaped, {html:key} is not (use it for trusted HTML only). */
    fill(template, item, time) {
        const values = { ...item.raw, title: item.title, time, color: item.colorKey, resource: item.resource ?? '', subtitle: item.subtitle, badge: item.badge, url: item.url };

        return template.replace(/\{(html:)?(\w+)\}/g, (match, html, name) => (name in values ? (html ? String(values[name]) : escapeHtml(values[name])) : match));
    }

    chip(item, extra = '') {
        const node = item.url ? make('a', '', { href: item.url }) : make('button', '', { type: 'button' });
        node.className = `${CHIP_BASE} ${COLORS[item.colorKey]} ${this.editableValue ? 'cursor-grab active:cursor-grabbing' : ''} ${extra}`;
        const time = this.decorate(node, item);
        if (this.templates.chip !== null) {
            node.innerHTML = this.fill(this.templates.chip, item, time);
        } else {
            node.innerHTML = `${time ? `<span class="font-medium tabular-nums">${escapeHtml(time)}</span> ` : ''}${escapeHtml(item.title)}`;
        }

        return node;
    }

    card(item) {
        const node = item.url ? make('a', '', { href: item.url }) : make('button', '', { type: 'button' });
        node.className = `${CARD_BASE} ${COLORS[item.colorKey]} ${this.editableValue ? 'cursor-grab active:cursor-grabbing' : ''}`;
        const time = this.decorate(node, item);
        if (this.templates.card !== null) {
            node.innerHTML = this.fill(this.templates.card, item, time);
        } else {
            node.innerHTML = `<span class="flex items-start justify-between gap-2"><span class="font-medium">${escapeHtml(item.title)}</span>${item.badge ? `<span class="shrink-0 rounded-full bg-background/70 px-1.5 py-0.5 text-[10px] font-medium">${escapeHtml(item.badge)}</span>` : ''}</span>${item.subtitle ? `<span class="opacity-80">${escapeHtml(item.subtitle)}</span>` : ''}${time ? `<span class="tabular-nums opacity-70">${escapeHtml(time)}</span>` : ''}`;
        }

        return node;
    }

    // ---- Month ----

    renderMonth() {
        const cursor = this.cursor;
        const { gridStart, weeks } = this.monthGrid();
        const numbers = this.weekNumbersValue;
        const template = numbers ? '2.25rem repeat(7, minmax(0, 1fr))' : 'repeat(7, minmax(0, 1fr))';
        const byDay = this.byDay;
        const max = Math.max(0, this.maxChipsValue);
        const today = isoDate(new Date());
        const wrapper = make('div', '', { role: 'grid', 'aria-label': this.titleText() });
        this.bodyTarget.append(wrapper);
        const heading = make('div', 'grid border-b bg-muted/40 text-xs font-medium text-muted-foreground', { role: 'row' });
        heading.style.gridTemplateColumns = template;
        if (numbers) {
            const corner = make('div', 'px-1 py-1.5 text-center', { role: 'columnheader' });
            corner.textContent = this.label('weekNumber');
            heading.append(corner);
        }
        const weekday = this.formatter({ weekday: 'short' });
        for (let index = 0; index < 7; index++) {
            const cell = make('div', 'px-2 py-1.5', { role: 'columnheader' });
            cell.textContent = weekday.format(addDays(gridStart, index));
            heading.append(cell);
        }
        wrapper.append(heading);
        const initial = this.focusIso ?? this.initialFocus(gridStart, weeks * 7, today);
        for (let row = 0; row < weeks; row++) {
            const first = addDays(gridStart, row * 7);
            const line = make('div', 'grid', { role: 'row' });
            line.style.gridTemplateColumns = template;
            if (numbers) {
                const head = make('div', 'border-b border-r bg-muted/30 p-1 pt-2 text-center text-xs text-muted-foreground', { role: 'rowheader' });
                head.append(this.weekNode(first, 'inline-block rounded px-1 tabular-nums'));
                line.append(head);
            }
            for (let column = 0; column < 7; column++) {
                const day = addDays(first, column);
                const iso = isoDate(day);
                const closed = this.isClosed(day);
                const inMonth = day.getMonth() === cursor.getMonth();
                const cell = make('div', `group/cell relative min-h-24 border-b border-r p-1 data-[over]:bg-accent data-[closed]:bg-muted/60 ${inMonth ? '' : 'bg-muted/30 text-muted-foreground'} ${this.creatableValue && !closed ? 'cursor-pointer hover:bg-accent/40' : ''}`, { role: 'gridcell', tabindex: iso === initial ? '0' : '-1', 'aria-label': this.formatter({ dateStyle: 'full' }).format(day) });
                cell.dataset.date = iso;
                cell.dataset.drop = 'cell';
                if (iso === initial) this.activeCell = cell;
                if (iso === today) cell.setAttribute('aria-current', 'date');
                cell.append(this.dayNode(day, `mb-1 inline-grid size-6 place-items-center rounded-full text-xs ${iso === today ? 'bg-primary font-semibold text-primary-foreground' : ''}`));
                if (closed) this.closedMark(cell, day);
                const list = byDay.get(dayNumber(day)) ?? [];
                const box = make('div', 'grid gap-0.5');
                list.slice(0, max).forEach((item) => box.append(this.chip(item)));
                if (list.length > max) {
                    const classes = 'px-1 text-left text-xs text-muted-foreground';
                    const live = 'outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50';
                    let more;
                    if (closed) {
                        // A closed day leads nowhere: same rule as its number.
                        more = make('span', classes);
                    } else if (this.hasDayHrefValue && this.dayHrefValue) {
                        more = make('a', `${classes} ${live}`, { href: this.dayHrefValue.replace('{date}', iso) });
                    } else {
                        more = make('button', `${classes} ${live}`, { type: 'button' });
                    }
                    if (!closed) {
                        more.dataset.more = iso;
                        more.dataset.count = String(list.length - max);
                    }
                    more.textContent = this.label('more').replace('{count}', String(list.length - max));
                    box.append(more);
                }
                cell.append(box);
                this.setChipFocus(cell, iso === initial);
                line.append(cell);
            }
            wrapper.append(line);
        }
    }

    /** The day that holds the tab stop of a grid: today, else the shown date, else the first day. */
    initialFocus(start, count, today) {
        const from = dayNumber(start);
        const inside = (iso) => {
            const number = dayNumber(parse(iso));

            return number >= from && number < from + count;
        };
        if (inside(today)) return today;
        if (inside(isoDate(this.cursor))) return isoDate(this.cursor);

        return isoDate(start);
    }

    setChipFocus(cell, active) {
        cell.querySelectorAll('[data-chip], [data-more], [data-day-link]').forEach((node) => node.setAttribute('tabindex', active ? '0' : '-1'));
    }

    onFocusIn(event) {
        const cell = event.target.closest?.('[role="gridcell"][data-date]');
        if (!cell || cell === this.activeCell) return;
        if (this.activeCell?.isConnected) {
            this.activeCell.setAttribute('tabindex', '-1');
            this.setChipFocus(this.activeCell, false);
        }
        this.activeCell = cell;
        cell.setAttribute('tabindex', '0');
        this.setChipFocus(cell, true);
    }

    focusCell(iso) {
        const cell = this.bodyTarget.querySelector(`[role="gridcell"][data-date="${iso}"]`);
        if (cell) cell.focus();
    }

    /** Arrows, Home, End, PageUp, PageDown and Enter on the month and year grids. */
    onKeydown(event) {
        const cell = event.target.closest?.('[role="gridcell"][data-date]');
        if (!cell || event.target !== cell || event.altKey || event.ctrlKey || event.metaKey) return;
        const date = parse(cell.dataset.date);
        let next = null;
        const column = (date.getDay() - this.weekStartValue + 7) % 7;
        switch (event.key) {
            case 'ArrowRight': next = addDays(date, 1); break;
            case 'ArrowLeft': next = addDays(date, -1); break;
            case 'ArrowDown': next = addDays(date, 7); break;
            case 'ArrowUp': next = addDays(date, -7); break;
            case 'Home': next = addDays(date, -column); break;
            case 'End': next = addDays(date, 6 - column); break;
            case 'PageDown': next = new Date(date.getFullYear(), date.getMonth() + 1, Math.min(date.getDate(), new Date(date.getFullYear(), date.getMonth() + 2, 0).getDate())); break;
            case 'PageUp': next = new Date(date.getFullYear(), date.getMonth() - 1, Math.min(date.getDate(), new Date(date.getFullYear(), date.getMonth(), 0).getDate())); break;
            case 'Enter':
            case ' ':
                event.preventDefault();
                this.openDay(cell);

                return;
            default: return;
        }
        event.preventDefault();
        const iso = isoDate(next);
        const sameView = this.viewValue === 'year' ? next.getFullYear() === this.cursor.getFullYear() : next.getMonth() === this.cursor.getMonth() && next.getFullYear() === this.cursor.getFullYear();
        if (sameView && this.bodyTarget.querySelector(`[role="gridcell"][data-date="${iso}"]`)) {
            this.focusCell(iso);
        } else {
            this.focusIso = iso;
            this.go(next);
        }
    }

    /** Enter on a day: follows its link, or fires the same path as a click on its number. */
    openDay(cell) {
        if ('closed' in cell.dataset) return;
        const link = cell.querySelector('a[data-day-link]');
        if (link) link.click();
        else this.activateDay(cell.dataset.date);
    }

    onClick(event) {
        const target = event.target;
        const dayLink = target.closest('[data-day-link]');
        if (dayLink) {
            this.activateDay(dayLink.dataset.dayLink, event);

            return;
        }
        const weekLink = target.closest('[data-week-link]');
        if (weekLink) {
            this.activateWeek(weekLink.dataset.weekLink, Number(weekLink.dataset.week), event);

            return;
        }
        const monthLink = target.closest('[data-month-link]');
        if (monthLink) {
            const accepted = this.dispatch('month', { detail: { date: monthLink.dataset.monthLink }, cancelable: true });
            // Always fired; the month view opens only when it is one of the views.
            if (!accepted.defaultPrevented && this.viewsValue.includes('month')) this.go(monthLink.dataset.monthLink, 'month');

            return;
        }
        const more = target.closest('[data-more]');
        if (more) {
            const accepted = this.dispatch('more', { detail: { date: more.dataset.more, count: Number(more.dataset.count) }, cancelable: true });
            if (accepted.defaultPrevented) {
                event.preventDefault();
            } else if (!more.hasAttribute('href') && this.viewsValue.includes('day')) {
                // With `dayHref` the link goes to your page; without it, the day view is the default only when it exists.
                this.go(more.dataset.more, 'day');
            }

            return;
        }
        const lane = target.closest('[data-lane-area]');
        if (lane && target === lane) {
            this.pickLane(lane, event);

            return;
        }
        const cell = target.closest('[data-drop="cell"]');
        if (cell && this.creatableValue && !('closed' in cell.dataset)) {
            this.dispatch('create', { detail: { start: cell.dataset.date, end: cell.dataset.date, allDay: true, resource: null } });
        }
    }

    /** A day was chosen. The link is followed unless a listener cancels the event. */
    activateDay(iso, event) {
        if (this.isClosed(parse(iso))) return;
        const accepted = this.dispatch('day', { detail: { date: iso }, cancelable: true });
        if (accepted.defaultPrevented) {
            event?.preventDefault();

            return;
        }
        if (!this.hasDayHrefValue || !this.dayHrefValue) {
            if (this.viewsValue.includes('day')) this.go(iso, 'day');
        }
    }

    activateWeek(iso, week, event) {
        const accepted = this.dispatch('week', { detail: { date: iso, week }, cancelable: true });
        if (accepted.defaultPrevented) {
            event?.preventDefault();

            return;
        }
        if (!this.hasWeekHrefValue || !this.weekHrefValue) {
            if (this.viewsValue.includes('week')) this.go(iso, 'week');
        }
    }

    // ---- Drag and drop ----

    onDragOver(event) {
        const zone = event.target.closest?.('[data-drop]');
        if (!zone || !this.drag || 'closed' in zone.dataset) return;
        // A timeline lane holds many days: the one under the cursor decides, and a closed one shows the "forbidden" cursor.
        if (zone.dataset.drop === 'lane' && this.isClosed(this.laneDay(zone, event.clientX))) {
            zone.removeAttribute('data-over');

            return;
        }
        event.preventDefault();
        zone.dataset.over = '';
    }

    onDrop(event) {
        const zone = event.target.closest?.('[data-drop]');
        if (!zone || !this.drag || 'closed' in zone.dataset) return;
        event.preventDefault();
        zone.removeAttribute('data-over');
        const { item, grab } = this.drag;
        const kind = zone.dataset.drop;
        if (kind === 'cell') {
            const day = parse(zone.dataset.date);
            const delta = dayNumber(day) - dayNumber(item.start);
            this.move(item, addDays(item.start, delta), addDays(item.allDay ? addDays(item.end, -1) : item.end, delta), item.resource);
        } else if (kind === 'column') {
            const day = parse(zone.dataset.date);
            const resource = zone.dataset.resource ?? item.resource;
            if (item.allDay) {
                this.move(item, day, day, resource);
            } else {
                const start = this.at(day, this.minutesAt(zone, event.clientY - grab));
                this.move(item, start, addMinutes(start, (item.end - item.start) / 60000), resource);
            }
        } else if (kind === 'lane') {
            const day = this.laneDay(zone, event.clientX);
            // The day it lands on decides: an event that only spans a closed day is fine, one that starts on it is refused.
            if (this.isClosed(day)) return;
            const delta = dayNumber(day) - dayNumber(item.start);
            this.move(item, addDays(item.start, delta), addDays(item.allDay ? addDays(item.end, -1) : item.end, delta), zone.dataset.resource);
        }
    }

    minutesAt(column, clientY) {
        const rect = column.getBoundingClientRect();
        const raw = ((clientY - rect.top) / this.hourHeightValue) * 60 + this.startHourValue * 60;

        return Math.max(this.startHourValue * 60, Math.min(this.endHourValue * 60, Math.round(raw / this.slotMinutesValue) * this.slotMinutesValue));
    }

    at(day, minutes) {
        return new Date(day.getFullYear(), day.getMonth(), day.getDate(), 0, minutes);
    }

    move(item, start, end, resource) {
        const allDay = item.allDay;
        const detail = {
            event: item.raw,
            start: allDay ? isoDate(start) : isoDateTime(start),
            end: allDay ? isoDate(end) : isoDateTime(end),
            resource: resource ?? null,
        };
        const accepted = this.dispatch('move', { detail, cancelable: true });
        if (accepted.defaultPrevented) return;
        if (item.element) {
            item.element.dataset.start = detail.start;
            item.element.dataset.end = detail.end;
            if (detail.resource !== null) item.element.dataset.resource = detail.resource;
        } else {
            const record = this.remote.get(String(item.raw.id));
            if (record) {
                record.start = detail.start;
                record.end = detail.end;
                if (detail.resource !== null) record.resource = detail.resource;
                this.cache = null;
                this.render({ keepScroll: true });
            }
        }
    }

    // ---- Week and day ----

    renderGrid(single) {
        const startHour = this.startHourValue;
        const hours = this.endHourValue - startHour;
        const hourHeight = this.hourHeightValue;
        const items = this.items;
        const resources = single && this.resourcesValue.length > 0 ? this.resourcesValue : null;
        const days = single ? [this.cursor] : Array.from({ length: 7 }, (_, index) => addDays(this.weekStartOf(this.cursor), index));
        const columns = resources ? resources.map((resource) => ({ day: this.cursor, resource })) : days.map((day) => ({ day, resource: null }));
        const template = `3.5rem repeat(${columns.length}, minmax(0, 1fr))`;
        const today = isoDate(new Date());
        const weekday = this.formatter({ weekday: 'short' });
        const root = make('div');
        const header = make('div', 'grid border-b bg-muted/40 text-xs');
        header.style.gridTemplateColumns = template;
        header.append(make('div'));
        columns.forEach(({ day, resource }) => {
            const cell = make('div', `px-2 py-1.5 text-center font-medium data-[closed]:text-muted-foreground/70 ${!resource && isoDate(day) === today ? 'text-primary' : 'text-muted-foreground'}`);
            if (this.isClosed(day)) cell.dataset.closed = '';
            if (resource) {
                cell.textContent = resource.title;
            } else {
                cell.append(`${weekday.format(day)} `, this.dayNode(day, 'inline-block rounded px-0.5'));
            }
            header.append(cell);
        });
        const allDay = make('div', 'grid border-b text-xs');
        allDay.style.gridTemplateColumns = template;
        const allDayLabel = make('div', 'px-1 py-1.5 text-right text-[10px] text-muted-foreground');
        allDayLabel.textContent = this.label('allDay');
        allDay.append(allDayLabel);
        let anyAllDay = false;
        columns.forEach(({ day, resource }) => {
            const cell = make('div', 'grid min-h-6 content-start gap-0.5 border-l p-0.5 data-[closed]:bg-muted/50');
            if (this.isClosed(day)) cell.dataset.closed = '';
            items
                .filter((item) => item.allDay && this.on(item, day, addDays(day, 1)) && (!resource || item.resource === String(resource.id)))
                .forEach((item) => {
                    anyAllDay = true;
                    cell.append(this.chip(item));
                });
            allDay.append(cell);
        });
        const scroller = make('div', 'max-h-[28rem] overflow-y-auto');
        scroller.dataset.scroller = '';
        const body = make('div', 'grid');
        body.style.gridTemplateColumns = template;
        const hoursColumn = make('div');
        for (let hour = 0; hour < hours; hour++) {
            const label = make('div', 'pr-1 text-right text-[10px] text-muted-foreground');
            label.style.height = `${hourHeight}px`;
            label.textContent = this.formatter({ hour: 'numeric' }).format(new Date(2000, 0, 1, startHour + hour));
            hoursColumn.append(label);
        }
        body.append(hoursColumn);
        columns.forEach(({ day, resource }) => {
            const column = make('div', 'relative border-l data-[closed]:bg-muted/50');
            column.style.height = `${hours * hourHeight}px`;
            column.style.backgroundImage = `repeating-linear-gradient(to bottom, transparent 0, transparent ${hourHeight - 1}px, var(--color-border, #e4e4e7) ${hourHeight - 1}px, var(--color-border, #e4e4e7) ${hourHeight}px)`;
            column.dataset.date = isoDate(day);
            column.dataset.drop = 'column';
            if (resource) column.dataset.resource = resource.id;
            if (this.isClosed(day)) {
                column.dataset.closed = '';
                column.setAttribute('aria-disabled', 'true');
            }
            const from = new Date(day.getFullYear(), day.getMonth(), day.getDate(), startHour);
            const to = new Date(day.getFullYear(), day.getMonth(), day.getDate(), this.endHourValue);
            const list = items.filter((item) => !item.allDay && this.on(item, from, to) && (!resource || item.resource === String(resource.id))).sort((a, b) => a.start - b.start || b.end - a.end);
            this.lanes(list).forEach(({ item, lane, lanes }) => {
                const top = ((Math.max(item.start, from) - from) / 60000) * (hourHeight / 60);
                const height = Math.max(((Math.min(item.end, to) - Math.max(item.start, from)) / 60000) * (hourHeight / 60), 20);
                const block = this.chip(item, 'absolute whitespace-normal overflow-hidden');
                block.style.cssText += `top:${top}px;height:${height - 1}px;left:calc(${(lane / lanes) * 100}% + 1px);width:calc(${100 / lanes}% - 2px)`;
                column.append(block);
            });
            this.wireCreate(column, day, resource);
            body.append(column);
        });
        scroller.append(body);
        root.append(header);
        if (anyAllDay) root.append(allDay);
        root.append(scroller);
        this.bodyTarget.append(root);
    }

    /** Puts overlapping events side by side: returns the lane of each and the number of lanes of its cluster. */
    lanes(list) {
        const result = [];
        let cluster = [];
        let clusterEnd = null;
        const flush = () => {
            const count = Math.max(1, ...cluster.map((entry) => entry.lane + 1));
            cluster.forEach((entry) => result.push({ ...entry, lanes: count }));
            cluster = [];
        };
        list.forEach((item) => {
            if (clusterEnd !== null && item.start >= clusterEnd) {
                flush();
                clusterEnd = null;
            }
            const taken = cluster.filter((entry) => entry.item.end > item.start).map((entry) => entry.lane);
            let lane = 0;
            while (taken.includes(lane)) lane++;
            cluster.push({ item, lane });
            clusterEnd = clusterEnd === null ? item.end : new Date(Math.max(clusterEnd, item.end));
        });
        flush();

        return result;
    }

    wireCreate(column, day, resource) {
        if (!this.creatableValue || 'closed' in column.dataset) return;
        column.addEventListener('pointerdown', (event) => {
            if (event.target !== column || event.button !== 0) return;
            const anchor = this.minutesAt(column, event.clientY);
            const selection = make('div', 'pointer-events-none absolute inset-x-0.5 rounded border border-primary bg-primary/15');
            column.append(selection);
            const paint = (minutes) => {
                const from = Math.min(anchor, minutes);
                const to = Math.max(anchor, minutes) + (minutes === anchor ? this.slotMinutesValue * 2 : 0);
                selection.style.top = `${((from - this.startHourValue * 60) / 60) * this.hourHeightValue}px`;
                selection.style.height = `${((to - from) / 60) * this.hourHeightValue}px`;

                return [from, to];
            };
            let range = paint(anchor);
            const onMove = (moveEvent) => {
                range = paint(this.minutesAt(column, moveEvent.clientY));
            };
            const stop = () => {
                document.removeEventListener('pointermove', onMove);
                document.removeEventListener('pointerup', onUp);
                this.cleanups = this.cleanups.filter((cleanup) => cleanup !== stop);
            };
            const onUp = () => {
                stop();
                selection.remove();
                this.dispatch('create', { detail: { start: isoDateTime(this.at(day, range[0])), end: isoDateTime(this.at(day, range[1])), allDay: false, resource: resource ? resource.id : null } });
            };
            document.addEventListener('pointermove', onMove);
            document.addEventListener('pointerup', onUp);
            this.cleanups.push(stop);
            event.preventDefault();
        });
    }

    // ---- Week and day as stacks of cards ----

    renderCards(single) {
        const resources = single && this.resourcesValue.length > 0 ? this.resourcesValue : null;
        const days = single ? [this.cursor] : Array.from({ length: 7 }, (_, index) => addDays(this.weekStartOf(this.cursor), index));
        const columns = resources ? resources.map((resource) => ({ day: this.cursor, resource })) : days.map((day) => ({ day, resource: null }));
        const today = isoDate(new Date());
        const weekday = this.formatter({ weekday: 'long' });
        const root = make('div', `grid min-h-48 ${columns.length > 1 ? 'md:grid-cols-[repeat(var(--event-calendar-columns),minmax(0,1fr))]' : ''}`);
        root.style.setProperty('--event-calendar-columns', String(columns.length));
        const byDay = this.byDay;
        columns.forEach(({ day, resource }) => {
            const iso = isoDate(day);
            const closed = this.isClosed(day);
            const column = make('div', 'grid content-start gap-2 border-b p-2 data-[over]:bg-accent data-[closed]:bg-muted/60 md:border-r md:border-b-0');
            column.dataset.date = iso;
            column.dataset.drop = 'cell';
            if (iso === today && !resource) column.setAttribute('aria-current', 'date');
            const head = make('div', `flex items-baseline justify-between gap-2 text-xs font-medium ${iso === today && !resource ? 'text-primary' : 'text-muted-foreground'}`);
            if (resource) {
                head.append(make('span'));
                head.firstChild.textContent = resource.title;
            } else {
                const name = make('span', 'capitalize');
                name.textContent = weekday.format(day);
                head.append(name, this.dayNode(day, 'rounded px-0.5 text-sm'));
            }
            column.append(head);
            if (closed) {
                this.closedMark(column, day);
            }
            const list = (byDay.get(dayNumber(day)) ?? []).filter((item) => !resource || item.resource === resource.id);
            list.forEach((item) => column.append(this.card(item)));
            if (this.creatableValue && !closed) {
                column.classList.add('cursor-pointer');
            }
            root.append(column);
        });
        this.bodyTarget.append(root);
    }

    // ---- Agenda ----

    renderAgenda() {
        const cursor = this.cursor;
        const from = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
        const to = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1);
        const items = this.items.filter((item) => this.on(item, from, to)).sort((a, b) => a.start - b.start);
        const list = make('div', 'divide-y');
        if (items.length === 0) {
            const empty = make('p', 'p-6 text-center text-sm text-muted-foreground');
            empty.textContent = this.label('noEvents');
            list.append(empty);
        }
        const heading = this.formatter({ weekday: 'long', month: 'long', day: 'numeric' });
        const groups = new Map();
        items.forEach((item) => {
            const key = isoDate(item.start < from ? from : item.start);
            groups.set(key, [...(groups.get(key) ?? []), item]);
        });
        groups.forEach((group, key) => {
            const section = make('section', 'grid gap-1 p-3 sm:grid-cols-[10rem_1fr]');
            const title = make('h3', 'text-sm font-semibold');
            title.textContent = heading.format(parse(key));
            const rows = make('div', 'grid gap-1');
            group.forEach((item) => rows.append(this.chip(item, 'py-1 text-sm')));
            section.append(title, rows);
            list.append(section);
        });
        this.bodyTarget.append(list);
    }

    // ---- Year ----

    renderYear() {
        const year = this.cursor.getFullYear();
        const today = isoDate(new Date());
        const byDay = this.byDay;
        const monthName = this.formatter({ month: 'long' });
        const weekday = this.formatter({ weekday: 'narrow' });
        const long = this.formatter({ dateStyle: 'full' });
        const root = make('div', 'grid gap-4 p-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4');
        const gridStart = new Date(year, 0, 1);
        const initial = this.focusIso ?? this.initialFocus(gridStart, 366, today);
        const eventsLabel = this.label('events');
        for (let month = 0; month < 12; month++) {
            const first = new Date(year, month, 1);
            const section = make('section', 'grid content-start gap-1');
            const title = make('button', 'justify-self-start rounded px-1 text-sm font-semibold capitalize outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50', { type: 'button' });
            title.dataset.monthLink = isoDate(first);
            title.textContent = monthName.format(first);
            const grid = make('div', 'grid grid-cols-7 text-center', { role: 'grid', 'aria-label': `${monthName.format(first)} ${year}` });
            const head = make('div', 'contents', { role: 'row' });
            for (let index = 0; index < 7; index++) {
                const name = make('div', 'py-0.5 text-[10px] text-muted-foreground', { role: 'columnheader' });
                name.textContent = weekday.format(addDays(this.weekStartOf(first), index));
                head.append(name);
            }
            grid.append(head);
            const offset = (first.getDay() - this.weekStartValue + 7) % 7;
            const days = new Date(year, month + 1, 0).getDate();
            let row = make('div', 'contents', { role: 'row' });
            for (let slot = 0; slot < offset; slot++) row.append(make('div', '', { role: 'gridcell', 'aria-hidden': 'true' }));
            for (let number = 1; number <= days; number++) {
                const day = new Date(year, month, number);
                const iso = isoDate(day);
                const list = byDay.get(dayNumber(day)) ?? [];
                const closed = this.isClosed(day);
                const cell = make('div', `relative grid min-h-9 content-start justify-items-center gap-0.5 rounded-md py-0.5 text-xs outline-none hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50 data-[closed]:bg-muted/60 data-[closed]:text-muted-foreground ${iso === today ? 'bg-accent font-semibold text-primary' : ''}`, { role: 'gridcell', tabindex: iso === initial ? '0' : '-1', 'aria-label': `${long.format(day)}${list.length ? `, ${eventsLabel.replace('{count}', String(list.length))}` : ''}` });
                cell.dataset.date = iso;
                if (iso === initial) this.activeCell = cell;
                if (iso === today) cell.setAttribute('aria-current', 'date');
                if (closed) {
                    cell.dataset.closed = '';
                    cell.setAttribute('aria-disabled', 'true');
                }
                if (list.length) cell.dataset.tip = eventsLabel.replace('{count}', String(list.length));
                cell.append(this.dayNode(day, 'tabular-nums after:absolute after:inset-0'));
                const dots = make('span', 'flex h-1.5 gap-0.5', { 'aria-hidden': 'true' });
                const seen = new Set();
                for (const item of list) {
                    const key = item.colorKey === 'custom' ? `custom:${item.style.bg ?? ''}` : item.colorKey;
                    if (seen.has(key)) continue;
                    seen.add(key);
                    const dot = make('span', `size-1.5 rounded-full ${DOTS[item.colorKey]}`);
                    if (item.colorKey === 'custom' && item.style.bg) dot.style.setProperty('--event-calendar-chip-bg', item.style.bg);
                    dots.append(dot);
                    if (seen.size === 3) break;
                }
                cell.append(dots);
                row.append(cell);
                if ((offset + number) % 7 === 0 || number === days) {
                    grid.append(row);
                    row = make('div', 'contents', { role: 'row' });
                }
            }
            section.append(title, grid);
            root.append(section);
        }
        this.bodyTarget.append(root);
    }

    onTipOver(event) {
        const cell = event.target.closest?.('[data-tip]');
        if (!cell) {
            this.hideTip();

            return;
        }
        this.showTip(cell);
    }

    showTip(cell) {
        if (!cell.dataset.tip) return;
        if (!this.tip) {
            this.tip = make('div', 'pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-md bg-foreground px-2 py-1 text-xs text-background shadow', { role: 'tooltip', id: `event-calendar-tip-${this.uid}` });
            this.element.append(this.tip);
        }
        const rect = cell.getBoundingClientRect();
        this.tip.textContent = cell.dataset.tip;
        this.tip.style.left = `${rect.left + rect.width / 2}px`;
        this.tip.style.top = `${rect.top - 4}px`;
        this.tip.hidden = false;
        cell.setAttribute('aria-describedby', this.tip.id);
        this.tipCell = cell;
    }

    hideTip() {
        if (this.tip) this.tip.hidden = true;
        this.tipCell?.removeAttribute('aria-describedby');
        this.tipCell = null;
    }

    // ---- Timeline ----

    search() {
        this.query = this.hasSearchTarget ? this.searchTarget.value : '';
        this.render();
    }

    toggleGroup(name) {
        if (this.collapsed.has(name)) this.collapsed.delete(name);
        else this.collapsed.add(name);
        const scroll = this.bodyTarget.querySelector('[data-scroller]')?.scrollTop ?? 0;
        this.render({ keepScroll: false });
        const scroller = this.bodyTarget.querySelector('[data-scroller]');
        if (scroller) {
            scroller.scrollTop = scroll;
            this.paintRows();
        }
    }

    /** Positions of the rows (groups and resources) and the lane of each event, without drawing anything. */
    layoutTimeline(from, count) {
        const query = normalize(this.query);
        const fromNumber = dayNumber(from);
        const lastNumber = fromNumber + count - 1;
        const laneHeight = this.laneHeightValue;
        const resources = this.resourcesValue.filter((resource) => !query || normalize(`${resource.title} ${resource.subtitle ?? ''} ${resource.group ?? ''}`).includes(query));
        const groups = new Map();
        resources.forEach((resource) => {
            const key = resource.group ?? '';
            if (!groups.has(key)) groups.set(key, []);
            groups.get(key).push(resource);
        });
        const rows = [];
        let top = 0;
        const byResource = this.byResource;
        groups.forEach((members, name) => {
            if (name !== '') {
                rows.push({ type: 'group', name, count: members.length, top, height: GROUP_HEIGHT });
                top += GROUP_HEIGHT;
                if (this.collapsed.has(name)) return;
            }
            members.forEach((resource) => {
                const list = (byResource.get(String(resource.id)) ?? []).filter((item) => item.lastDay >= fromNumber && item.firstDay <= lastNumber);
                const ends = [];
                const placed = list.map((item) => {
                    const first = Math.max(item.firstDay, fromNumber);
                    let lane = ends.findIndex((end) => end < first);
                    if (lane === -1) {
                        lane = ends.length;
                    }
                    ends[lane] = Math.min(item.lastDay, lastNumber);

                    return { item, lane, first: first - fromNumber, last: Math.min(item.lastDay, lastNumber) - fromNumber };
                });
                const height = Math.max(1, ends.length) * laneHeight + LANE_PADDING * 2;
                rows.push({ type: 'resource', resource, placed, top, height });
                top += height;
            });
        });

        return { rows, total: top };
    }

    renderTimeline() {
        const { from, days: count } = this.timelineRange();
        const today = isoDate(new Date());
        const weekday = this.formatter({ weekday: 'short' });
        const { rows, total } = this.layoutTimeline(from, count);
        const template = `${LABEL_WIDTH} minmax(0, 1fr)`;
        const scroller = make('div', 'relative overflow-auto', { role: 'region', tabindex: '0', 'aria-label': this.titleText() });
        scroller.dataset.scroller = '';
        scroller.style.height = `${this.timelineHeightValue}px`;
        const inner = make('div', 'relative');
        inner.style.minWidth = `calc(${LABEL_WIDTH} + ${count} * 2.5rem)`;
        const header = make('div', 'sticky top-0 z-20 grid border-b bg-muted text-xs');
        header.style.gridTemplateColumns = template;
        const corner = make('div', 'sticky left-0 z-30 flex items-center border-r bg-muted px-3 py-1.5 font-medium text-muted-foreground');
        corner.textContent = this.label('resources');
        const dayHeads = make('div', 'grid');
        dayHeads.style.gridTemplateColumns = `repeat(${count}, minmax(0, 1fr))`;
        const stops = [];
        for (let index = 0; index < count; index++) {
            const day = addDays(from, index);
            const iso = isoDate(day);
            const head = make('div', `grid justify-items-center px-0.5 py-1 data-[closed]:text-muted-foreground/70 ${iso === today ? 'text-primary' : 'text-muted-foreground'}`);
            if (iso === today) head.setAttribute('aria-current', 'date');
            const closed = this.isClosed(day);
            if (closed) {
                head.dataset.closed = '';
                head.setAttribute('aria-disabled', 'true');
            }
            head.append(Object.assign(make('span', 'text-[10px] uppercase'), { textContent: weekday.format(day) }), this.dayNode(day, 'rounded px-0.5 text-sm font-medium tabular-nums'));
            dayHeads.append(head);
            const from100 = (index / count) * 100;
            const to100 = ((index + 1) / count) * 100;
            const color = iso === today ? 'color-mix(in oklab, var(--primary) 10%, transparent)' : closed ? 'color-mix(in oklab, var(--muted) 60%, transparent)' : 'transparent';
            stops.push(`${color} ${from100}% ${to100}%`);
        }
        const gridLines = `repeating-linear-gradient(to right, transparent 0, transparent calc(${100 / count}% - 1px), var(--color-border, #e4e4e7) calc(${100 / count}% - 1px), var(--color-border, #e4e4e7) ${100 / count}%)`;
        const background = `${gridLines}, linear-gradient(to right, ${stops.join(', ')})`;
        header.append(corner, dayHeads);
        const body = make('div', 'relative');
        body.style.height = `${Math.max(total, 1)}px`;
        if (rows.length === 0) {
            const empty = make('p', 'p-6 text-center text-sm text-muted-foreground');
            empty.textContent = this.label('noResources');
            body.style.height = 'auto';
            body.append(empty);
        }
        inner.append(header, body);
        scroller.append(inner);
        this.bodyTarget.append(scroller);
        this.timeline = { rows, body, scroller, from, count, background, template, rendered: new Map(), headerHeight: 0 };
        const onScroll = () => {
            if (this.frame) return;
            this.frame = requestAnimationFrame(() => {
                this.frame = null;
                this.paintRows();
            });
        };
        scroller.addEventListener('scroll', onScroll);
        this.paintRows();
    }

    /** Draws only the rows that are in the viewport (and a margin): 500 rows stay as light as 20. */
    paintRows() {
        const timeline = this.timeline;
        if (!timeline || !timeline.scroller.isConnected) return;
        const { rows, body, scroller, rendered } = timeline;
        const header = body.previousElementSibling;
        const offset = header?.offsetHeight ?? 0;
        const viewport = scroller.clientHeight || this.timelineHeightValue;
        const top = Math.max(0, scroller.scrollTop - offset - OVERSCAN);
        const bottom = scroller.scrollTop + viewport + OVERSCAN;
        let low = 0;
        let high = rows.length;
        while (low < high) {
            const middle = (low + high) >> 1;
            if (rows[middle].top + rows[middle].height <= top) low = middle + 1;
            else high = middle;
        }
        const wanted = new Set();
        for (let index = low; index < rows.length && rows[index].top < bottom; index++) wanted.add(index);
        rendered.forEach((node, index) => {
            if (!wanted.has(index)) {
                node.remove();
                rendered.delete(index);
            }
        });
        wanted.forEach((index) => {
            if (rendered.has(index)) return;
            const node = rows[index].type === 'group' ? this.groupRow(rows[index]) : this.resourceRow(rows[index], timeline);
            rendered.set(index, node);
            body.append(node);
        });
    }

    groupRow(row) {
        const node = make('div', 'absolute inset-x-0 flex items-center border-b bg-muted/60', { role: 'row' });
        node.style.top = `${row.top}px`;
        node.style.height = `${row.height}px`;
        const open = !this.collapsed.has(row.name);
        const button = make('button', 'sticky left-0 flex h-full items-center gap-2 px-3 text-sm font-medium outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50', { type: 'button', 'aria-expanded': String(open), 'aria-label': this.label('toggleGroup').replace('{group}', row.name) });
        const chevron = make('span', `size-1.5 border-b-2 border-r-2 border-current transition-transform ${open ? 'rotate-45' : '-rotate-45'}`, { 'aria-hidden': 'true' });
        const name = make('span');
        name.textContent = row.name;
        const count = make('span', 'rounded-full bg-background px-1.5 text-xs tabular-nums text-muted-foreground');
        count.textContent = String(row.count);
        button.append(chevron, name, count);
        button.addEventListener('click', () => this.toggleGroup(row.name));
        node.append(button);

        return node;
    }

    resourceRow(row, timeline) {
        const { resource, placed } = row;
        const node = make('div', 'absolute inset-x-0 grid border-b', { role: 'row', 'aria-label': resource.title });
        node.style.top = `${row.top}px`;
        node.style.height = `${row.height}px`;
        node.style.gridTemplateColumns = timeline.template;
        const label = make('div', 'sticky left-0 z-10 grid content-center border-r bg-card px-3 text-sm', { role: 'rowheader' });
        const title = make('span', 'truncate font-medium');
        title.textContent = resource.title;
        label.append(title);
        if (resource.subtitle) {
            const subtitle = make('span', 'truncate text-xs text-muted-foreground');
            subtitle.textContent = resource.subtitle;
            label.append(subtitle);
        }
        const area = make('div', 'relative data-[over]:bg-accent', { role: 'gridcell' });
        area.style.backgroundImage = timeline.background;
        area.dataset.laneArea = '';
        area.dataset.drop = 'lane';
        area.dataset.resource = String(resource.id);
        const height = this.laneHeightValue;
        placed.forEach(({ item, lane, first, last }) => {
            const bar = this.chip(item, 'absolute');
            bar.title = item.title;
            bar.style.left = `calc(${(first / timeline.count) * 100}% + 1px)`;
            bar.style.width = `calc(${((last - first + 1) / timeline.count) * 100}% - 2px)`;
            bar.style.top = `${LANE_PADDING + lane * height}px`;
            bar.style.height = `${height - 4}px`;
            area.append(bar);
        });
        node.append(label, area);

        return node;
    }

    laneDay(area, clientX) {
        const timeline = this.timeline;
        const rect = area.getBoundingClientRect();
        const index = Math.max(0, Math.min(timeline.count - 1, Math.floor(((clientX - rect.left) / (rect.width || 1)) * timeline.count)));

        return addDays(timeline.from, index);
    }

    /** A click on an empty cell of the timeline. */
    pickLane(area, event) {
        const day = this.laneDay(area, event.clientX);
        if (this.isClosed(day)) return;
        const iso = isoDate(day);
        const resource = area.dataset.resource;
        this.dispatch('select', { detail: { event: null, resource, date: iso } });
        if (this.creatableValue) {
            this.dispatch('create', { detail: { start: iso, end: iso, allDay: true, resource } });
        }
    }
}
