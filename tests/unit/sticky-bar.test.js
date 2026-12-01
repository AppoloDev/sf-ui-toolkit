import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import StickyBar from '../../sticky-bar/assets/controllers/sticky_bar_controller.js';
import { start } from './helpers.js';

const markup = (bottom = '28px') => `<div class="card" style="padding-bottom: 20px; row-gap: 12px">
    <div class="content" style="padding-left: 16px; padding-right: 24px"></div>
    <div data-controller="sticky-bar" data-stuck="false" style="bottom: ${bottom}"></div>
    <div data-sticky-bar-sentinel></div>
</div>`;

let observers;
let mounted;

beforeEach(() => {
    observers = [];
    window.IntersectionObserver = class {
        constructor(callback, options) {
            this.callback = callback;
            this.options = options;
            this.disconnected = false;
            observers.push(this);
        }
        observe() {}
        disconnect() {
            this.disconnected = true;
        }
    };
});
afterEach(() => mounted?.stop());

const mount = async (html = markup()) => {
    mounted = await start(html, 'sticky-bar', StickyBar);

    return mounted;
};
const entry = ({ intersecting, top }) => ({ isIntersecting: intersecting, boundingClientRect: { top }, rootBounds: { bottom: 700 } });
const report = (data) => observers.at(-1).callback([entry(data)]);

describe('the sticky state', () => {
    it('starts docked', async () => {
        const { element } = await mount();

        expect(element.dataset.stuck).toBe('false');
    });

    it('is stuck while the sentinel is below the screen', async () => {
        const { element } = await mount();

        report({ intersecting: false, top: 900 });

        expect(element.dataset.stuck).toBe('true');
    });

    it('docks when the sentinel comes into view', async () => {
        const { element } = await mount();
        report({ intersecting: false, top: 900 });

        report({ intersecting: true, top: 650 });

        expect(element.dataset.stuck).toBe('false');
    });

    it('stays docked once the card has been scrolled past', async () => {
        const { element } = await mount();

        report({ intersecting: false, top: -300 });

        expect(element.dataset.stuck).toBe('false');
    });

    it('fires sticky-bar:change only when the state changes', async () => {
        const { element } = await mount();
        const changes = [];
        element.addEventListener('sticky-bar:change', (event) => changes.push(event.detail.stuck));

        report({ intersecting: false, top: 900 });
        report({ intersecting: false, top: 950 });
        report({ intersecting: true, top: 600 });

        expect(changes).toEqual([true, false]);
    });
});

describe('the spacing taken from the card', () => {
    it('uses the padding of the content before the bar as its side margins', async () => {
        const { element } = await mount();

        expect(element.style.getPropertyValue('--sticky-bar-start')).toBe('16px');
        expect(element.style.getPropertyValue('--sticky-bar-end')).toBe('24px');
    });

    it('skips the elements without padding to find the content', async () => {
        const { element } = await mount(`<div class="card"><div style="padding-left: 8px; padding-right: 8px"></div><div></div><div data-controller="sticky-bar" data-stuck="false" style="bottom: 16px"></div><div data-sticky-bar-sentinel></div></div>`);

        expect(element.style.getPropertyValue('--sticky-bar-start')).toBe('8px');
    });

    it('finds the content inside a form placed before the bar', async () => {
        const { element } = await mount(`<div class="card"><form><div style="padding-left: 16px; padding-right: 16px"></div></form><div data-controller="sticky-bar" data-stuck="false" style="bottom: 16px"></div><div data-sticky-bar-sentinel></div></div>`);

        expect(element.style.getPropertyValue('--sticky-bar-start')).toBe('16px');
        expect(element.style.getPropertyValue('--sticky-bar-end')).toBe('16px');
    });

    it('uses the bottom padding of the card as its edge distance', async () => {
        const { element } = await mount();

        expect(element.style.getPropertyValue('--sticky-bar-edge')).toBe('20px');
    });

    it('pulls the sentinel back by the gap of the card', async () => {
        await mount();

        expect(document.querySelector('[data-sticky-bar-sentinel]').style.marginTop).toBe('-13px');
    });

    it('exposes the gap of the card', async () => {
        const { element } = await mount();

        expect(element.style.getPropertyValue('--sticky-bar-gap')).toBe('12px');
    });

    it('leaves the defaults alone without padding on the card', async () => {
        const { element } = await mount(`<div class="card"><div class="content"></div><div data-controller="sticky-bar" data-stuck="false" style="bottom: 16px"></div><div data-sticky-bar-sentinel></div></div>`);

        expect(element.style.getPropertyValue('--sticky-bar-edge')).toBe('');
        expect(element.style.getPropertyValue('--sticky-bar-start')).toBe('');
    });

    it('leaves the side margins alone without an element before the bar', async () => {
        const { element } = await mount('<div class="card"><div data-controller="sticky-bar" data-stuck="false" style="bottom: 16px"></div><div data-sticky-bar-sentinel></div></div>');

        expect(element.style.getPropertyValue('--sticky-bar-start')).toBe('');
    });
});

describe('the observer', () => {
    it('raises its bottom edge by the sticky offset of the bar', async () => {
        await mount(markup('28px'));

        expect(observers.at(-1).options.rootMargin).toBe('0px 0px -28px 0px');
    });

    it('watches the viewport when no ancestor scrolls', async () => {
        await mount();

        expect(observers.at(-1).options.root).toBeNull();
    });

    it('watches the nearest scrolling ancestor', async () => {
        const { element } = await mount(`<div id="scroller" style="overflow-y: auto">${markup()}</div>`);

        expect(observers.at(-1).options.root).toBe(document.getElementById('scroller'));
        expect(element.dataset.stuck).toBe('false');
    });

    it('is rebuilt when the window is resized', async () => {
        await mount();
        const first = observers.at(-1);

        window.dispatchEvent(new Event('resize'));

        expect(first.disconnected).toBe(true);
        expect(observers.length).toBeGreaterThan(1);
    });

    it('does nothing without a sentinel right after the bar', async () => {
        await mount('<div data-controller="sticky-bar" data-stuck="false"></div>');

        expect(observers).toHaveLength(0);
    });

    it('stops watching when removed', async () => {
        const { element } = await mount();

        element.remove();
        await new Promise((resolve) => setTimeout(resolve, 0));

        expect(observers.at(-1).disconnected).toBe(true);
    });
});
