# Detail List

> A list of label and value pairs for a record: inline or stacked, with optional dividers, sizes and a fallback for empty values.
<!-- category: Data and lists -->

## Installation

- card (for some examples)
- button (for one example)
- badge (this kit, for some examples)

## Usage

```twig
<twig:DetailList>
    <twig:DetailList:Item label="Customer">
        Acme Inc.
    </twig:DetailList:Item>
    <twig:DetailList:Item label="Plan">
        Business
    </twig:DetailList:Item>
</twig:DetailList>
```

It renders a real description list (`dl`, `dt`, `dd`), so a screen reader announces each label with its value.

## Examples

### Basic

The label on the left, the value on the right.

<!-- height: 220 -->

```twig
<div class="max-w-sm">
    <twig:DetailList>
        <twig:DetailList:Item label="Customer">
            Acme Inc.
        </twig:DetailList:Item>
        <twig:DetailList:Item label="Plan">
            Business
        </twig:DetailList:Item>
        <twig:DetailList:Item label="Seats">
            24
        </twig:DetailList:Item>
        <twig:DetailList:Item label="Renewal">
            1 March 2027
        </twig:DetailList:Item>
    </twig:DetailList>
</div>
```

### Divided

`divided` draws a line between the rows.

<!-- height: 240 -->

```twig
<div class="max-w-sm">
    <twig:DetailList divided>
        <twig:DetailList:Item label="Customer">
            Acme Inc.
        </twig:DetailList:Item>
        <twig:DetailList:Item label="Plan">
            Business
        </twig:DetailList:Item>
        <twig:DetailList:Item label="Seats">
            24
        </twig:DetailList:Item>
        <twig:DetailList:Item label="Renewal">
            1 March 2027
        </twig:DetailList:Item>
    </twig:DetailList>
</div>
```

### Stacked

The label above the value: better for long values such as an address.

<!-- height: 260 -->

```twig
<div class="max-w-sm">
    <twig:DetailList layout="stacked" divided>
        <twig:DetailList:Item label="Name">
            Marie Dupont
        </twig:DetailList:Item>
        <twig:DetailList:Item label="Email">
            marie.dupont@example.com
        </twig:DetailList:Item>
        <twig:DetailList:Item label="Delivery address">
            12 rue des Lilas, Bâtiment B, 69003 Lyon, France
        </twig:DetailList:Item>
    </twig:DetailList>
</div>
```

### Sizes

`sm`, `default` and `lg` change the text and the spacing.

<!-- height: 480 -->

```twig
<div class="grid max-w-sm gap-8">
    <twig:DetailList size="sm">
        <twig:DetailList:Item label="Small">
            Compact
        </twig:DetailList:Item>
        <twig:DetailList:Item label="Seats">
            24
        </twig:DetailList:Item>
    </twig:DetailList>
    <twig:DetailList>
        <twig:DetailList:Item label="Default">
            Regular
        </twig:DetailList:Item>
        <twig:DetailList:Item label="Seats">
            24
        </twig:DetailList:Item>
    </twig:DetailList>
    <twig:DetailList size="lg">
        <twig:DetailList:Item label="Large">
            Roomy
        </twig:DetailList:Item>
        <twig:DetailList:Item label="Seats">
            24
        </twig:DetailList:Item>
    </twig:DetailList>
</div>
```

### Empty Values

An empty value shows `emptyText` in muted text; the text is a prop, so it can be translated.

<!-- height: 220 -->

```twig
<div class="max-w-sm">
    <twig:DetailList divided>
        <twig:DetailList:Item label="Phone">
            +33 4 78 00 00 00
        </twig:DetailList:Item>
        <twig:DetailList:Item label="Fax" />
        <twig:DetailList:Item label="Website" emptyText="Not provided" />
    </twig:DetailList>
</div>
```

### Badges And Links

The value is a slot: a badge, a link or any markup.

<!-- height: 260 -->

```twig
<div class="max-w-sm">
    <twig:DetailList divided>
        <twig:DetailList:Item label="Status">
            <twig:Badge variant="success" appearance="light">
                Active
            </twig:Badge>
        </twig:DetailList:Item>
        <twig:DetailList:Item label="Owner">
            <a href="#" class="underline-offset-4 hover:underline">
                Marie Dupont
            </a>
        </twig:DetailList:Item>
        <twig:DetailList:Item label="Risk">
            <twig:Badge variant="warning" appearance="light">
                Medium
            </twig:Badge>
        </twig:DetailList:Item>
    </twig:DetailList>
</div>
```

### Label With An Icon

The `label` block replaces the `label` prop.

<!-- height: 220 -->

```twig
<div class="max-w-sm">
    <twig:DetailList>
        <twig:DetailList:Item>
            <twig:block name="label">
                <span class="inline-flex items-center gap-2">
                    <twig:ux:icon name="lucide:mail" class="size-4" />
                    Email
                </span>
            </twig:block>
            marie.dupont@example.com
        </twig:DetailList:Item>
        <twig:DetailList:Item>
            <twig:block name="label">
                <span class="inline-flex items-center gap-2">
                    <twig:ux:icon name="lucide:phone" class="size-4" />
                    Phone
                </span>
            </twig:block>
            +33 4 78 00 00 00
        </twig:DetailList:Item>
    </twig:DetailList>
</div>
```

### In A Card

With the shadcn `Card`.

<!-- height: 340 -->

```twig
<twig:Card class="max-w-sm">
    <twig:Card:Header>
        <twig:Card:Title>
            Order 1042
        </twig:Card:Title>
        <twig:Card:Description>
            Placed on 12 November 2026
        </twig:Card:Description>
    </twig:Card:Header>
    <twig:Card:Content>
        <twig:DetailList divided>
            <twig:DetailList:Item label="Customer">
                Acme Inc.
            </twig:DetailList:Item>
            <twig:DetailList:Item label="Items">
                3
            </twig:DetailList:Item>
            <twig:DetailList:Item label="Total">
                € 1,240.00
            </twig:DetailList:Item>
        </twig:DetailList>
    </twig:Card:Content>
</twig:Card>
```

## Accessibility

- The list is a native description list: each `dt` is read with its `dd`.
- Rows are grouped in a `div` inside the `dl`, which HTML allows, so the pairs stay together.
- A label with an icon should keep its text; mark a purely decorative icon with `aria-hidden`.

## API

### `<twig:DetailList>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `layout` | `string` | `inline` | `inline` puts the label and the value on one line; `stacked` puts the label above the value. |
| `divided` | `bool` | `false` | Draw a line between the rows. |
| `size` | `string` | `default` | `sm`, `default` or `lg`: the text size and the spacing of the rows. |

| Block | Description |
| --- | --- |
| `default` | The `DetailList:Item` rows. |

### `<twig:DetailList:Item>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | | The label, shown in muted text. |
| `emptyText` | `string` | `—` | The text shown when the value is empty. |

| Block | Description |
| --- | --- |
| `default` | The value: text, a badge, a link. |
| `label` | Replaces the `label` prop, for a label with an icon. |
