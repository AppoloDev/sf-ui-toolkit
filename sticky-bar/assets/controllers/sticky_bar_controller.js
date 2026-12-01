import { Controller } from '@hotwired/stimulus';

/*
 * StickyBar (card variant): sets data-stuck="true" while the bar floats at the bottom of the viewport and
 * data-stuck="false" once the end of its container reaches it. A 1px sentinel placed right after the bar is
 * watched with an IntersectionObserver whose bottom edge is raised by the sticky offset of the bar.
 * The spacing comes from the card: the left and right padding of the nearest element before the bar, or inside it down to three levels, that has some (the card content, even inside a form)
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
        const inset = this.contentInset();
        const card = this.element.parentElement;
        const edge = card ? parseFloat(getComputedStyle(card).paddingBottom) : NaN;
        set('--sticky-bar-start', inset ? inset.left : null);
        set('--sticky-bar-end', inset ? inset.right : null);
        set('--sticky-bar-edge', edge > 0 ? edge : null);
        const gap = card ? parseFloat(getComputedStyle(card).rowGap) : NaN;
        set('--sticky-bar-gap', Number.isNaN(gap) ? null : gap);
        const sentinel = this.element.nextElementSibling;
        if (sentinel?.hasAttribute('data-sticky-bar-sentinel')) {
            sentinel.style.marginTop = Number.isNaN(gap) ? '' : `${-(gap + 1)}px`;
        }
    }

    contentInset() {
        for (let node = this.element.previousElementSibling; node; node = node.previousElementSibling) {
            let level = [node];
            for (let depth = 0; depth < 3 && level.length; depth++) {
                for (const candidate of level) {
                    const style = getComputedStyle(candidate);
                    const left = parseFloat(style.paddingLeft) || 0;
                    const right = parseFloat(style.paddingRight) || 0;
                    if (left > 0 || right > 0) {
                        return { left, right };
                    }
                }
                level = level.flatMap((candidate) => [...candidate.children]);
            }
        }

        return null;
    }

    observe() {
        this.observer?.disconnect();
        this.measure();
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
