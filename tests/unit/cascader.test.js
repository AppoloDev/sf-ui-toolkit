import { afterEach, describe, expect, it } from 'vitest';
import Cascader from '../../cascader/assets/controllers/cascader_controller.js';
import { start, tick } from './helpers.js';

// Same markup as cascader/templates/components/Cascader.html.twig. A node is [value, label, children?, flags?].
const options = (nodes) => nodes.map(([value, label, children = [], flags = '']) => `<li data-value="${value}" data-label="${label}" ${flags}>${children.length ? `<ul>${options(children)}</ul>` : ''}</li>`).join('');

const TREE = [
    ['news', 'News', [['news-world', 'World'], ['news-local', 'Local']]],
    ['sport', 'Sport', [['football', 'Football'], ['tennis', 'Tennis'], ['golf', 'Golf', [], 'data-disabled']]],
    ['misc', 'Misc'],
];

function markup({ tree = TREE, selected = [], name = 'topic', inline = true, attrs = {} } = {}) {
    const values = {
        selected: JSON.stringify(selected),
        name,
        inline: String(inline),
        ...attrs,
    };
    const dataAttrs = Object.entries(values).map(([key, value]) => `data-cascader-${key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}-value='${value}'`).join(' ');

    return `<div data-controller="cascader" ${dataAttrs}${inline ? '' : ' data-state="closed"'}>
        <input type="search" data-cascader-target="search" data-action="input->cascader#search">
        <div data-cascader-target="columns"></div>
        <div data-cascader-target="footer"></div>
        <p data-cascader-target="status"></p>
        ${inline ? '' : '<button type="button" data-cascader-target="trigger"><span data-cascader-target="display"></span><span data-cascader-target="icon"></span></button>'}
        <ul hidden data-cascader-target="source">${options(tree)}</ul>
        <span data-cascader-target="inputs" hidden></span>
        <input type="text" data-cascader-target="validity">
    </div>`;
}

let mounted;
async function mount(config = {}, { narrow = false } = {}) {
    mounted = await start(markup(config), 'cascader', Cascader, { narrow });
    if (!config.inline && false === config.inline) {
        mounted.element.dataset.state = 'open';
        mounted.controller.opened();
    }

    return mounted;
}

afterEach(() => mounted?.stop());

const row = (value) => document.querySelector(`[data-cascader-target=columns] [data-value="${value}"]`);
const rows = () => [...document.querySelectorAll('[data-cascader-target=columns] [role=option]')].map((r) => r.dataset.value);
const lists = () => document.querySelectorAll('[data-cascader-target=columns] [role=listbox]');
const hidden = () => [...document.querySelectorAll('[data-cascader-target=inputs] input')].map((i) => [i.name, i.value]);
const changes = (element) => {
    const calls = [];
    element.addEventListener('cascader:change', (event) => calls.push(event.detail.values));

    return calls;
};

describe('reading the markup', () => {
    it('builds the tree from the nested list, with labels, disabled and lazy flags', async () => {
        const { controller } = await mount();
        const sport = controller.options.find((node) => 'sport' === node.value);

        expect(controller.options.map((node) => node.label)).toEqual(['News', 'Sport', 'Misc']);
        expect(sport.children.map((node) => node.value)).toEqual(['football', 'tennis', 'golf']);
        expect(sport.children.find((node) => 'golf' === node.value).disabled).toBe(true);
        expect(controller.index.get('tennis').path.map((node) => node.label)).toEqual(['Sport', 'Tennis']);
    });

    it('builds the tree from a flat list of items with a parent', async () => {
        const { controller } = await mount({ tree: [], attrs: { items: JSON.stringify([{ value: 'a', label: 'A' }, { value: 'b', label: 'B', parent: 'a' }]) } });

        expect(controller.options).toHaveLength(1);
        expect(controller.options[0].children[0].value).toBe('b');
    });
});

