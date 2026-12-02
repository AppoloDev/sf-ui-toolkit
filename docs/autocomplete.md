# Autocomplete

> A select with a search field for Symfony UX Autocomplete: a shadcn theme for Tom Select, and an `Autocomplete` component that hands a select written in Twig to the controller of the bundle.
<!-- category: Selection and pickers -->

## Installation

- card and field (for the examples)

## Usage

This recipe does not replace `symfony/ux-autocomplete`: it dresses it. The bundle brings the controller, the Ajax endpoint, the form types and the Tom Select package; the recipe brings a stylesheet, `assets/styles/autocomplete.css`, that gives what Tom Select draws the look of the shadcn fields (the tokens `--input`, `--ring`, `--popover`, `--accent`, light and dark), and an `Autocomplete` component for a select you write in Twig. The steps to do by hand are in "Set it up" below.

```twig
<twig:Autocomplete name="fruit" placeholder="Pick a fruit">
    <twig:Autocomplete:Option value="apple">
        Apple
    </twig:Autocomplete:Option>
    <twig:Autocomplete:Option value="banana">
        Banana
    </twig:Autocomplete:Option>
</twig:Autocomplete>
```

## Extending

### Set it up

`ux:install` copies the files and asks Composer for `symfony/ux-autocomplete`. Four things stay to do by hand:

1. Import `assets/styles/autocomplete.css` once, in your main CSS file or in the entry point:

```css
@import "./styles/autocomplete.css";
```

2. Turn off the stylesheet of the bundle, so the two do not fight: set it to `false` in the `autoimport` of `assets/controllers.json` (the bundle documents the same switch for Bootstrap 5).

```json
"autoimport": {
    "tom-select/dist/css/tom-select.default.css": false
}
```

3. Make sure the application loads the Tom Select package: with AssetMapper it comes with the bundle, otherwise run `php bin/console importmap:require tom-select`.
4. Import the dropdown module once, in `assets/app.js`, before Stimulus starts (see "Dropdown and clipping containers"):

```js
import './modules/autocomplete-dropdown.js';
```

5. Check that the theme tokens of the shadcn kit (`--input`, `--ring`, `--popover`, `--accent`, `--secondary`, `--border`, `--destructive`, `--radius`) are defined in your CSS, as the kit does in `kit.css`.

### Dropdown and clipping containers

Tom Select draws the dropdown inside the field, so a parent with `overflow: clip`, `hidden` or `auto` cuts it, whatever its `z-index`: the `Card` of this kit and of the shadcn kit, a `Table` wrapper, a scroll area. `assets/modules/autocomplete-dropdown.js` fixes it for every field of the bundle, form fields included, with no change to the fields: on the `autocomplete:pre-connect` event it sets the Tom Select option `dropdownParent` to `'body'`.

- The dropdown keeps the width of the field, follows it when the window or any container scrolls, and gets the `.dark` class of the field's ancestor when the dark mode is not set on `<html>`, so its theme tokens stay right.
- A field inside a `<dialog>` or a `[popover]` (`Dialog`, `Sheet`, `Drawer`, `Popover`) is left alone: those elements sit in the top layer, which no `z-index` can overtake, so a dropdown moved to `<body>` would stay hidden behind them.
- A field whose `options.dropdownParent` is already set by your own `autocomplete:pre-connect` listener is left alone too.
- `z-index` is `50`, like the overlays of the shadcn kit.

Remove any listener of your own that sets `dropdownParent` once the module is imported.

### Form fields

Nothing else is needed for a form field: `autocomplete: true` on an `EntityType` or a `ChoiceType`, and the fields of `#[AsEntityAutocompleteField]`, render a select with the controller of the bundle, which the stylesheet dresses (Ajax search included). The `Autocomplete` component is for a select you write in Twig.

### Texts

The texts of the dropdown are values of the controller: `noResultsFoundText`, `createOptionText` (`%placeholder%` is the typed text), `loadingMoreText` and `noMoreResultsText`. On a form field they are the options `no_results_found_text`, `no_more_results_text` and `loading_more_text` of the form type; on the component they are the props `noResultsText`, `createText`, `loadingMoreText` and `noMoreResultsText`.

