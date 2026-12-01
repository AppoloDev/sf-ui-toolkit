import { Controller } from '@hotwired/stimulus';

/*
 * StickyBar (card variant): sets data-stuck="true" while the bar floats at the bottom of the viewport and
 * data-stuck="false" once the end of its container reaches it. A 1px sentinel placed right after the bar is
 * watched with an IntersectionObserver whose bottom edge is raised by the sticky offset of the bar.
 * The spacing comes from the card: the left and right padding of the element before the bar (the card content)
 * become --sticky-bar-start and --sticky-bar-end, the bottom padding of the card becomes --sticky-bar-edge, and
 * the gap of the card becomes --sticky-bar-gap and pulls the sentinel back onto the bottom edge of the bar.
 * `sticky-bar:change` fires on every change with { stuck }.
 */
export default class extends Controller {
    connect() {
        this.onResize = () => this.observe();
        window.addEventListener('resize', this.onResize);
        this.observe();
    }

    disconnect() {
        window.removeEventListener('resize', this.onResize);
        this.observer?.disconnect();
    }

    measure() {
        const set = (name, value) => (value === null ? this.element.style.removeProperty(name) : this.element.style.setProperty(name, `${value}px`));
        const content = this.element.previousElementSibling;
        const contentStyle = content ? getComputedStyle(content) : null;
        const card = this.element.parentElement;
        const edge = card ? parseFloat(getComputedStyle(card).paddingBottom) : NaN;
        set('--sticky-bar-start', contentStyle ? parseFloat(contentStyle.paddingLeft) || 0 : null);
        set('--sticky-bar-end', contentStyle ? parseFloat(contentStyle.paddingRight) || 0 : null);
        set('--sticky-bar-edge', edge > 0 ? edge : null);
        const gap = card ? parseFloat(getComputedStyle(card).rowGap) : NaN;
        set('--sticky-bar-gap', Number.isNaN(gap) ? null : gap);
        const sentinel = this.element.nextElementSibling;
        if (sentinel?.hasAttribute('data-sticky-bar-sentinel')) {
            sentinel.style.marginTop = Number.isNaN(gap) ? '' : `${-(gap + 1)}px`;
        }
    }

    observe() {
        this.observer?.disconnect();
        this.measure();
        set('--sticky-bar-gap', Number.isNaN(gap) ? null : gap);
        const sentinel = this.element.nextElementSibling;
        if (!sentinel?.hasAttribute('data-sticky-bar-sentinel')) {
            return;
        }
        const offset = Math.round(parseFloat(getComputedStyle(this.element).bottom) || 0);
        this.observer = new IntersectionObserver(
            ([entry]) => {
                const edge = entry.rootBounds ? entry.rootBounds.bottom : window.innerHeight - offset;
                this.apply(!entry.isIntersecting && entry.boundingClientRect.top >= edge);
            },
            { root: this.scrollParent(), rootMargin: `0px 0px -${offset}px 0px` },
        );
        this.observer.observe(sentinel);
    }

    apply(stuck) {
        const value = String(stuck);
        if (this.element.dataset.stuck === value) {
            return;
        }
        this.element.dataset.stuck = value;
        this.dispatch('change', { detail: { stuck } });
    }

    scrollParent() {
        for (let node = this.element.parentElement; node && node !== document.body; node = node.parentElement) {
            if (/auto|scroll|overlay/.test(getComputedStyle(node).overflowY)) {
                return node;
            }
        }

        return null;
    }
}
