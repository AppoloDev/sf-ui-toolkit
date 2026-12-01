# Typography

> Headings and text whose size, weight and variant do not depend on the HTML element: Heading, Heading:H1 to H6, Text, and the Lead, Large, Small, Muted, Code and Quote variants of Text.
<!-- category: Layout -->

## Installation

- card (for some examples)
- badge (for one example)

## Usage

`Heading:H1` to `Heading:H6` render the element of their name with the look of that level. `as` changes the element and keeps the look, so the order of the headings of the page does not have to follow the size of the titles. `Heading` alone takes any element and, without `size` and `weight`, follows it. `Text` is a paragraph with a `variant`, and `Text:Lead`, `Text:Large`, `Text:Small`, `Text:Muted`, `Text:Code` and `Text:Quote` are shortcuts for its variants.

```twig
<twig:Heading:H1>
    Page title
</twig:Heading:H1>
<twig:Text:Lead>
    The introduction of the page.
</twig:Text:Lead>
<twig:Heading:H2 as="h3">
    A level 2 look on a level 3 element
</twig:Heading:H2>
<twig:Text>
    The text of the page.
</twig:Text>
```

## Examples

### Headings

`Heading:H1` to `Heading:H6` render the element of their name with the look of that level.

<!-- height: 420 -->

```twig
<twig:Heading:H1>
    Heading 1
</twig:Heading:H1>
<twig:Heading:H2>
    Heading 2
</twig:Heading:H2>
<twig:Heading:H3>
    Heading 3
</twig:Heading:H3>
<twig:Heading:H4>
    Heading 4
</twig:Heading:H4>
<twig:Heading:H5>
    Heading 5
</twig:Heading:H5>
<twig:Heading:H6>
    Heading 6
</twig:Heading:H6>
```

### Another Element

`as` changes the element and keeps the look: an `h2` with the size of a level 1 title, or a `div` for a title that is not a heading of the page.

<!-- height: 200 -->

```twig
<twig:Heading:H1 as="h2">
    The look of a level 1, the element of a level 2
</twig:Heading:H1>
<twig:Heading:H3 as="div">
    A title that is not a heading
</twig:Heading:H3>
```

### Size And Weight

`size` and `weight` replace the look of the level, on the base `Heading` or on any level.

<!-- height: 320 -->

```twig
<twig:Heading as="h2" size="xs" weight="normal">
    Extra small, normal
</twig:Heading>
<twig:Heading as="h2" size="lg" weight="medium">
    Large, medium
</twig:Heading>
<twig:Heading as="h2" size="2xl" weight="bold">
    2xl, bold
</twig:Heading>
<twig:Heading as="h2" size="5xl" weight="extrabold">
    5xl, extra bold
</twig:Heading>
```

### Text Variants

`Text` is a paragraph by default; `Text:Lead`, `Text:Large`, `Text:Small` and `Text:Muted` are the usual looks.

<!-- height: 340 -->

```twig
<twig:Text:Lead>
    A lead paragraph introduces the page.
</twig:Text:Lead>
<twig:Text>
    The default text, with a comfortable line height.
</twig:Text>
<twig:Text:Large>
    A larger line of text
</twig:Text:Large>
<twig:Text:Small>
    A small line of text
</twig:Text:Small>
<twig:Text:Muted>
    A muted hint under a field.
</twig:Text:Muted>
```

### Text Element

`as` works the same way on text: a `span` inside a line, a `div` around other content.

<!-- height: 120 -->

```twig
<twig:Text>
    Press
    <twig:Text:Code as="kbd">
        Ctrl K
    </twig:Text:Code>
    to open the
    <twig:Text as="span" weight="semibold">
        command menu
    </twig:Text>
    .
</twig:Text>
```

### Quote And Code

`Text:Quote` is a `blockquote`, `Text:Code` an inline `code`.

<!-- height: 180 -->

```twig
<twig:Text:Quote>
    Design is how it works.
</twig:Text:Quote>
<twig:Text>
    Install it with
    <twig:Text:Code>
        composer require symfony/ux-twig-component
    </twig:Text:Code>
</twig:Text>
```

### Article

A page header and a paragraph with the components of the kit around them.

<!-- height: 420 -->

```twig
<article class="flex max-w-xl flex-col gap-4">
    <twig:Badge variant="info">
        Release
    </twig:Badge>
    <twig:Heading:H1>
        What is new
    </twig:Heading:H1>
    <twig:Text:Lead>
        A short introduction of what changed in this version.
    </twig:Text:Lead>
    <twig:Heading:H3>
        Faster pages
    </twig:Heading:H3>
    <twig:Text>
        Pages render in half the time, because the templates are compiled once.
    </twig:Text>
    <twig:Text:Muted>
        Published on 1 December.
    </twig:Text:Muted>
</article>
```

### In A Card

The title and the description of a card keep their own components; headings and text fit the content.

<!-- height: 260 -->

```twig
<twig:Card class="max-w-sm">
    <twig:Card:Header>
        <twig:Card:Title>
            Storage
        </twig:Card:Title>
        <twig:Card:Description>
            Used by your projects.
        </twig:Card:Description>
    </twig:Card:Header>
    <twig:Card:Content>
        <twig:Heading:H2 as="div" size="3xl">
            42 GB
        </twig:Heading:H2>
        <twig:Text:Muted>
            of 100 GB
        </twig:Text:Muted>
    </twig:Card:Content>
</twig:Card>
```

## Accessibility

