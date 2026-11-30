import { Controller } from '@hotwired/stimulus';

/**
 * Submits the form of a `post` action when its menu item is chosen. The official DropdownMenu item is a
 * `type="button"`, so it does not submit by itself: the click is caught on the form around it.
 */
export default class extends Controller {
    submit(event) {
        const item = event.target.closest('[role="menuitem"]');
        if (!item || item.getAttribute('aria-disabled') === 'true') return;
        this.element.requestSubmit();
    }
}
