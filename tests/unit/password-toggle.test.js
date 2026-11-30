import { afterEach, describe, expect, it } from 'vitest';
import PasswordToggle from '../../password-toggle/assets/controllers/password_toggle_controller.js';
import { start } from './helpers.js';

// Same attributes as password-toggle/templates/components/PasswordToggle.html.twig puts on the button.
const button = ({ show = 'Show password', hide = 'Hide password', target = '', id = '' } = {}) =>
    `<button type="button" ${id ? `id="${id}"` : ''} data-controller="password-toggle" data-action="click->password-toggle#toggle" data-slot="password-toggle"
        data-show-label="${show}" data-hide-label="${hide}" aria-label="${show}" aria-pressed="false"${target ? ` data-target="${target}"` : ''}></button>`;

const group = (field, toggle) => `<div data-slot="input-group">${field}<div data-slot="input-group-addon">${toggle}</div></div>`;

let mounted;
async function mount(html) {
    mounted = await start(html, 'password-toggle', PasswordToggle);

    return mounted;
}
afterEach(() => mounted?.stop());

const click = (selector) => document.querySelector(selector).click();

describe('inside an input group', () => {
    const html = group('<input id="pw" type="password" value="s3cret">', button({ id: 't' }));

    it('reveals the password, and hides it again on the second click', async () => {
        await mount(html);
        const field = document.getElementById('pw');

        click('#t');
        expect(field.type).toBe('text');
        click('#t');
        expect(field.type).toBe('password');
    });

    it('keeps what was typed', async () => {
        await mount(html);

        click('#t');

        expect(document.getElementById('pw').value).toBe('s3cret');
    });

    it('updates aria-pressed and the accessible name with the state', async () => {
        await mount(html);
        const toggle = document.getElementById('t');

        expect([toggle.getAttribute('aria-pressed'), toggle.getAttribute('aria-label')]).toEqual(['false', 'Show password']);
        click('#t');
        expect([toggle.getAttribute('aria-pressed'), toggle.getAttribute('aria-label')]).toEqual(['true', 'Hide password']);
        click('#t');
        expect([toggle.getAttribute('aria-pressed'), toggle.getAttribute('aria-label')]).toEqual(['false', 'Show password']);
    });

    it('puts the focus back in the field, so typing can go on', async () => {
        await mount(html);

        click('#t');

        expect(document.activeElement).toBe(document.getElementById('pw'));
    });

    it('uses the custom labels', async () => {
        await mount(group('<input id="pw" type="password">', button({ id: 't', show: 'Afficher', hide: 'Masquer' })));
        const toggle = document.getElementById('t');

        click('#t');
        expect(toggle.getAttribute('aria-label')).toBe('Masquer');
        click('#t');
        expect(toggle.getAttribute('aria-label')).toBe('Afficher');
    });
});

describe('which field it acts on', () => {
    it('acts only on the field of its own group when several are on the page', async () => {
        await mount(`${group('<input id="a" type="password">', button({ id: 'ta' }))}${group('<input id="b" type="password">', button({ id: 'tb' }))}`);

        click('#tb');

        expect(document.getElementById('a').type).toBe('password');
        expect(document.getElementById('b').type).toBe('text');
    });

    it('falls back to the field in the parent element without an input group', async () => {
        await mount(`<div><input id="pw" type="password">${button({ id: 't' })}</div>`);

        click('#t');

        expect(document.getElementById('pw').type).toBe('text');
    });

    it('acts on the field of data-target, wherever the button is', async () => {
        await mount(`<input id="far" type="password"><p>${button({ id: 't', target: '#far' })}</p>`);

        click('#t');

        expect(document.getElementById('far').type).toBe('text');
    });

    it('does nothing when the target is not found', async () => {
        await mount(`<input id="pw" type="password"><p>${button({ id: 't', target: '#missing' })}</p>`);
        const toggle = document.getElementById('t');

        click('#t');

        expect(document.getElementById('pw').type).toBe('password');
        expect([toggle.getAttribute('aria-pressed'), toggle.getAttribute('aria-label')]).toEqual(['false', 'Show password']);
    });

    it('does nothing when the group has no text or password field', async () => {
        await mount(group('<input id="mail" type="email">', button({ id: 't' })));
        const toggle = document.getElementById('t');

        click('#t');

        expect(document.getElementById('mail').type).toBe('email');
        expect(toggle.getAttribute('aria-pressed')).toBe('false');
    });
});