describe('initial value', () => {
    it('shows the path of the chosen value and writes the hidden input', async () => {
        await mount({ selected: ['tennis'], inline: false });

        expect(document.querySelector('[data-cascader-target=display]').textContent).toBe('Sport / Tennis');
        expect(hidden()).toEqual([['topic', 'tennis']]);
    });

    it('shows the placeholder when nothing is chosen', async () => {
        await mount({ inline: false, attrs: { placeholder: 'Pick one' } });

        expect(document.querySelector('[data-cascader-target=display]').textContent).toBe('Pick one');
        expect(hidden()).toEqual([]);
    });

    it('ignores a value that is not in the tree', async () => {
        const { controller } = await mount({ selected: ['nope', 'tennis'] });

        expect([...controller.chosen]).toEqual(['tennis']);
    });

    it('marks the validity field so a required cascader can be validated', async () => {
        await mount({ selected: ['tennis'] });

        expect(document.querySelector('[data-cascader-target=validity]').value).toBe('1');
    });
});

describe('columns', () => {
    it('lists the first level, then opens the children of the clicked branch', async () => {
        await mount();

        expect(rows()).toEqual(['news', 'sport', 'misc']);
        row('sport').click();
        await tick();

        expect(lists()).toHaveLength(2);
        expect(rows()).toEqual(['news', 'sport', 'misc', 'football', 'tennis', 'golf']);
        expect(row('sport').getAttribute('aria-expanded')).toBe('true');
    });

    it('chooses a leaf, writes the input and fires cascader:change', async () => {
        const { element } = await mount();
        const calls = changes(element);

        row('sport').click();
        await tick();
        row('tennis').click();

        expect(calls).toEqual([['tennis']]);
        expect(hidden()).toEqual([['topic', 'tennis']]);
    });

    it('does not choose a branch when selectable is leaf', async () => {
        const { controller } = await mount();

        row('sport').click();

        expect([...controller.chosen]).toEqual([]);
    });

    it('does not choose a disabled leaf', async () => {
        const { controller } = await mount();

        row('sport').click();
        await tick();
        row('golf').click();

        expect([...controller.chosen]).toEqual([]);
        expect(row('golf').getAttribute('aria-disabled')).toBe('true');
    });
});

describe('selectable any', () => {
    it('chooses the branch on click', async () => {
        const { controller } = await mount({ attrs: { selectable: 'any' } });

        row('sport').click();

        expect([...controller.chosen]).toEqual(['sport']);
    });

    // Found in the visual review: with columns on a narrow screen the mode falls back to drill-down, where hover and
    // the right arrow do not exist, so a branch that can be chosen can no longer be opened by a tap. This is the
    // wanted behavior (the row that chooses the branch is tested in the next block).
    it('lets a tap open a selectable branch in drill-down mode', async () => {
        const { controller } = await mount({ inline: false, attrs: { selectable: 'any' } }, { narrow: true });
        controller.render();

        row('sport').click();
        await tick();

        expect(rows()).toContain('tennis');
        expect(rows()).not.toContain('news');
    });
});

describe('drill-down with branches that can be chosen', () => {
    const anyDrill = { inline: false, attrs: { selectable: 'any' } };
    const selectRow = () => document.querySelector('[data-cascader-target=columns] [data-select]');

    it('opens a branch on tap and offers a row to choose it at the top of its level', async () => {
        await mount(anyDrill, { narrow: true });

        row('sport').click();
        await tick();

        expect(selectRow().textContent).toContain('Select Sport');
        expect(rows()).toEqual(['sport', 'football', 'tennis', 'golf']);
    });

    it('chooses the branch from that row, and not by tapping the branch', async () => {
        const { controller, element } = await mount(anyDrill, { narrow: true });
        const calls = changes(element);

        row('sport').click();
        await tick();
        expect([...controller.chosen]).toEqual([]);
        selectRow().click();

        expect([...controller.chosen]).toEqual(['sport']);
        expect(calls).toEqual([['sport']]);
    });

    it('lets a leaf be chosen as usual once inside', async () => {
        const { controller } = await mount(anyDrill, { narrow: true });

        row('sport').click();
        await tick();
        row('tennis').click();

        expect([...controller.chosen]).toEqual(['tennis']);
    });

    it('has no such row when branches cannot be chosen', async () => {
        await mount({ inline: false }, { narrow: true });

        row('sport').click();
        await tick();

        expect(selectRow()).toBeNull();
    });

    it('chooses with Enter on that row', async () => {
        const { controller } = await mount(anyDrill, { narrow: true });

        row('sport').click();
        await tick();
        selectRow().focus();
        controller.panelKey(new KeyboardEvent('keydown', { key: 'Enter' }));

        expect([...controller.chosen]).toEqual(['sport']);
    });

    it('with cascade, opens on tap and toggles every leaf from the row at the top', async () => {
        const { controller } = await mount({ inline: false, attrs: { multiple: true, cascade: true } }, { narrow: true });

        row('sport').click();
        await tick();
        expect([...controller.chosen]).toEqual([]);
        selectRow().click();
        expect([...controller.chosen].sort()).toEqual(['football', 'tennis']);
        expect(selectRow().getAttribute('aria-checked')).toBe('true');
        selectRow().click();
        expect([...controller.chosen]).toEqual([]);
    });

    it('still chooses the branch on click in columns (wide screens)', async () => {
        const { controller } = await mount({ inline: false, attrs: { selectable: 'any' } });

        row('sport').click();

        expect([...controller.chosen]).toEqual(['sport']);
        expect(selectRow()).toBeNull();
    });
});