### Configure Tom Select

The controller of the bundle sends an `autocomplete:pre-connect` event on the select before Tom Select starts: `event.detail.options` is the object given to Tom Select, change it or add plugins and callbacks. `autocomplete:connect` follows, with the `tomSelect` instance in `event.detail`.

```js
document.addEventListener('autocomplete:pre-connect', (event) => {
    event.detail.options.openOnFocus = false;
});
```

## Examples

### Default

A select with a search field. Typing filters the options.

<!-- height: 340 -->

```twig
<twig:Autocomplete name="fruit" placeholder="Pick a fruit">
    <twig:Autocomplete:Option value="apple">
        Apple
    </twig:Autocomplete:Option>
    <twig:Autocomplete:Option value="banana">
        Banana
    </twig:Autocomplete:Option>
    <twig:Autocomplete:Option value="cherry">
        Cherry
    </twig:Autocomplete:Option>
    <twig:Autocomplete:Option value="grape">
        Grape
    </twig:Autocomplete:Option>
    <twig:Autocomplete:Option value="mango">
        Mango
    </twig:Autocomplete:Option>
    <twig:Autocomplete:Option value="orange">
        Orange
    </twig:Autocomplete:Option>
</twig:Autocomplete>
```

### Clear Button

A single field has an empty first option, so the bundle adds its clear button, shown when the field is hovered or focused.

<!-- height: 340 -->

```twig
<twig:Autocomplete name="fruit" placeholder="Pick a fruit">
    <twig:Autocomplete:Option value="apple" selected>
        Apple
    </twig:Autocomplete:Option>
    <twig:Autocomplete:Option value="banana">
        Banana
    </twig:Autocomplete:Option>
</twig:Autocomplete>
```

### Selected Value

`selected` on an option picks it at first.

<!-- height: 340 -->

```twig
<twig:Autocomplete name="fruit" placeholder="Pick a fruit">
    <twig:Autocomplete:Option value="apple">
        Apple
    </twig:Autocomplete:Option>
    <twig:Autocomplete:Option value="banana">
        Banana
    </twig:Autocomplete:Option>
    <twig:Autocomplete:Option value="cherry" selected>
        Cherry
    </twig:Autocomplete:Option>
    <twig:Autocomplete:Option value="grape">
        Grape
    </twig:Autocomplete:Option>
    <twig:Autocomplete:Option value="mango">
        Mango
    </twig:Autocomplete:Option>
    <twig:Autocomplete:Option value="orange">
        Orange
    </twig:Autocomplete:Option>
</twig:Autocomplete>
```

### Multiple

`multiple` picks several values, shown as removable chips.

<!-- height: 340 -->

```twig
<twig:Autocomplete name="fruits" multiple placeholder="Pick fruits">
    <twig:Autocomplete:Option value="apple" selected>
        Apple
    </twig:Autocomplete:Option>
    <twig:Autocomplete:Option value="banana">
        Banana
    </twig:Autocomplete:Option>
    <twig:Autocomplete:Option value="cherry">
        Cherry
    </twig:Autocomplete:Option>
    <twig:Autocomplete:Option value="grape">
        Grape
    </twig:Autocomplete:Option>
    <twig:Autocomplete:Option value="mango" selected>
        Mango
    </twig:Autocomplete:Option>
    <twig:Autocomplete:Option value="orange">
        Orange
    </twig:Autocomplete:Option>
</twig:Autocomplete>
```

### Limited Selection

`maxItems` stops a multiple field at a number of values.

<!-- height: 340 -->

```twig
<twig:Autocomplete name="fruits" multiple :maxItems="2" placeholder="At most two">
    <twig:Autocomplete:Option value="apple">
        Apple
    </twig:Autocomplete:Option>
    <twig:Autocomplete:Option value="banana">
        Banana
    </twig:Autocomplete:Option>
    <twig:Autocomplete:Option value="cherry">
        Cherry
    </twig:Autocomplete:Option>
    <twig:Autocomplete:Option value="grape">
        Grape
    </twig:Autocomplete:Option>
    <twig:Autocomplete:Option value="mango">
        Mango
    </twig:Autocomplete:Option>
    <twig:Autocomplete:Option value="orange">
        Orange
    </twig:Autocomplete:Option>
</twig:Autocomplete>
```

