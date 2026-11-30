# Row Actions

> A menu of actions for a row, a card or a page, written as data: links, downloads, POST forms with a CSRF token and actions that ask for a confirmation first. Built on the official DropdownMenu.
<!-- category: Buttons and actions -->

## Installation

- dropdown-menu
- button
- confirm-dialog (this kit)

## Usage

```twig
<twig:RowActions :actions="[
    {label: 'Edit', url: path('app_edit', {id: 1}), icon: 'lucide:pencil'},
    {label: 'Delete', url: path('app_delete', {id: 1}), icon: 'lucide:trash-2', variant: 'destructive', confirm: {title: 'Delete?', text: 'This cannot be undone.'}}
]" />
```

An action with `confirm` asks first through the `ConfirmDialog`, which must be in the layout once. An action with `method: 'post'` sends a form (with `csrfToken` when you pass one). Without either, it is a link; add `download: true` for a download.

The menu is the official `DropdownMenu`: it positions itself, closes on outside click and Escape, and handles the keyboard.

## Examples

### Icon Trigger

The default trigger: a ghost icon button. Links, a download, a POST form and a confirmation; the destructive action gets a separator.

<!-- height: 360 -->

```twig
<twig:ConfirmDialog />
<div class="flex min-h-72 justify-end">
    <twig:RowActions :actions="[{label: 'Edit', url: '/items/1/edit', icon: 'lucide:pencil'}, {label: 'Download', url: '/items/1.pdf', icon: 'lucide:download', download: true}, {label: 'Duplicate', url: '/items/1/duplicate', icon: 'lucide:copy', method: 'post'}, {label: 'Delete', url: '/items/1/delete', icon: 'lucide:trash-2', variant: 'destructive', confirm: {title: 'Delete this item?', text: 'This cannot be undone.'}}]" />
</div>
```

### Label Trigger

`trigger="label"` shows the title of the menu with a chevron.

<!-- height: 360 -->

```twig
<twig:ConfirmDialog />
<div class="flex min-h-72">
    <twig:RowActions trigger="label" align="start" :actions="[{label: 'Edit', url: '/items/1/edit', icon: 'lucide:pencil'}, {label: 'Download', url: '/items/1.pdf', icon: 'lucide:download', download: true}, {label: 'Duplicate', url: '/items/1/duplicate', icon: 'lucide:copy', method: 'post'}, {label: 'Delete', url: '/items/1/delete', icon: 'lucide:trash-2', variant: 'destructive', confirm: {title: 'Delete this item?', text: 'This cannot be undone.'}}]" />
</div>
```

### In A Table

One menu per row, with its own URLs.

<!-- height: 420 -->

```twig
<twig:ConfirmDialog />
<twig:Table>
    <twig:Table:Header>
        <twig:Table:Row>
            <twig:Table:Head>
                Name
            </twig:Table:Head>
            <twig:Table:Head class="w-12">
                <span class="sr-only">Actions</span>
            </twig:Table:Head>
        </twig:Table:Row>
    </twig:Table:Header>
    <twig:Table:Body>
        <twig:Table:Row>
            <twig:Table:Cell>
                Invoice 2026-001
            </twig:Table:Cell>
            <twig:Table:Cell>
                <twig:RowActions :actions="[{label: 'View', url: '/invoices/1', icon: 'lucide:eye'}, {label: 'Delete', url: '/invoices/1/delete', icon: 'lucide:trash-2', variant: 'destructive', confirm: {title: 'Delete invoice 2026-001?', text: 'This cannot be undone.'}}]" />
            </twig:Table:Cell>
        </twig:Table:Row>
        <twig:Table:Row>
            <twig:Table:Cell>
                Invoice 2026-002
            </twig:Table:Cell>
            <twig:Table:Cell>
                <twig:RowActions :actions="[{label: 'View', url: '/invoices/2', icon: 'lucide:eye'}, {label: 'Delete', url: '/invoices/2/delete', icon: 'lucide:trash-2', variant: 'destructive', confirm: {title: 'Delete invoice 2026-002?', text: 'This cannot be undone.'}}]" />
            </twig:Table:Cell>
        </twig:Table:Row>
    </twig:Table:Body>
</twig:Table>
```

### With A CSRF Token

`csrfToken` is sent with the `post` actions. In an application: `csrfToken="{{ csrf_token('row-action') }}"`.

<!-- height: 300 -->

```twig
<div class="flex min-h-56 justify-end">
    <twig:RowActions csrfToken="demo-token" :actions="[{label: 'Archive', url: '/items/1/archive', icon: 'lucide:archive', method: 'post'}, {label: 'Pin', url: '/items/1/pin', icon: 'lucide:pin', method: 'post'}]" />
</div>
```

### Disabled And Plain

`disabled` greys an action; an action without icon is just text.

<!-- height: 300 -->

```twig
<div class="flex min-h-56 justify-end">
    <twig:RowActions :actions="[{label: 'Open', url: '/items/1'}, {label: 'Share', url: '/items/1/share', disabled: true}]" />
</div>
```

### Opens On The Right

`side` and `align` position the menu.

<!-- height: 300 -->

```twig
<div class="flex min-h-56">
    <twig:RowActions side="right" align="start" :actions="[{label: 'Edit', url: '/items/1/edit', icon: 'lucide:pencil'}, {label: 'Share', url: '/items/1/share', icon: 'lucide:share-2'}]" />
</div>
```

### Another Language

The title of the menu and the accessible name of the trigger are props.

<!-- height: 300 -->

```twig
<div class="flex min-h-56 justify-end">
    <twig:RowActions label="Actions" triggerLabel="Actions de la ligne" :actions="[{label: 'Modifier', url: '/items/1/edit', icon: 'lucide:pencil'}, {label: 'Supprimer', url: '/items/1/delete', icon: 'lucide:trash-2', variant: 'destructive'}]" />
</div>
```

## Accessibility

- It is the official DropdownMenu: the trigger has `aria-haspopup`, `aria-expanded` and `aria-controls`, the menu has `role="menu"` and arrow keys move between items.
- The icon trigger has no text, so `triggerLabel` (or `label`) is its accessible name.
- Give the trigger a name that says whose actions they are when several menus are on the page (`triggerLabel="Actions for invoice 2026-001"`).

## API

### `<twig:RowActions>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `actions` | array | `[]` | The actions: `label`, `url`, `icon`, `variant`, `download`, `method`, `disabled`, `confirm`. |
| `id` | string or null | `null` | A unique id for the menu. Without it, one is generated. |
| `trigger` | `icon`, `label` | `icon` | A button with three dots, or a button with the title and a chevron. |
| `label` | string | `Actions` | The title of the menu and the text of the `label` trigger. |
| `triggerLabel` | string or null | `null` | The accessible name of the `icon` trigger. Defaults to `label`. |
| `side` | `top`, `right`, `bottom`, `left` | `bottom` | The side of the trigger the menu opens on. |
| `align` | `start`, `center`, `end` | `end` | The alignment along that side. |
| `csrfToken` | string or null | `null` | A CSRF token sent with the `post` actions. |
| `csrfField` | string | `_token` | The name of the field that carries the token. |

| Block | Description |
| --- | --- |
| `default` | Not used. |
