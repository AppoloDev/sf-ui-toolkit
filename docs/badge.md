# Badge

> The shadcn Badge with success, info and warning colors, solid, outline and light appearances, sizes and radius, plus badges for a yes/no value and for a role or status.
<!-- category: Feedback and status -->

<!-- order: Default, Variants, Colors, Outline, Light, Sizes, Radius, Counts, With Icon, With Spinner, Status Dot, Dismiss Button, With Avatar, With Flag, Link, As Link, Custom Colors, Boolean, Boolean With Labels, Map, Map With Fallback -->

## Usage

This recipe replaces the `Badge` of the official kit: its 6 variants and its `as` prop are unchanged, so existing badges keep working. `variant` picks the color, `appearance` how it is drawn.

```twig
<twig:Badge variant="success" appearance="light">
    Paid
</twig:Badge>
```

## Examples

### Colors

The solid colors: `default` is the primary color, `success`, `info` and `warning` are added. Without `appearance`, `destructive` keeps the soft red of the official kit; `appearance="solid"` makes it a solid red like the others.

```twig
<div class="flex flex-wrap items-center gap-2">
    <twig:Badge>
        Primary
    </twig:Badge>
    <twig:Badge variant="success">
        Success
    </twig:Badge>
    <twig:Badge variant="info">
        Info
    </twig:Badge>
    <twig:Badge variant="warning">
        Warning
    </twig:Badge>
    <twig:Badge variant="destructive" appearance="solid">
        Destructive
    </twig:Badge>
</div>
```

### Outline

```twig
<div class="flex flex-wrap items-center gap-2">
    <twig:Badge appearance="outline">
        Primary
    </twig:Badge>
    <twig:Badge variant="success" appearance="outline">
        Success
    </twig:Badge>
    <twig:Badge variant="info" appearance="outline">
        Info
    </twig:Badge>
    <twig:Badge variant="warning" appearance="outline">
        Warning
    </twig:Badge>
    <twig:Badge variant="destructive" appearance="outline">
        Destructive
    </twig:Badge>
</div>
```

### Light

```twig
<div class="flex flex-wrap items-center gap-2">
    <twig:Badge appearance="light">
        Primary
    </twig:Badge>
    <twig:Badge variant="success" appearance="light">
        Success
    </twig:Badge>
    <twig:Badge variant="info" appearance="light">
        Info
    </twig:Badge>
    <twig:Badge variant="warning" appearance="light">
        Warning
    </twig:Badge>
    <twig:Badge variant="destructive" appearance="light">
        Destructive
    </twig:Badge>
</div>
```

### Sizes

```twig
<div class="flex items-center gap-2.5">
    <twig:Badge size="xs">
        Extra small
    </twig:Badge>
    <twig:Badge>
        Default
    </twig:Badge>
    <twig:Badge size="lg">
        Large
    </twig:Badge>
</div>
```

### Radius

The default is the pill of the official kit; `sm`, `md` and `full` change the corners.

```twig
<div class="flex flex-wrap items-center gap-2.5">
    <twig:Badge radius="sm" variant="success" appearance="light">
        Small
    </twig:Badge>
    <twig:Badge radius="md" variant="success" appearance="light">
        Medium
    </twig:Badge>
    <twig:Badge radius="full" variant="success" appearance="light">
        Full
    </twig:Badge>
</div>
```

### Counts

```twig
<div class="flex items-center gap-2.5">
    <twig:Badge radius="full" class="min-w-5 px-1.5">
        3
    </twig:Badge>
    <twig:Badge radius="full" variant="warning" class="min-w-5 px-1.5">
        12
    </twig:Badge>
    <twig:Badge radius="full" variant="info" appearance="outline" class="min-w-5 px-1.5">
        99+
    </twig:Badge>
</div>
```

### Boolean

`Badge:Boolean` shows a yes/no value: green when true, grey when false. The labels are props, so they can be translated.

```twig
<div class="flex flex-wrap items-center gap-2">
    <twig:Badge:Boolean :value="true" />
    <twig:Badge:Boolean :value="false" />
</div>
```

### Boolean With Labels

Another label and variant for each state.

