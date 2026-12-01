import { Controller } from '@hotwired/stimulus';

// Stand-in for the controller of symfony/ux-autocomplete, used by the previews of the docs site only (the real
// one comes with the bundle and is never shipped by a recipe). It follows what the bundle does for a select that
// is filled in the page: the plugins, the texts of the render templates, the two events. No Ajax.
export default class extends Controller {
    static values = {
        tomSelectOptions: Object,
        noResultsFoundText: { type: String, default: 'No results found' },
        createOptionText: { type: String, default: 'Add %placeholder%…' },
    };

    async connect() {
        const { default: TomSelect } = await import('tom-select');
        if (!this.element.isConnected || this.tomSelect) {
            return;
        }

        const select = this.element;
        const escape = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
        const plugins = {};
        if (select.multiple) {
            plugins.remove_button = { title: '' };
        } else if (!select.disabled && select.querySelector('option[value=""]')) {
            plugins.clear_button = { title: '' };
        }

        const options = {
            allowEmptyOption: true,
            ...this.tomSelectOptionsValue,
            plugins: { ...plugins, ...(this.tomSelectOptionsValue.plugins ?? {}) },
            render: {
                no_results: () => `<div class="no-results">${this.noResultsFoundTextValue}</div>`,
                option_create: (data) => `<div class="create">${this.createOptionTextValue.replace('%placeholder%', `<strong>${escape(data.input)}</strong>`)}</div>`,
            },
        };

        this.dispatch('pre-connect', { detail: { options }, prefix: 'autocomplete' });
        this.tomSelect = new TomSelect(select, options);
        this.dispatch('connect', { detail: { tomSelect: this.tomSelect, options }, prefix: 'autocomplete' });
    }

    disconnect() {
        this.tomSelect?.destroy();
        this.tomSelect = null;
    }
}
