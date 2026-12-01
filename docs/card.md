# Card

> The shadcn Card with `overflow-clip` instead of `overflow-hidden`, so that an element sticky inside it (the card variant of StickyBar) can stick to the screen.
<!-- category: Layout -->

## Installation

- card

## Usage

This recipe replaces the `Card` template of the official kit (install the official `card` recipe first: `Card:Header`, `Card:Content`, `Card:Footer` and the other parts come from it). The look is the same: `overflow-clip` clips the rounded corners like `overflow-hidden` does, but it does not turn the card into a scroll container, which is what stopped `position: sticky` from following the screen.

```twig
<twig:Card>
    <twig:Card:Content>
        Content
    </twig:Card:Content>
</twig:Card>
```

## Examples

### Basic

```twig
<twig:Card class="max-w-sm">
    <twig:Card:Header>
        <twig:Card:Title>
            Create project
        </twig:Card:Title>
        <twig:Card:Description>
            Deploy your new project in one click.
        </twig:Card:Description>
    </twig:Card:Header>
    <twig:Card:Content>
        <p class="text-sm">
            Your project will be available at a unique URL.
        </p>
    </twig:Card:Content>
</twig:Card>
```

## Accessibility

- The markup and the roles are those of the official Card.

## API

### `<twig:Card>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `'default', 'sm'` | `'default'` | Size variant of the card. |

| Block | Description |
| --- | --- |
| `default` | The card content, typically `Card:Header`, `Card:Content` and `Card:Footer`. |
