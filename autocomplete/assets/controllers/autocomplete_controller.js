import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static values = {
        create: { type: Boolean, default: false },
        clearable: { type: Boolean, default: false },
        maxItems: { type: Number, default: 0 },
        noResultsText: { type: String, default: 'No results' },
        createText: { type: String, default: 'Add "{input}"' },
    };

    async connect() {
        const { default: TomSelect } = await import('tom-select');

        if (!this.element.isConnected || this.tomSelect) {
            return;
        }

        const escape = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
        const plugins = [];
        if (this.element.multiple) {
            plugins.push('remove_button');
        }
        if (this.clearableValue) {
            plugins.push('clear_button');
        }

        const options = {
            plugins,
            create: this.createValue,
            allowEmptyOption: true,
            render: {
                no_results: () => `<div class="no-results">${escape(this.noResultsTextValue)}</div>`,
                option_create: (data) => `<div class="create">${escape(this.createTextValue).replace('{input}', escape(data.input))}</div>`,
            },
        };
        if (this.maxItemsValue > 0) {
            options.maxItems = this.maxItemsValue;
        }

        this.element.dispatchEvent(new CustomEvent('autocomplete:configure', { bubbles: true, detail: { options } }));
        this.tomSelect = new TomSelect(this.element, options);
        this.element.dispatchEvent(new CustomEvent('autocomplete:ready', { bubbles: true, detail: { tomSelect: this.tomSelect } }));
    }

    disconnect() {
        this.tomSelect?.destroy();
        this.tomSelect = null;
    }
}
