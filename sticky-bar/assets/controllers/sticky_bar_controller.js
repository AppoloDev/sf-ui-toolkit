import { Controller } from '@hotwired/stimulus';

/*
 * StickyBar (card variant): sets data-stuck="true" while the bar floats at the bottom of the viewport and
 * data-stuck="false" once the end of its container reaches it. A 1px sentinel placed right after the bar is
 * watched with an IntersectionObserver whose bottom edge is raised by the sticky offset of the bar.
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

    observe() {
        this.observer?.disconnect();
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
