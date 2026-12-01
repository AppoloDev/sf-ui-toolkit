# Autocomplete

> A select with a search field built on Tom Select, with a shadcn theme that also styles the fields of Symfony UX Autocomplete (`autocomplete: true` on an `EntityType` or a `ChoiceType`).
<!-- category: Selection and pickers -->

## Installation

- field (for the examples)

## Usage

The recipe brings three things: a `Autocomplete` component for a select written in Twig, a small Stimulus controller that starts Tom Select on it, and a stylesheet, `assets/styles/autocomplete.css`, that dresses what Tom Select draws with the tokens of the shadcn theme (`--input`, `--ring`, `--popover`, `--accent`), light and dark. The stylesheet is imported once, see "Import the stylesheet" below.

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

### Import the stylesheet

Import `assets/styles/autocomplete.css` once, in your main CSS file or in the entry point:

```css
@import "./styles/autocomplete.css";
```

### With Symfony UX Autocomplete

The theme is written for the classes of Tom Select (`.ts-wrapper`, `.ts-control`, `.ts-dropdown`, `.option`, `.item`), so it styles the fields of `symfony/ux-autocomplete` too: the Ajax endpoint, `AsEntityAutocompleteField` and `autocomplete: true` need nothing from the component. Turn off the stylesheet of the bundle in `assets/controllers.json`, so the two do not fight:

```json
"autoimport": {
    "tom-select/dist/css/tom-select.default.css": false
}
```

The `Autocomplete` component is for a select you write in Twig; for a form field of Symfony, keep the bundle and use this recipe for the look only.

### Configure Tom Select

The controller sends an `autocomplete:configure` event on the select before Tom Select starts. `event.detail.options` is the object given to Tom Select: change it, or add plugins and callbacks. An `autocomplete:ready` event follows, with the `tomSelect` instance in `event.detail`.

```js
document.addEventListener('autocomplete:configure', (event) => {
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

### Clearable

`clearable` adds a button that empties the field.

<!-- height: 340 -->

```twig
<twig:Autocomplete name="fruit" clearable placeholder="Pick a fruit">
    <twig:Autocomplete:Option value="apple">
        Apple
    </twig:Autocomplete:Option>
    <twig:Autocomplete:Option value="banana" selected>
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

`create` lets the visitor add a value that is not in the list. `createText` and `noResultsText` are the texts, `{input}` being the typed text.

<!-- height: 340 -->

```twig
<twig:Autocomplete name="tags" multiple create createText="Add {input}" placeholder="Type to add">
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
    createText="Ajouter {input}"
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

- Tom Select keeps the native `<select>` in the page, hidden, so the value is submitted with the form.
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
| `clearable` | `bool` | `false` | Adds a button that empties the field. |
| `maxItems` | `int` | `0` | The most values a multiple field takes, 0 for no limit. |
| `noResultsText` | `string` | `'No results'` | The text when nothing matches. |
| `createText` | `string` | `'Add "{input}"'` | The text of the row that adds a value, `{input}` being the typed text. |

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
