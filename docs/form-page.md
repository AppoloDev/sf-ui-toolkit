# Form Page

> A form inside a card with its action bar: submit, reset, an optional action on the other side such as a delete, or a sticky bar docked into the card.
<!-- kind: block -->

## Installation

- card
- button
- field
- input (for the examples)
- `form-actions`, `sticky-bar` and `confirm-dialog` of this kit

## Usage

With a Symfony form, pass its view: the page writes `form_start` and `form_end` around the fields. Without one it writes a plain `<form>` (`action`, `method`). The buttons are tied to the form by its id, so the bar can sit outside the `<form>`.

```twig
<twig:FormPage :form="form" submitLabel="Save">
    <twig:block name="content">
        {{ form_widget(form) }}
    </twig:block>
</twig:FormPage>
```

## Examples

### Default

<!-- height: 420 -->

```twig
<twig:FormPage submitLabel="Save">
    <twig:block name="content">
        <div class="flex flex-col gap-4">
            <twig:Field>
                <twig:Field:Label for="default-first-name">
                    First name
                </twig:Field:Label>
                <twig:Input id="default-first-name" name="first-name" />
            </twig:Field>
            <twig:Field>
                <twig:Field:Label for="default-last-name">
                    Last name
                </twig:Field:Label>
                <twig:Input id="default-last-name" name="last-name" />
            </twig:Field>
        </div>
    </twig:block>
</twig:FormPage>
```

### Narrow Column

`maxWidth` centers the card in a column.

<!-- height: 420 -->

```twig
<twig:FormPage maxWidth="lg" submitLabel="Save">
    <twig:block name="content">
        <div class="flex flex-col gap-4">
            <twig:Field>
                <twig:Field:Label for="narrow-first-name">
                    First name
                </twig:Field:Label>
                <twig:Input id="narrow-first-name" name="first-name" />
            </twig:Field>
            <twig:Field>
                <twig:Field:Label for="narrow-last-name">
                    Last name
                </twig:Field:Label>
                <twig:Input id="narrow-last-name" name="last-name" />
            </twig:Field>
        </div>
    </twig:block>
</twig:FormPage>
```

### With A Delete

The `end` block is the other side of the action bar. The page decides when to fill it: it is hidden when empty.

<!-- height: 460 -->

```twig
<twig:ConfirmDialog />
<twig:FormPage maxWidth="lg" submitLabel="Save changes">
    <twig:block name="content">
        <div class="flex flex-col gap-4">
            <twig:Field>
                <twig:Field:Label for="delete-first-name">
                    First name
                </twig:Field:Label>
                <twig:Input id="delete-first-name" name="first-name" />
            </twig:Field>
            <twig:Field>
                <twig:Field:Label for="delete-last-name">
                    Last name
                </twig:Field:Label>
                <twig:Input id="delete-last-name" name="last-name" />
            </twig:Field>
        </div>
    </twig:block>
    <twig:block name="end">
        <twig:ConfirmDialog:Trigger title="Delete this user?" text="This cannot be undone." url="/users/1/delete" variant="destructive">
            Delete
        </twig:ConfirmDialog:Trigger>
    </twig:block>
</twig:FormPage>
```

### Sticky Bar

`sticky` docks a `StickyBar` into the card: it floats while the end of the card is below the screen. The `end` block goes to its left side.

<!-- height: 480 -->
<!-- autoscroll -->

