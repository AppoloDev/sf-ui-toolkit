# Search Form

> A GET search form: a field with an icon, a submit button, a reset link and a slot for extra filters.
<!-- category: Text and number inputs -->

## Installation

- input-group
- button
- native-select (for the filter example)

## Usage

The form submits with GET, so the search lives in the address. The reset link is shown only while a search is active.

```twig
<twig:SearchForm action="/users" value="alice" resetHref="/users" />
```

## Examples

### Default

<!-- height: 120 -->

```twig
<twig:SearchForm />
```

### With A Search

The reset link appears when `value` is not empty and `resetHref` is set.

<!-- height: 120 -->

```twig
<twig:SearchForm value="alice" resetHref="#" />
```

### Translated Texts

<!-- height: 120 -->

```twig
<twig:SearchForm
    name="recherche"
    placeholder="Rechercher un utilisateur…"
    label="Rechercher"
    submitLabel="Rechercher"
    resetLabel="Réinitialiser"
    value="alice"
    resetHref="#"
/>
```

### Extra Filters

The slot is rendered inside the form, after the field, so its fields are submitted with the search.

<!-- height: 120 -->

```twig
<twig:SearchForm>
    <twig:NativeSelect name="status" aria-label="Status">
        <twig:NativeSelect:Option value="">
            All statuses
        </twig:NativeSelect:Option>
        <twig:NativeSelect:Option value="active">
            Active
        </twig:NativeSelect:Option>
        <twig:NativeSelect:Option value="blocked">
            Blocked
        </twig:NativeSelect:Option>
    </twig:NativeSelect>
</twig:SearchForm>
```

### Custom Actions

The `actions` block replaces the submit button and the reset link.

<!-- height: 120 -->

```twig
<twig:SearchForm>
    <twig:block name="actions">
        <twig:Button type="submit" variant="secondary">
            Find
        </twig:Button>
    </twig:block>
</twig:SearchForm>
```

## Accessibility

- The form has the `search` role and the field an accessible name from `label`.
- The icon is hidden from assistive technologies.

## API

### `<twig:SearchForm>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | `'q'` | The query parameter. |
| `value` | `string` | `''` | The current search. |
| `action` | `string` | `''` | The form action, empty for the current page. |
| `placeholder` | `string` | `'Search…'` | The field placeholder. |
| `label` | `string` | `'Search'` | The accessible name of the field. |
| `submitLabel` | `string` | `'Search'` | The text of the submit button. |
| `resetLabel` | `string` | `'Reset'` | The text of the reset link. |
| `resetHref` | `string, null` | `null` | The address of the reset link, shown only while a search is active. |

| Block | Description |
| --- | --- |
| `default` | Extra fields, inside the form, after the search field. |
| `actions` | Replaces the submit button and the reset link. |
