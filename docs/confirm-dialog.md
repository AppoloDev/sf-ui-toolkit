# Confirm Dialog

> A confirmation dialog shared by the whole page: a trigger button (or any element) fills its title and text, then confirming posts to a URL, with an optional CSRF token and a destructive style.
<!-- category: Buttons and actions -->

## Installation

- alert-dialog
- button

## Usage

Put `ConfirmDialog` once in the layout, then use a `ConfirmDialog:Trigger` wherever an action needs a confirmation.

```twig
{# base.html.twig #}
<twig:ConfirmDialog confirmLabel="Confirm" cancelLabel="Cancel" csrfToken="{{ csrf_token('confirm-action') }}" />

{# anywhere #}
<twig:ConfirmDialog:Trigger title="Delete this?" text="This cannot be undone." url="{{ path('app_delete', {id: 12}) }}" variant="destructive">
    Delete
</twig:ConfirmDialog:Trigger>
```

The dialog is a `<template>` cloned into `<body>` the first time it is needed, so it works from inside a popover, a table row or a transformed parent. The form posts to the URL of the trigger.

## Examples

### Trigger

A button that opens the shared dialog. The dialog goes in the layout once; the URL is where the form posts when confirmed.

<!-- height: 260 -->

```twig
<twig:ConfirmDialog cancelLabel="Cancel" confirmLabel="Confirm" />
<twig:ConfirmDialog:Trigger title="Archive this project?" text="It will be hidden from the list, and you can restore it later." url="/projects/12/archive" variant="outline">
    Archive
</twig:ConfirmDialog:Trigger>
```

### Destructive

`variant="destructive"` makes both the button and the confirm action destructive.

<!-- height: 260 -->

```twig
<twig:ConfirmDialog cancelLabel="Cancel" confirmLabel="Confirm" />
<twig:ConfirmDialog:Trigger title="Delete this project?" text="This cannot be undone." url="/projects/12/delete" variant="destructive">
    Delete
</twig:ConfirmDialog:Trigger>
```

### Several Triggers

One dialog serves every trigger: each fills its own title, text and URL.

<!-- height: 260 -->

```twig
<twig:ConfirmDialog cancelLabel="Cancel" confirmLabel="Confirm" />
<div class="flex gap-2">
    <twig:ConfirmDialog:Trigger title="Publish the post?" text="Readers will see it right away." url="/posts/3/publish" variant="outline">
        Publish
    </twig:ConfirmDialog:Trigger>
    <twig:ConfirmDialog:Trigger title="Delete the post?" text="This cannot be undone." url="/posts/3/delete" variant="destructive">
        Delete
    </twig:ConfirmDialog:Trigger>
</div>
```

### With A CSRF Token

`csrfToken` is sent in the `_token` field of the form (use `csrfField` to rename it). In an application: `csrfToken="{{ csrf_token('confirm-action') }}"`.

<!-- height: 260 -->

```twig
<twig:ConfirmDialog csrfToken="demo-token" />
<twig:ConfirmDialog:Trigger title="Remove the member?" text="They lose access immediately." url="/members/8/remove" variant="destructive" size="sm">
    Remove
</twig:ConfirmDialog:Trigger>
```

### Another Language

Every text is a prop.

<!-- height: 260 -->

```twig
<twig:ConfirmDialog cancelLabel="Annuler" confirmLabel="Confirmer" />
<twig:ConfirmDialog:Trigger title="Supprimer ce projet ?" text="Cette action est définitive." url="/projets/12/supprimer" variant="destructive">
    Supprimer
</twig:ConfirmDialog:Trigger>
```

### On Any Element

The `confirm-dialog-trigger` controller works on any element, for example a link styled as text.

<!-- height: 200 -->

```twig
<twig:ConfirmDialog cancelLabel="Cancel" confirmLabel="Confirm" />
<a href="#" data-controller="confirm-dialog-trigger" data-action="click->confirm-dialog-trigger#open:prevent" data-confirm-dialog-trigger-title-value="Leave the team?" data-confirm-dialog-trigger-text-value="You can be invited again." data-confirm-dialog-trigger-url-value="/team/leave" class="text-sm underline">
    Leave the team
</a>
```

## Accessibility

- It is the official AlertDialog: modal, labelled by its title and described by its text, Escape and the cancel button close it, and focus returns to what opened it.
- The destructive style only changes the look: the title and the text must say what will happen.

## Extending

The `confirm-dialog-trigger` controller can be put on any element with the values `title`, `text`, `url` and `destructive` (`data-confirm-dialog-trigger-title-value`...). It looks for the template with the id `confirm-dialog-template` and the dialog with the id `alert-dialog-confirm`.

## API

### `<twig:ConfirmDialog>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `cancelLabel` | string | `Cancel` | The text of the cancel button. |
| `confirmLabel` | string | `Confirm` | The text of the confirm button. |
| `csrfToken` | string or null | `null` | A CSRF token sent with the form. Without it, none is sent. |
| `csrfField` | string | `_token` | The name of the field that carries the token. |
| `size` | `default`, `sm` | `sm` | The size of the dialog. |

| Block | Description |
| --- | --- |
| `default` | Not used. |

### `<twig:ConfirmDialog:Trigger>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | | The title of the dialog. |
| `text` | string | | The text of the dialog. |
| `url` | string | | The URL the form posts to when the action is confirmed. |
| `variant` | string | `ghost` | The Button variant. `destructive` also makes the confirm button destructive. |
| `size` | string | `default` | The Button size. |

| Block | Description |
| --- | --- |
| `default` | The label of the button. |