```twig
<div class="flex flex-wrap items-center gap-2">
    <twig:Badge:Boolean :value="true" trueLabel="Published" falseLabel="Draft" falseVariant="warning" />
    <twig:Badge:Boolean :value="false" trueLabel="Published" falseLabel="Draft" falseVariant="warning" />
    <twig:Badge:Boolean :value="true" trueLabel="Verified" falseLabel="Unverified" appearance="outline" radius="md" />
    <twig:Badge:Boolean :value="false" trueLabel="Verified" falseLabel="Unverified" falseVariant="destructive" size="lg" />
</div>
```

### Map

`Badge:Map` picks the label and the variant from the value, for a role or a status. Write the two hashes once and pass the value.

```twig
{% set variants = {admin: 'info', editor: 'default', viewer: 'secondary'} %}
{% set labels = {admin: 'Administrator', editor: 'Editor', viewer: 'Viewer'} %}
<div class="flex flex-wrap items-center gap-2">
    <twig:Badge:Map value="admin" :variants="variants" :labels="labels" />
    <twig:Badge:Map value="editor" :variants="variants" :labels="labels" />
    <twig:Badge:Map value="viewer" :variants="variants" :labels="labels" />
</div>
```

### Map With Fallback

A value that is not listed gets `fallbackVariant` and is shown as it is; `hideUnknown` shows nothing for it.

```twig
{% set variants = {pending: 'default', running: 'info', success: 'success', failed: 'destructive'} %}
{% set labels = {pending: 'Pending', running: 'Running', success: 'Done', failed: 'Failed'} %}
<div class="flex flex-wrap items-center gap-2">
    <twig:Badge:Map value="running" :variants="variants" :labels="labels" />
    <twig:Badge:Map value="failed" :variants="variants" :labels="labels" />
    <twig:Badge:Map value="archived" :variants="variants" :labels="labels" />
    <twig:Badge:Map value="archived" :variants="variants" :labels="labels" hideUnknown />
</div>
```

## Accessibility

- A badge is plain text: when the color carries meaning (success, warning), say it in the text as well, never by color alone.
- With `as="a"` the badge is a real link with a visible focus ring.

## API

### `<twig:Badge>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `string` | `default` | `default`, `secondary`, `destructive`, `outline`, `ghost`, `link`, `success`, `info` or `warning`. |
| `appearance` | `string` | `null` | `solid`, `outline` or `light`; applies to default, destructive, success, info and warning. Without it the badge is solid, except `destructive` which keeps the soft red of the official kit. |
| `size` | `string` | `default` | `xs`, `default` or `lg`. |
| `radius` | `string` | `default` | `default` (pill), `sm`, `md` or `full`. |
| `as` | `string` | `span` | `span`, or `a` when the badge navigates. |

| Block | Description |
| --- | --- |
| `default` | The label or content of the badge. |

### `<twig:Badge:Boolean>`

A badge for a yes/no value. The size, radius and any other attribute go to the `Badge`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `bool` | `false` | The value to show. |
| `trueLabel` | `string` | `Yes` | The label when the value is true. |
| `falseLabel` | `string` | `No` | The label when the value is false. |
| `trueVariant` | `string` | `success` | The `Badge` variant when the value is true. |
| `falseVariant` | `string` | `secondary` | The `Badge` variant when the value is false. |
| `appearance` | `string` | `light` | The `Badge` appearance: `solid`, `outline` or `light`. |
| `size` | `string` | `default` | `xs`, `default` or `lg`. |
| `radius` | `string` | `default` | `default`, `sm`, `md` or `full`. |

### `<twig:Badge:Map>`

A badge whose label and variant come from the value.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `null` | The value to show, such as a role or a status. |
| `variants` | `array` | `{}` | The `Badge` variant for each value. |
| `labels` | `array` | `{}` | The label for each value; a value that is not listed is shown as it is. |
| `fallbackVariant` | `string` | `secondary` | The variant for a value that is not in `variants`. |
| `hideUnknown` | `bool` | `false` | Show nothing when the value is not in `labels`. |
| `appearance` | `string` | `light` | The `Badge` appearance: `solid`, `outline` or `light`. |
| `size` | `string` | `default` | `xs`, `default` or `lg`. |
| `radius` | `string` | `default` | `default`, `sm`, `md` or `full`. |
