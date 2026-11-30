import { Controller } from '@hotwired/stimulus';

const TEMPLATE_ID = 'confirm-dialog-template';
const DIALOG_ID = 'alert-dialog-confirm';

/**
 * Opens the shared confirmation dialog (see ConfirmDialog) for the element it is on: any element, a Button or
 * a DropdownMenu item. The dialog is cloned from its <template> into <body> the first time, then reused.
 *
 * @value title, text, url, destructive
 */
export default class extends Controller {
    static values = { title: String, text: String, url: String, destructive: Boolean };

    open() {
        let dialog = document.getElementById(DIALOG_ID);
        if (!dialog) {
            const template = document.getElementById(TEMPLATE_ID);
            if (!template) {
                console.error('confirm-dialog-trigger: put <twig:ConfirmDialog /> in the layout.');
                return;
            }
            document.body.appendChild(template.content.cloneNode(true));
            dialog = document.getElementById(DIALOG_ID);
        }

        const part = (name) => dialog.querySelector(`[data-confirm-part="${name}"]`);
        part('title').textContent = this.titleValue;
        part('description').textContent = this.textValue;
        part('form').action = this.urlValue;
        // One dialog serves every confirmation, so the standard and destructive buttons are both rendered and
        // switched here. An inline style is used rather than the `hidden` class because the Button merges its
        // classes (`inline-flex` is always there) and the order of that merge does not guarantee that `hidden` wins.
        part('standard').style.display = this.destructiveValue ? 'none' : '';
        part('destructive').style.display = this.destructiveValue ? '' : 'none';

        // The official alert-dialog controller opens it. Its identifier is read from the markup, so it is still
        // found when the Toolkit is configured with a subdirectory (`ui--alert-dialog`).
        const root = dialog.closest('[data-controller]');
        const identifier = (root?.getAttribute('data-controller') ?? '').split(/\s+/).find((name) => name.endsWith('alert-dialog'));
        const controller = identifier ? this.application.getControllerForElementAndIdentifier(root, identifier) : null;
        if (controller) controller.open();
        else dialog.showModal();
    }
}
