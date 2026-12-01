# Results Summary

> A one-line summary of a page of results, such as "Showing 1 to 20 of 134 results", with every text a prop.
<!-- category: Data and lists -->

## Installation

- `typography` of this kit
- pagination (for the last example)

## Usage

The numbers are passed as they are, so the component never formats them. The text holds the `{from}`, `{to}` and `{count}` placeholders.

```twig
<twig:ResultsSummary :from="1" :to="20" :total="134" />
```

## Examples

### Default

<!-- height: 80 -->

```twig
<twig:ResultsSummary :from="21" :to="40" :total="134" />
```

### No Result

<!-- height: 80 -->

```twig
<twig:ResultsSummary :total="0" />
```

### Size

<!-- height: 80 -->

```twig
<twig:ResultsSummary :from="1" :to="20" :total="134" size="xs" />
```

### Translated Text

<!-- height: 80 -->

```twig
<twig:ResultsSummary
    :from="1"
    :to="20"
    :total="134"
    summary="Affichage de {from} à {to} sur {count} résultats"
    emptyText="Aucun résultat"
/>
```

### Next To A Pagination

<!-- height: 120 -->

```twig
<div class="flex flex-wrap items-center justify-between gap-3">
    <twig:ResultsSummary :from="1" :to="20" :total="134" />
    <twig:Pagination class="mx-0 w-auto">
        <twig:Pagination:Content>
            <twig:Pagination:Item>
                <twig:Pagination:Previous href="#" />
            </twig:Pagination:Item>
            <twig:Pagination:Item>
                <twig:Pagination:Link href="#" active>
                    1
                </twig:Pagination:Link>
            </twig:Pagination:Item>
            <twig:Pagination:Item>
                <twig:Pagination:Link href="#">
                    2
                </twig:Pagination:Link>
            </twig:Pagination:Item>
            <twig:Pagination:Item>
                <twig:Pagination:Next href="#" />
            </twig:Pagination:Item>
        </twig:Pagination:Content>
    </twig:Pagination>
</div>
```

## Accessibility

- It is a plain paragraph; wrap it in an element with `aria-live="polite"` when the results change without a page load.

## API

### `<twig:ResultsSummary>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `from` | `int` | `0` | The first result of the page. |
| `to` | `int` | `0` | The last result of the page. |
| `total` | `int` | `0` | The total number of results. |
| `summary` | `string` | `'Showing {from} to {to} of {count} results'` | The text, with the placeholders replaced. |
| `emptyText` | `string` | `'No results'` | The text when there is no result. |
| `size` | `string` | `'sm'` | The size of the text: `xs`, `sm`, `base`, `lg`, `xl` or `2xl`. |