describe('drill-down', () => {
    it('shows one level at a time, with a back button once inside', async () => {
        await mount({ inline: false }, { narrow: true });

        expect(rows()).toEqual(['news', 'sport', 'misc']);
        row('sport').click();
        await tick();

        expect(lists()).toHaveLength(1);
        expect(rows()).toEqual(['football', 'tennis', 'golf']);
        expect(document.querySelector('[data-cascader-target=columns] button').textContent).toContain('Back');
    });

    it('goes back to the parent level', async () => {
        await mount({ inline: false }, { narrow: true });

        row('sport').click();
        await tick();
        document.querySelector('[data-cascader-target=columns] button').click();
        await tick();

        expect(rows()).toEqual(['news', 'sport', 'misc']);
    });
});

describe('multiple', () => {
    const multiple = { attrs: { multiple: true } };

    it('toggles values and writes one hidden input per value with a [] name', async () => {
        const { element } = await mount(multiple);
        const calls = changes(element);

        row('misc').click();
        row('news').click();
        await tick();
        row('news-world').click();
        row('misc').click();

        expect(calls.at(-1)).toEqual(['news-world']);
        expect(hidden()).toEqual([['topic[]', 'news-world']]);
    });

    it('stops adding values at max', async () => {
        const { controller } = await mount({ attrs: { multiple: true, max: 1 } });

        row('news').click();
        await tick();
        row('news-world').click();
        row('news-local').click();

        expect([...controller.chosen]).toEqual(['news-world']);
    });

    it('shows a count once several values are chosen', async () => {
        await mount({ selected: ['news-world', 'news-local'], inline: false, attrs: { multiple: true } });

        expect(document.querySelector('[data-cascader-target=display]').textContent).toBe('2 selected');
    });
});

describe('cascade', () => {
    const cascade = { attrs: { multiple: true, cascade: true } };

    it('chooses every enabled leaf of a branch, skipping the disabled ones', async () => {
        const { controller } = await mount(cascade);

        row('sport').click();

        expect([...controller.chosen].sort()).toEqual(['football', 'tennis']);
        expect(row('sport').getAttribute('aria-checked')).toBe('true');
    });

    it('shows a mixed state when only some leaves are chosen, and clears them on a second click', async () => {
        const { controller } = await mount({ ...cascade, selected: ['news-world'] });

        expect(row('news').getAttribute('aria-checked')).toBe('mixed');
        row('news').click();
        expect([...controller.chosen].sort()).toEqual(['news-local', 'news-world']);
        row('news').click();
        expect([...controller.chosen]).toEqual([]);
    });
});

