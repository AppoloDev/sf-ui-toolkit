# Form Actions

> The action bar at the bottom of a form: a dashed rule, submit and reset buttons tied to the form by id, and a slot for an action on the other side such as a delete.
<!-- category: Buttons and actions -->

## Installation

- button
- input (for the examples)
- confirm-dialog (this kit, only for one example)

## Usage

```twig
<form id="project-form" method="post">…</form>

<twig:FormActions formId="project-form" submitLabel="Save">
    <twig:block name="end">
        <twig:ConfirmDialog:Trigger title="Delete?" url="{{ path('app_delete') }}" variant="destructive">Delete</twig:ConfirmDialog:Trigger>
    </twig:block>
</twig:FormActions>
```

The buttons carry the `form` attribute, so the bar works inside or outside the `<form>`.

## Examples

### Basic

Submit and reset, tied to the form by its id.

<!-- height: 240 -->

```twig
<form id="demo-form" class="grid max-w-sm gap-3">
    <twig:Input name="name" placeholder="Name" />
</form>
<twig:FormActions formId="demo-form" />
```

### With A Delete

The `end` slot sits on the other side, for example a confirmed delete.

<!-- height: 280 -->

```twig
<twig:ConfirmDialog />
<form id="demo-form" class="grid max-w-sm gap-3">
    <twig:Input name="name" placeholder="Name" />
</form>
<twig:FormActions formId="demo-form" submitLabel="Save changes">
    <twig:block name="end">
        <twig:ConfirmDialog:Trigger title="Delete this record?" text="This cannot be undone." url="/records/1/delete" variant="destructive">
            Delete
        </twig:ConfirmDialog:Trigger>
    </twig:block>
</twig:FormActions>
```

### Without Reset

`showReset` off.

<!-- height: 240 -->

```twig
<form id="demo-form" class="grid max-w-sm gap-3">
    <twig:Input name="name" placeholder="Name" />
</form>
<twig:FormActions formId="demo-form" submitLabel="Create" :showReset="false" />
```

### Extra Button

The default slot adds buttons after Reset.

<!-- height: 240 -->

```twig
<form id="demo-form" class="grid max-w-sm gap-3">
    <twig:Input name="name" placeholder="Name" />
</form>
<twig:FormActions formId="demo-form" submitLabel="Publish">
    <twig:Button variant="outline" as="a" href="/preview">
        Preview
    </twig:Button>
</twig:FormActions>
```

### Another Language

The texts are props.

<!-- height: 240 -->

```twig
<form id="demo-form" class="grid max-w-sm gap-3">
    <twig:Input name="name" placeholder="Name" />
</form>
<twig:FormActions formId="demo-form" submitLabel="Enregistrer" resetLabel="Réinitialiser" />
```

## Accessibility

- The submit and reset buttons are real buttons associated to the form, so Enter in a field and the native reset keep working.
- On small screens the buttons stack and fill the width.

## API

### `<twig:FormActions>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `formId` | string | | The id of the form the buttons act on. |
| `submitLabel` | string | `Save` | The text of the submit button. |
| `resetLabel` | string | `Reset` | The text of the reset button. |
| `showReset` | bool | `true` | Show the reset button. |
| `rule` | bool | `true` | Draw the dashed rule above the bar. |

| Block | Description |
| --- | --- |
| `default` | More buttons after Reset. |
| `end` | What goes on the other side of the bar, such as a delete. |