### Create Values

`create` lets the visitor add a value that is not in the list. `createText` is the text of the row, `%placeholder%` being the typed text.

<!-- height: 340 -->

```twig
<twig:Autocomplete name="tags" multiple create createText="Add %placeholder%…" placeholder="Type to add">
    <twig:Autocomplete:Option value="apple">
        Apple
    </twig:Autocomplete:Option>
    <twig:Autocomplete:Option value="banana">
        Banana
    </twig:Autocomplete:Option>
    <twig:Autocomplete:Option value="cherry">
        Cherry
    </twig:Autocomplete:Option>
</twig:Autocomplete>
```

### Groups

`Autocomplete:Group` groups options under a title.

<!-- height: 380 -->

```twig
<twig:Autocomplete name="place" placeholder="Pick a country">
    <twig:Autocomplete:Group label="Europe">
        <twig:Autocomplete:Option value="fr">
            France
        </twig:Autocomplete:Option>
        <twig:Autocomplete:Option value="de">
            Germany
        </twig:Autocomplete:Option>
        <twig:Autocomplete:Option value="es">
            Spain
        </twig:Autocomplete:Option>
        <twig:Autocomplete:Option value="it">
            Italy
        </twig:Autocomplete:Option>
    </twig:Autocomplete:Group>
    <twig:Autocomplete:Group label="Others">
        <twig:Autocomplete:Option value="us">
            United States
        </twig:Autocomplete:Option>
        <twig:Autocomplete:Option value="jp">
            Japan
        </twig:Autocomplete:Option>
    </twig:Autocomplete:Group>
</twig:Autocomplete>
```

### In A Clipping Card

The card clips what overflows it. The dropdown is moved to the page, so it stays whole, and it follows the field when the page scrolls. This needs the module `assets/modules/autocomplete-dropdown.js`, which the previews load.

<!-- height: 400 -->

```twig
<twig:Card class="max-w-sm">
    <twig:Card:Content>
        <twig:Autocomplete name="fruit" placeholder="Pick a fruit">
            <twig:Autocomplete:Option value="apple">
                Apple
            </twig:Autocomplete:Option>
            <twig:Autocomplete:Option value="banana">
                Banana
            </twig:Autocomplete:Option>
            <twig:Autocomplete:Option value="cherry">
                Cherry
            </twig:Autocomplete:Option>
            <twig:Autocomplete:Option value="grape">
                Grape
            </twig:Autocomplete:Option>
            <twig:Autocomplete:Option value="mango">
                Mango
            </twig:Autocomplete:Option>
        </twig:Autocomplete>
    </twig:Card:Content>
</twig:Card>
```

### Invalid And Disabled

`invalid` draws the error state, `disabled` blocks the field.

<!-- height: 240 -->

```twig
<div class="grid gap-4">
    <twig:Autocomplete name="a" invalid placeholder="Required">
        <twig:Autocomplete:Option value="apple">
            Apple
        </twig:Autocomplete:Option>
        <twig:Autocomplete:Option value="banana">
            Banana
        </twig:Autocomplete:Option>
        <twig:Autocomplete:Option value="cherry">
            Cherry
        </twig:Autocomplete:Option>
    </twig:Autocomplete>
    <twig:Autocomplete name="b" disabled placeholder="Disabled">
        <twig:Autocomplete:Option value="apple">
            Apple
        </twig:Autocomplete:Option>
        <twig:Autocomplete:Option value="banana">
            Banana
        </twig:Autocomplete:Option>
        <twig:Autocomplete:Option value="cherry">
            Cherry
        </twig:Autocomplete:Option>
    </twig:Autocomplete>
</div>
```

### In A Field

With the `Field` component: a label, a description and an error.