describe('search', () => {
    it('lists the leaves whose path matches, as flat paths', async () => {
        await mount();
        const search = document.querySelector('[data-cascader-target=search]');

        search.value = 'ten';
        search.dispatchEvent(new Event('input', { bubbles: true }));

        expect(rows()).toEqual(['tennis']);
        expect(row('tennis').textContent).toContain('Sport / Tennis');
    });

    it('says so when nothing matches', async () => {
        await mount();
        const search = document.querySelector('[data-cascader-target=search]');

        search.value = 'zzz';
        search.dispatchEvent(new Event('input', { bubbles: true }));

        expect(rows()).toEqual([]);
        expect(document.querySelector('[data-cascader-target=status]').textContent).toBe('No results.');
    });
});

describe('set from outside', () => {
    it('follows a change of data-cascader-selected-value (controlled state)', async () => {
        const { element, controller } = await mount({ inline: false });

        element.setAttribute('data-cascader-selected-value', JSON.stringify(['tennis']));
        await tick();

        expect([...controller.chosen]).toEqual(['tennis']);
        expect(document.querySelector('[data-cascader-target=display]').textContent).toBe('Sport / Tennis');
    });

    it('can be found by the exact selector the docs use, even next to the popover controller', () => {
        // The Controlled State example looked for [data-controller="cascader"]; the real element is "popover cascader".
        document.body.innerHTML = '<div data-controller="popover cascader"></div>';

        expect(document.querySelector('[data-controller~="cascader"]')).not.toBeNull();
        expect(document.querySelector('[data-controller="cascader"]')).toBeNull();
    });

    it('clear() empties the value and notifies', async () => {
        const { element, controller } = await mount({ selected: ['tennis'] });
        const calls = changes(element);

        controller.clear();

        expect(calls).toEqual([[]]);
        expect(hidden()).toEqual([]);
    });

    it('setValue() chooses the value of the action parameter and ignores unknown ones', async () => {
        const { controller } = await mount();

        controller.setValue({ params: { value: 'tennis' } });
        expect([...controller.chosen]).toEqual(['tennis']);
        controller.setValue({ params: { value: 'nope' } });
        expect([...controller.chosen]).toEqual([]);
    });
});

describe('keyboard', () => {
    const press = (key) => {
        const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true });
        document.activeElement.dispatchEvent(event);
    };

    it('opens a branch with the right arrow and goes back with the left arrow', async () => {
        const { controller } = await mount();

        row('sport').focus();
        controller.panelKey(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
        await tick();
        expect(rows()).toContain('tennis');

        document.activeElement.closest('[role=option]');
        controller.panelKey(new KeyboardEvent('keydown', { key: 'ArrowLeft' }));
        await tick();
        expect(rows()).not.toContain('tennis');
    });

    it('chooses the focused leaf with Enter', async () => {
        const { controller } = await mount();

        row('misc').focus();
        controller.panelKey(new KeyboardEvent('keydown', { key: 'Enter' }));

        expect([...controller.chosen]).toEqual(['misc']);
    });

    it('moves down and up inside a level', async () => {
        const { controller } = await mount();

        row('news').focus();
        controller.panelKey(new KeyboardEvent('keydown', { key: 'ArrowDown' }));
        expect(document.activeElement).toBe(row('sport'));
        controller.panelKey(new KeyboardEvent('keydown', { key: 'ArrowUp' }));
        expect(document.activeElement).toBe(row('news'));
    });
});

describe('lazy branches', () => {
    it('asks for the children through cascader:load and shows them', async () => {
        const { element, controller } = await mount({ tree: [['remote', 'Remote', [], 'data-lazy']] });
        element.addEventListener('cascader:load', (event) => event.detail.resolve([{ value: 'r1', label: 'First' }]));

        row('remote').click();
        await tick(10);

        expect(rows()).toContain('r1');
        expect(controller.index.get('r1').path.map((node) => node.label)).toEqual(['Remote', 'First']);
    });
});

describe('pointing at a branch', () => {
    it('does not redraw the columns when its children are already shown', async () => {
        await mount();
        const sport = row('sport');
        sport.dispatchEvent(new MouseEvent('mouseenter'));
        await tick(10);
        const shown = row('sport');

        // The browser sends mouseenter again to the row that replaced the old one under a still pointer.
        shown.dispatchEvent(new MouseEvent('mouseenter'));
        await tick(10);

        expect(row('sport')).toBe(shown);
    });
});