- Use `as` to keep the headings of the page in order (one `h1`, no skipped level) whatever their size; a title that is not a heading of the page can be a `div`.
- `Text:Quote` renders a `blockquote` and `Text:Code` a `code`, so assistive technologies announce them as such.
- Muted text keeps the contrast of the theme token `muted-foreground`.

## API

### `<twig:Heading>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `'h2'` | The HTML element: h1 to h6, or div, p, span for a title that is not a heading of the page. |
| `size` | `'xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl'` | follows the element | Visual size; `4xl` grows to `5xl` from `lg`. |
| `weight` | `'normal', 'medium', 'semibold', 'bold', 'extrabold'` | follows the element | Font weight. |

| Block | Description |
| --- | --- |
| `default` | The text. |

### `<twig:Heading:H1>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `'h1'` | The HTML element. |
| `size` | `'xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl'` | `'4xl'` | Visual size. |
| `weight` | `'normal', 'medium', 'semibold', 'bold', 'extrabold'` | `'extrabold'` | Font weight. |

| Block | Description |
| --- | --- |
| `default` | The text. |

### `<twig:Heading:H2>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `'h2'` | The HTML element. |
| `size` | `'xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl'` | `'3xl'` | Visual size. |
| `weight` | `'normal', 'medium', 'semibold', 'bold', 'extrabold'` | `'semibold'` | Font weight. |

| Block | Description |
| --- | --- |
| `default` | The text. |

### `<twig:Heading:H3>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `'h3'` | The HTML element. |
| `size` | `'xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl'` | `'2xl'` | Visual size. |
| `weight` | `'normal', 'medium', 'semibold', 'bold', 'extrabold'` | `'semibold'` | Font weight. |

| Block | Description |
| --- | --- |
| `default` | The text. |

### `<twig:Heading:H4>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `'h4'` | The HTML element. |
| `size` | `'xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl'` | `'xl'` | Visual size. |
| `weight` | `'normal', 'medium', 'semibold', 'bold', 'extrabold'` | `'semibold'` | Font weight. |

| Block | Description |
| --- | --- |
| `default` | The text. |

### `<twig:Heading:H5>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `'h5'` | The HTML element. |
| `size` | `'xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl'` | `'lg'` | Visual size. |
| `weight` | `'normal', 'medium', 'semibold', 'bold', 'extrabold'` | `'semibold'` | Font weight. |

| Block | Description |
| --- | --- |
| `default` | The text. |

### `<twig:Heading:H6>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `'h6'` | The HTML element. |
| `size` | `'xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl'` | `'base'` | Visual size. |
| `weight` | `'normal', 'medium', 'semibold', 'bold', 'extrabold'` | `'semibold'` | Font weight. |

| Block | Description |
| --- | --- |
| `default` | The text. |

### `<twig:Text>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `'p'` | The HTML element: p, span, div, small, code, blockquote. |
| `variant` | `'default', 'lead', 'large', 'small', 'muted', 'code', 'quote'` | `'default'` | The look of the text. |
| `size` | `'xs', 'sm', 'base', 'lg', 'xl', '2xl'` | `null` | Replaces the size of the variant. |
| `weight` | `'normal', 'medium', 'semibold', 'bold'` | `null` | Replaces the weight of the variant. |

| Block | Description |
| --- | --- |
| `default` | The text. |

### `<twig:Text:Lead>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `'p'` | The HTML element. |
| `size` | `'xs', 'sm', 'base', 'lg', 'xl', '2xl'` | `null` | Replaces the size of the variant. |
| `weight` | `'normal', 'medium', 'semibold', 'bold'` | `null` | Replaces the weight of the variant. |

| Block | Description |
| --- | --- |
| `default` | The text. |

### `<twig:Text:Large>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `'div'` | The HTML element. |
| `size` | `'xs', 'sm', 'base', 'lg', 'xl', '2xl'` | `null` | Replaces the size of the variant. |
| `weight` | `'normal', 'medium', 'semibold', 'bold'` | `null` | Replaces the weight of the variant. |

| Block | Description |
| --- | --- |
| `default` | The text. |

### `<twig:Text:Small>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `'small'` | The HTML element. |
| `size` | `'xs', 'sm', 'base', 'lg', 'xl', '2xl'` | `null` | Replaces the size of the variant. |
| `weight` | `'normal', 'medium', 'semibold', 'bold'` | `null` | Replaces the weight of the variant. |

| Block | Description |
| --- | --- |
| `default` | The text. |

### `<twig:Text:Muted>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `'p'` | The HTML element. |
| `size` | `'xs', 'sm', 'base', 'lg', 'xl', '2xl'` | `null` | Replaces the size of the variant. |
| `weight` | `'normal', 'medium', 'semibold', 'bold'` | `null` | Replaces the weight of the variant. |

| Block | Description |
| --- | --- |
| `default` | The text. |

### `<twig:Text:Code>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `'code'` | The HTML element. |
| `size` | `'xs', 'sm', 'base', 'lg', 'xl', '2xl'` | `null` | Replaces the size of the variant. |
| `weight` | `'normal', 'medium', 'semibold', 'bold'` | `null` | Replaces the weight of the variant. |

| Block | Description |
| --- | --- |
| `default` | The text. |

### `<twig:Text:Quote>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `'blockquote'` | The HTML element. |
| `size` | `'xs', 'sm', 'base', 'lg', 'xl', '2xl'` | `null` | Replaces the size of the variant. |
| `weight` | `'normal', 'medium', 'semibold', 'bold'` | `null` | Replaces the weight of the variant. |

| Block | Description |
| --- | --- |
| `default` | The text. |
