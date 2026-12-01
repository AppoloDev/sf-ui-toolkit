---
name: sf-ui-toolkit-recipe
description: Add or change a component or block of the sf-ui-toolkit kit (recipe, docs page, README row, commit, CI). Use for any "add X component", "add X block" or "fix the docs" request in this repository.
---

# Working on the sf-ui-toolkit kit

The committed rules are in `CLAUDE.md` (language, commits, kit structure, documentation, translatable texts). The scripts below live next to this file and are run from the repository root.

## Add a component

1. **Check the official kit.** Make sure the shadcn kit of Symfony UX Toolkit (https://ux.symfony.com/toolkit/kits/shadcn) does not already provide it: this kit only holds what shadcn lacks.
2. **Manifest:** `python3 .claude/skills/sf-ui-toolkit-recipe/scripts/new-recipe.py <slug> <Name> "<description>" [--assets] [--icons] [--npm name@version]`.
3. **Template:** `<slug>/templates/components/<Name>.html.twig` (sub-components in `<Name>/<Part>.html.twig`, used as `<twig:Name:Part>`). Start with a `{# ... #}` comment listing props and slots. Use `{%- props a = 1, b -%}`, `attributes.render('class')` for the extra class and `{{ attributes }}` on the root. Texts are props with English defaults; icons are `<twig:ux:icon name="lucide:...">`.
4. **Stimulus controller** (only if needed): `<slug>/assets/controllers/<slug_with_underscores>_controller.js`. Texts come from Stimulus values, `{count}`-style placeholders are replaced in JS; dispatch events with `this.dispatch(...)`; load npm packages with a lazy `import()`.
5. **Docs:** `docs/<slug>.md` with `# Title`, `> description`, a `<!-- category: ... -->` line (components only: Text and number inputs, Selection and pickers, Interactive controls, Date and time, Buttons and actions, Navigation, Feedback and status, Data and lists, Media, Effects and animation, Layout, Chat and AI or Developer tools; a new group goes in `CATEGORIES` of `BuildDocsCommand.php` and of `scripts/readme-row.py`), an optional `## Installation` (bullets: the shadcn recipes the component needs), `## Usage` (one ```twig block), `## Examples` (one `###` + one ```twig block each, use the shadcn kit components for controls (`<twig:Button>`, `<twig:Input>`, `<twig:Label>`, `<twig:Switch>`, `<twig:NativeSelect>`, `<twig:Checkbox>`, `<twig:Textarea>`; `as="a"` for links), they are available in the docs build; a forced width needs `!` (`class="w-56!"`); `<!-- height: N -->` for tall examples, `<!-- autoscroll -->` to make the preview scroll by itself inside a fixed-height frame (give it a `<!-- height: N -->` too), for sticky behaviour), `## Accessibility` (bullets) and `## API` (`### \`<twig:Name>\`` + `| Prop | Type | Default | Description |` table, no `|` inside cells), followed by a `| Block | Description |` table listing every slot of the component (`default` and each named block).
6. **README row:** `python3 .claude/skills/sf-ui-toolkit-recipe/scripts/readme-row.py <slug> "<description>"`.
7. **Ship:** `.claude/skills/sf-ui-toolkit-recipe/scripts/ship.sh "Add <Name> component"` commits as the repository owner, pushes `main` and waits for the docs build. Fix and push again if it fails: the docs build in CI is the check.
8. **Report:** what was added, what differs from what was expected, what was not verified.

## Complete an official component

If the shadcn kit has the component but lacks a feature (rows that expand in `Table`, for example), the recipe ships only the new sub-components (`<slug>/templates/components/<Name>/<Part>.html.twig`) and, when needed, a Stimulus controller. A user puts `data-controller` on the official component, which passes attributes through, so the official file is never overridden. The docs page lists the official recipe under `## Installation`; the build adds the official README examples to it. Describe Stimulus values, actions and events in `## Usage`, since `## API` only reads `Prop` and `Block` tables. Examples that need no new file go in `docs/symfony-ux/<component>.md`.

## Add a block

Same as a component, plus `--block` on `readme-row.py`, and `"type": "block"` in the manifest (the docs read the kind from it, there is no marker in the page). Blocks are layout only: actions are slots, data comes from props, so the recipes do not depend on shadcn components (only their docs examples use them).

Templates merge classes with `attributes.defaults({class: (...)|tailwind_classes})` and use `html_cva(base:, variants:)` with `style.apply({...})|tailwind_classes` for variants, like the shadcn kit; add `twig/extra-bundle`, `twig/html-extra:^3.24.0` and `tales-from-a-dev/twig-tailwind-extra:^1.3.0` to `dependencies.composer`. Use `%COMPONENTS_DIR%/` and `%CONTROLLERS_DIR%/` in `copy-files` (`"templates/components/": "%COMPONENTS_DIR%/"`). Npm packages go in `dependencies.npm`, other recipes in `dependencies.recipe`.

## Component with JavaScript packages

Pin them with `--npm @scope/pkg@x.y.z`; the docs build adds them to the preview import map and prints the `importmap:require` command. Document the extension points (event, subclassable controller through a `controller` prop) in an `## Extending` section; labeled fences (```` ```js Vanilla ````, ```` ```js Stimulus ````) become tabs.

The model is `rich-text-editor`, which depends on TipTap (`@tiptap/core` and `@tiptap/starter-kit`, pinned in its manifest): the controller loads TipTap with a lazy `import()`, and `docs/rich-text-editor.md` shows how to add TipTap extensions and tools either with the `rich-text-editor:configure` event or by subclassing the controller. Any new dependency of that kind is named in the recipe's docs and manifest only.

## Change the docs site

`docs-site/` is a Symfony app: `src/Command/BuildDocsCommand.php` parses the Markdown, `templates/` renders it, `assets/docs.js` handles tabs, copy, widths and the theme switch. Twig 3 rules apply (no `for ... if`, use `|filter`). After the deploy, check https://appolodev.github.io/sf-ui-toolkit/<slug>.html and `preview/<slug>-<n>.html` (a minute after the push the cache can still serve the old page).

## Docs examples

- `<!-- height: N -->` sets the minimum height of a preview; the frame then grows with its content.
- `<!-- autoscroll -->` (with a `height`) makes the preview a frame of that fixed height whose page scrolls by itself: down, pause, up, pause, in a loop, until the first wheel, key or touch. Use it for sticky behaviour (a sticky bar, a sticky header). The example must be taller than the frame, otherwise there is nothing to scroll.
- Examples are written one tag per line, nested, without `{% for %}` loops, with the components of the shadcn kit and of this kit (`Field`, `Input`, `NativeSelect`, `Table`, `Badge`, `Button`, `Empty`, `Card`, `Heading`, `Text`) and never a hand-made `<div class>` that imitates one. After generating examples with a script, re-indent them (one level per open tag) and read one.
- A page that needs other recipes of this kit lists them in `## Installation` as ``- `slug` of this kit``; a block lists the official recipes it composes (card, table, button, empty...).
- Every example is a real render: after a push, read the Docs workflow log (`gh run view <id> --log | grep -i "not rendered\|\[critical"`). `not rendered` means an unclosed tag, `critical` a Twig error with its line.

## Docs site internals

- `app:build-docs` reads `docs/*.md` and each `<slug>/manifest.json`; a page of a block recipe needs `"type": "block"` in the manifest, otherwise the build asks for a category.
- The stylesheets of the recipes (`<slug>/assets/styles/*.css`) are appended to the Tailwind block of every preview, after `kit.css`, so plain CSS using the shadcn variables (`--input`, `--ring`, `--popover`, `--accent`, `--border`, `--radius`...) renders as in an application.
- Controllers of the recipes are registered by `controllers.js`, named after the file (`foo_bar_controller.js` is `foo-bar`). A controller that belongs to a bundle outside the kit (for example `symfony--ux-autocomplete--autocomplete`) gets a stand-in in `docs-site/shims/<identifier>_controller.js`: it is registered the same way, used by the previews only and never shipped by a recipe. Say so in the docs page.
- npm packages declared in `dependencies.npm` go to the preview import map (esm.sh).
- The docs site has no `app.request`, no Symfony form extension and no translator: a template that calls `form_start()` compiles thanks to the stand-ins of `docs-site/src/Twig/FormStubExtension.php`; a template that reads `app` must guard it (`app is defined and app.request is not null`).

## Design rules of the components

- **One gutter.** A block that draws several zones inside a card (toolbar, results, footer) defines one custom property on the card (`--listing-page-gutter`, 1rem then 1.5rem from `md`) that every zone reads, and styles the first and last cells of a table from the outside (`[&_th:first-child]:ps-(--gutter)`) instead of changing the shadcn Table.
- **No class built by concatenation.** Tailwind scans the source: a class that is assembled (`'max-w-' ~ size`) is never generated in an application. Use a map of complete class names (`{sm: 'max-w-sm', ...}`).
- **Typography.** Titles and muted descriptions of the blocks use `Heading` and `Text:Muted` (recipe `typography`), not a hand-written `<h2 class>` or `<p class="text-sm text-muted-foreground">`. A badge, a label inside a control or a layout paragraph does not need them.
- **Pass the label as a prop with an English default**, and let the application translate: `submitLabel`, `resetLabel`, `sortLabel` (`'Sort by {name}'`, `{name}` replaced by the text of the slot), `%placeholder%`-style placeholders only when the bundle that reads the text defines them.
- **Application-specific logic stays out.** A recipe never reads the session, a pagination bundle or a permission; it takes props and slots, and an application writes a thin wrapper that binds them (flash messages: `Flashes` with a `messages` prop; a form: `FormPage` with a `form` view, a `delete` slot filled by the page when it applies). Optional access to the request (`app.request`) is allowed when it falls back to a plain result without it (`Table:SortHead` builds `?sort=...&direction=...`).
- **Compute, do not make the page compute.** When a component can deduce a state from the request (the sorted column, the next direction), it does: `field` + the current `sort` and `direction`; the explicit `href` stays available to force an address.
- **Layout components follow the layout.** A sticky bar in a flex column goes to the bottom of a short page (`mt-auto` after a spacer), a card variant docks into the card; check both a short and a long page.
- **Styling a library that draws its own DOM** (Tom Select, a calendar): ship a stylesheet in `assets/styles/` (copied with `"assets/styles/": "assets/styles/"`), written in plain CSS with the shadcn variables so it works without a Tailwind build, light and dark; list in the docs page, under `## Extending`, the steps the application does by hand (import the file, switch off the library's default CSS, import maps).
- **Use the bundle's controller rather than writing another one.** When Symfony UX already ships the behavior (`symfony/ux-autocomplete`, charts, maps), the recipe adds the theme and a thin Twig component that fills the bundle's Stimulus values, and the docs page names the values and events of the bundle (read its `controller.ts` first, do not guess attribute names).

## Rules that bite

- A Twig component attribute given as `class="{{ x|tailwind_classes }}"` receives an object and fails ("Invalid value type for attribute class"): add `~ ''`.
- Two elements that both need a captured slot: capture it once (`{% set label %}{% block content %}{% endblock %}{% endset %}`), a block name can appear only once per template.
- Passed `class` is appended to the defaults of `attributes.defaults({class: ...})`; passed `style` replaces them.
- Official shadcn templates are never edited; an override of one (`card`, `alert`, `badge`) ships its own copy and says in the docs that the official recipe must be installed first.
- `ship.sh` waits for the first workflow it finds: also wait for the Docs run of the commit before judging it, and check its log.
- A new docs page fails the build if its category is not in `CATEGORIES` (components) or its manifest is not `"type": "block"` (blocks).
- Browsers cache `docs.js`, `controllers.js`, each controller file and the preview pages: fetch them with `{cache: 'reload'}` (and add a query string) before testing a fresh deploy.
- Preview iframes are lazy and heavy: test with a few at a time, scrolling each into view, and never keep many open (ERR_INSUFFICIENT_RESOURCES).
- Set `git config user.email` of the owner before committing by hand: `ship.sh` already does.


- When an example combines the component with another piece, use the component for that piece (official shadcn one, or one from this kit) instead of rebuilding it with raw HTML: `Empty` for empty states, `Card`, `Item`, `Badge`, `Button`, `Field`, `Collapsible`, `Tabs`, `Progress`, `Frame`, `IconTile`, `Kbd`, `Avatar`. Check the shadcn kit and this kit before writing a `<div class="...">` that looks like one of them; raw HTML stays for what no component covers (a one-off layout, a status dot).
- `ship.sh` runs `git add -A`: finish or stash (`git stash push -u -- <paths>`) any unfinished recipe before shipping another one.
- The browser caches `controllers.js`: when testing a controller after a deploy, `fetch(url, {cache: 'reload'})` it and reload.

- Reuse the shadcn kit before writing UI mechanics: panels are `Popover` (trigger attributes via `{{ ...popover_trigger_attrs }}`, open state through `data-state` and `data-popover-open-value` on the root), searchable lists `Combobox`/`Command`, buttons `Button`, fields `Field`/`Input`. Our controller then only holds the logic of the component and runs next to the popover controller (`data-controller="cascader"` is appended to `popover`). A recipe cannot list another kit's recipe in `dependencies.recipe` (the installer throws): list the required shadcn components in an `## Installation` section of the docs page, one bullet per recipe (`- popover`): the docs site turns it into the `ux:install ... --kit=shadcn` command of the Installation block (Automatic and Manual tabs), and everything the component needs to work (shadcn components, Composer, npm) belongs there. `Cascader` is the model.

- Lists of entries (options, items, tools, swatches) are never an array prop: they are child components (`<twig:Cascader:Option value="..." label="...">`, nested for hierarchies). A child is an anonymous template that only renders markup (`<li data-value data-label>`, hidden under the parent), and the Stimulus controller reads that markup. Content goes in the child's slot, so Twig loops and rich content work. `Cascader` is the model.

- One commit per component, short imperative English message, push every time.
- Commits and pull requests carry no co-author or generated-by line; the author is the repository owner.
- Everything in English; the README is for end users only, contributor details go in `CONTRIBUTING.md`.
- No hardcoded visible or spoken text: every one is a prop with an English default. No generic `labels` array prop.
- `null` attributes break Symfony UX Icons: pass `false`.
- A `{% block %}` cannot sit inside a `{% if %}` or inside a `<twig:Component>` body of an anonymous component (the build fails with "Unexpected endblock"): capture it first with `{% set x %}{% block b %}{% endblock %}{% endset %}`, then choose what to print.
- After a docs-site change, the browser may keep the old `docs.js`: force-reload before judging a preview.