<!-- height: 380 -->

```twig
<twig:Field>
    <twig:Field:Label for="fruit-field">
        Favorite fruit
    </twig:Field:Label>
    <twig:Autocomplete id="fruit-field" name="fruit" placeholder="Pick a fruit">
        <twig:Autocomplete:Option value="apple">
            Apple
        </twig:Autocomplete:Option>
        <twig:Autocomplete:Option value="banana">
            Banana
        </twig:Autocomplete:Option>
        <twig:Autocomplete:Option value="cherry">
            Cherry
        </twig:Autocomplete:Option>
        <twig:Autocomplete:Option value="grape">
            Grape
        </twig:Autocomplete:Option>
        <twig:Autocomplete:Option value="mango">
            Mango
        </twig:Autocomplete:Option>
        <twig:Autocomplete:Option value="orange">
            Orange
        </twig:Autocomplete:Option>
    </twig:Autocomplete>
    <twig:Field:Description>
        Used for the weekly basket.
    </twig:Field:Description>
</twig:Field>
```

### Translated Texts

<!-- height: 340 -->

```twig
<twig:Autocomplete
    name="fruit"
    placeholder="Choisir un fruit"
    noResultsText="Aucun résultat"
    create
    createText="Ajouter %placeholder%…"
    >
    <twig:Autocomplete:Option value="apple">
        Apple
    </twig:Autocomplete:Option>
    <twig:Autocomplete:Option value="banana">
        Banana
    </twig:Autocomplete:Option>
    <twig:Autocomplete:Option value="cherry">
        Cherry
    </twig:Autocomplete:Option>
</twig:Autocomplete>
```

## Accessibility

- The dropdown moved to `<body>` keeps the roles Tom Select gives it (`listbox`, `option`, `aria-controls` of the search input), so it stays tied to its field for assistive technologies.
- Tom Select keeps the native `<select>` in the page, hidden, so the value is submitted with the form. The previews of this page use a stand-in for the controller of the bundle, without Ajax.
- The search field is a real input in the tab order: arrows move in the list, Enter picks, Escape closes, Backspace removes the last chip of a multiple field.
- `invalid` also sets `aria-invalid` on the select.

## API

### `<twig:Autocomplete>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | `null` | The name of the field. `[]` is added for a multiple field. |
| `id` | `string, null` | `null` | The id of the field. |
| `multiple` | `bool` | `false` | Several values can be picked. |
| `placeholder` | `string` | `'Select…'` | The text shown while nothing is picked. |
| `disabled` | `bool` | `false` | Disables the field. |
| `invalid` | `bool` | `false` | Draws the field as invalid. |
| `create` | `bool` | `false` | The visitor can add a value that is not in the list. |
| `maxItems` | `int` | `0` | The most values a multiple field takes, 0 for no limit. |
| `url` | `string, null` | `null` | The address of an Ajax endpoint of the bundle (the `ux_autocomplete` route). |
| `minCharacters` | `int` | `3` | The number of characters typed before the first Ajax search. |
| `maxOptions` | `int` | `10` | The most options an Ajax search returns. |
| `noResultsText` | `string` | `'No results found'` | The text when nothing matches. |
| `createText` | `string` | `'Add %placeholder%…'` | The text of the row that adds a value, `%placeholder%` being the typed text. |
| `loadingMoreText` | `string` | `'Loading more results…'` | The text shown while an Ajax search loads more results. |
| `noMoreResultsText` | `string` | `'No more results'` | The text shown at the end of the Ajax results. |

| Block | Description |
| --- | --- |
| `default` | `Autocomplete:Option` and `Autocomplete:Group` elements. |

### `<twig:Autocomplete:Option>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | | The submitted value. |
| `selected` | `bool` | `false` | Picked at first. |
| `disabled` | `bool` | `false` | Cannot be picked. |

| Block | Description |
| --- | --- |
| `default` | The text of the option. |

### `<twig:Autocomplete:Group>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | | The title of the group. |

| Block | Description |
| --- | --- |
| `default` | `Autocomplete:Option` elements. |
