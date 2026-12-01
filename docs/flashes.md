# Flashes

> The flash messages of the session shown as toasts when the page loads, or any list of messages.
<!-- category: Feedback and status -->

## Installation

- sonner
- `sonner-html` of this kit

## Usage

Put it once in the layout. It reads the `success` and `error` flashes of the session (`app.flashes`) and shows each one as a toast; the other attributes go to the toaster.

```twig
<twig:Flashes position="top-right" :duration="8000" richColors />
```

## Examples

### From A List

`messages` replaces the session: a list of items with a `type` and a `text`.

<!-- height: 260 -->

```twig
<twig:Flashes
    position="top-right"
    :duration="600000"
    richColors
    :messages="[{type: 'success', text: 'Profile saved'}, {type: 'error', text: 'The email is already used'}]"
/>
```

### Other Types

`types` lists the flash types read from the session, in the order shown.

<!-- height: 260 -->

```twig
<twig:Flashes
    position="bottom-center"
    :duration="600000"
    richColors
    :types="['success', 'warning', 'info', 'error']"
    :messages="[{type: 'warning', text: 'Your trial ends in 3 days'}, {type: 'info', text: 'A new version is available'}]"
/>
```

## Accessibility

- Errors are announced as alerts and the other types politely, by the official toasts.

## API

### `<twig:Flashes>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `types` | `array` | `['success', 'error']` | The flash types read from the session. |
| `messages` | `array, null` | `null` | A list of items with `type` and `text` keys, used instead of the session. |

Every other attribute goes to the `SonnerHtml` it wraps.

| Block | Description |
| --- | --- |
| `default` | Not used: the toasts come from the session or from `messages`. |