```twig
<div class="p-4">
    <twig:ConfirmDialog />
    <twig:FormPage sticky submitLabel="Save changes">
        <twig:block name="content">
            <div class="flex flex-col gap-4">
                <twig:Field>
                    <twig:Field:Label for="sticky-first-name">
                        First name
                    </twig:Field:Label>
                    <twig:Input id="sticky-first-name" name="first-name" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="sticky-last-name">
                        Last name
                    </twig:Field:Label>
                    <twig:Input id="sticky-last-name" name="last-name" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="sticky-email">
                        Email
                    </twig:Field:Label>
                    <twig:Input id="sticky-email" name="email" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="sticky-company">
                        Company
                    </twig:Field:Label>
                    <twig:Input id="sticky-company" name="company" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="sticky-role">
                        Role
                    </twig:Field:Label>
                    <twig:Input id="sticky-role" name="role" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="sticky-city">
                        City
                    </twig:Field:Label>
                    <twig:Input id="sticky-city" name="city" />
                </twig:Field>
            </div>
        </twig:block>
        <twig:block name="end">
            <twig:ConfirmDialog:Trigger title="Delete this user?" text="This cannot be undone." url="/users/1/delete" variant="destructive">
                Delete
            </twig:ConfirmDialog:Trigger>
        </twig:block>
    </twig:FormPage>
</div>
```

### Translated Texts

<!-- height: 420 -->

```twig
<twig:FormPage submitLabel="Enregistrer" resetLabel="Réinitialiser" maxWidth="lg">
    <twig:block name="content">
        <div class="flex flex-col gap-4">
            <twig:Field>
                <twig:Field:Label for="fr-first-name">
                    First name
                </twig:Field:Label>
                <twig:Input id="fr-first-name" name="first-name" />
            </twig:Field>
            <twig:Field>
                <twig:Field:Label for="fr-last-name">
                    Last name
                </twig:Field:Label>
                <twig:Input id="fr-last-name" name="last-name" />
            </twig:Field>
        </div>
    </twig:block>
</twig:FormPage>
```

### Two Forms On A Page

Each form has its own id, so the buttons act on the right one.

<!-- height: 700 -->

```twig
<div class="flex flex-col gap-6">
    <twig:FormPage formId="profile-form" submitLabel="Save profile" maxWidth="lg">
        <twig:block name="content">
            <div class="flex flex-col gap-4">
                <twig:Field>
                    <twig:Field:Label for="profile-first-name">
                        First name
                    </twig:Field:Label>
                    <twig:Input id="profile-first-name" name="first-name" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="profile-last-name">
                        Last name
                    </twig:Field:Label>
                    <twig:Input id="profile-last-name" name="last-name" />
                </twig:Field>
            </div>
        </twig:block>
    </twig:FormPage>
    <twig:FormPage formId="company-form" submitLabel="Save company" maxWidth="lg">
        <twig:block name="content">
            <div class="flex flex-col gap-4">
                <twig:Field>
                    <twig:Field:Label for="company-first-name">
                        First name
                    </twig:Field:Label>
                    <twig:Input id="company-first-name" name="first-name" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="company-last-name">
                        Last name
                    </twig:Field:Label>
                    <twig:Input id="company-last-name" name="last-name" />
                </twig:Field>
            </div>
        </twig:block>
    </twig:FormPage>
</div>
```

## Accessibility

- The buttons use the `form` attribute: the submit and reset buttons stay tied to their form even outside of it.
- The sticky bar is a region named by `stickyLabel`.

## API

### `<twig:FormPage>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `form` | `object, null` | `null` | A Symfony form view, written with `form_start` and `form_end`. |
| `formId` | `string` | `'form-page-form'` | The id of the form, used by the buttons. |
| `action` | `string` | `''` | The action of the plain form, when there is no form view. |
| `method` | `string` | `'post'` | The method of the plain form, when there is no form view. |
| `submitLabel` | `string` | `'Save'` | The text of the submit button. |
| `resetLabel` | `string` | `'Reset'` | The text of the reset button. |
| `stickyLabel` | `string` | `'Form actions'` | The accessible name of the sticky bar. |
| `maxWidth` | `string, null` | `null` | A centered column: `sm`, `md`, `lg`, `xl`, `2xl`, `3xl`, `4xl`, `5xl`, `6xl` or `7xl`. |
| `sticky` | `bool` | `false` | Docks the action bar into the card as a sticky bar. |

| Block | Description |
| --- | --- |
| `content` | The fields of the form. |
| `end` | An action on the other side of the bar, such as a delete; hidden when empty. |
