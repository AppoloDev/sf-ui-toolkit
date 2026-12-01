# Listing Page

> A page that lists records: a header with actions, a search toolbar, the results and a footer inside one card, each part replaceable.
<!-- kind: block -->

## Installation

- card
- `typography` of this kit
- table
- button
- badge
- empty
- pagination (for the footer example)
- `search-form` and `results-summary` of this kit
- `typography` of this kit

## Usage

The page holds no data and no request: the search form, the table and the summary are written in the blocks, so the block works with any list. The toolbar and the footer disappear when their block is empty.

```twig
<twig:ListingPage title="Users" description="People who can sign in.">
    <twig:block name="actions">
        <twig:Button>
            New user
        </twig:Button>
    </twig:block>
    <twig:block name="toolbar">
        <twig:SearchForm resetHref="#" />
    </twig:block>
    <twig:block name="content">
        <twig:Table>
            <twig:Table:Header>
                <twig:Table:Row>
                    <twig:Table:Head>
                        Name
                    </twig:Table:Head>
                    <twig:Table:Head>
                        Email
                    </twig:Table:Head>
                    <twig:Table:Head>
                        Status
                    </twig:Table:Head>
                </twig:Table:Row>
            </twig:Table:Header>
            <twig:Table:Body>
                <twig:Table:Row>
                    <twig:Table:Cell class="font-medium">
                        Alice Martin
                    </twig:Table:Cell>
                    <twig:Table:Cell>
                        alice@example.com
                    </twig:Table:Cell>
                    <twig:Table:Cell>
                        <twig:Badge variant="success">
                            Active
                        </twig:Badge>
                    </twig:Table:Cell>
                </twig:Table:Row>
                <twig:Table:Row>
                    <twig:Table:Cell class="font-medium">
                        Bob Durand
                    </twig:Table:Cell>
                    <twig:Table:Cell>
                        bob@example.com
                    </twig:Table:Cell>
                    <twig:Table:Cell>
                        <twig:Badge variant="destructive">
                            Blocked
                        </twig:Badge>
                    </twig:Table:Cell>
                </twig:Table:Row>
                <twig:Table:Row>
                    <twig:Table:Cell class="font-medium">
                        Chloé Petit
                    </twig:Table:Cell>
                    <twig:Table:Cell>
                        chloe@example.com
                    </twig:Table:Cell>
                    <twig:Table:Cell>
                        <twig:Badge variant="success">
                            Active
                        </twig:Badge>
                    </twig:Table:Cell>
                </twig:Table:Row>
            </twig:Table:Body>
        </twig:Table>
    </twig:block>
    <twig:block name="footer">
        <twig:ResultsSummary :from="1" :to="3" :total="3" />
    </twig:block>
</twig:ListingPage>
```

The card defines one horizontal gutter, the `--listing-page-gutter` custom property (`1rem`, then `1.5rem` from the `md` breakpoint). The toolbar, the padded content and the footer use it, and when `contentBleed` is on the first and last cells of a table take it too, so the search, the first column and the summary start at the same distance from the edge. The Table of the shadcn kit is not changed: the card styles its cells from the outside. A toolbar placed outside the card sits on the edge of the card instead.

## Examples

### Default

<!-- height: 520 -->

```twig
<twig:ListingPage title="Users" description="People who can sign in.">
    <twig:block name="actions">
        <twig:Button>
            New user
        </twig:Button>
    </twig:block>
    <twig:block name="toolbar">
        <twig:SearchForm resetHref="#" />
    </twig:block>
    <twig:block name="content">
        <twig:Table>
            <twig:Table:Header>
                <twig:Table:Row>
                    <twig:Table:Head>
                        Name
                    </twig:Table:Head>
                    <twig:Table:Head>
                        Email
                    </twig:Table:Head>
                    <twig:Table:Head>
                        Status
                    </twig:Table:Head>
                </twig:Table:Row>
            </twig:Table:Header>
            <twig:Table:Body>
                <twig:Table:Row>
                    <twig:Table:Cell class="font-medium">
                        Alice Martin
                    </twig:Table:Cell>
                    <twig:Table:Cell>
                        alice@example.com
                    </twig:Table:Cell>
                    <twig:Table:Cell>
                        <twig:Badge variant="success">
                            Active
                        </twig:Badge>
                    </twig:Table:Cell>
                </twig:Table:Row>
                <twig:Table:Row>
                    <twig:Table:Cell class="font-medium">
                        Bob Durand
                    </twig:Table:Cell>
                    <twig:Table:Cell>
                        bob@example.com
                    </twig:Table:Cell>
                    <twig:Table:Cell>
                        <twig:Badge variant="destructive">
                            Blocked
                        </twig:Badge>
                    </twig:Table:Cell>
                </twig:Table:Row>
                <twig:Table:Row>
                    <twig:Table:Cell class="font-medium">
                        Chloé Petit
                    </twig:Table:Cell>
                    <twig:Table:Cell>
                        chloe@example.com
                    </twig:Table:Cell>
                    <twig:Table:Cell>
                        <twig:Badge variant="success">
                            Active
                        </twig:Badge>
                    </twig:Table:Cell>
                </twig:Table:Row>
            </twig:Table:Body>
        </twig:Table>
    </twig:block>
    <twig:block name="footer">
        <twig:ResultsSummary :from="1" :to="3" :total="3" />
    </twig:block>
</twig:ListingPage>
```

### Empty State

`empty` shows the empty state instead of the results; the toolbar stays, so the search can be changed.

<!-- height: 420 -->

```twig
<twig:ListingPage title="Users" empty emptyTitle="No user found" emptyDescription="Nobody matches this search.">
    <twig:block name="toolbar">
        <twig:SearchForm resetHref="#" />
    </twig:block>
</twig:ListingPage>
```

### Custom Empty State

The `empty` block replaces the default empty state.

<!-- height: 420 -->

```twig
<twig:ListingPage title="Users" empty>
    <twig:block name="actions">
        <twig:Button>
            New user
        </twig:Button>
    </twig:block>
    <twig:block name="toolbar">
        <twig:SearchForm resetHref="#" />
    </twig:block>
    <twig:block name="empty">
        <twig:Empty class="border-0">
            <twig:Empty:Header>
                <twig:Empty:Title>
                    Invite your first user
                </twig:Empty:Title>
                <twig:Empty:Description>
                    Users you invite will be listed here.
                </twig:Empty:Description>
            </twig:Empty:Header>
        </twig:Empty>
    </twig:block>
</twig:ListingPage>
```

### Toolbar Inside The Card Padding

`toolbarBleed` false puts the toolbar inside the padding of the card instead of a band across it.

<!-- height: 520 -->

```twig
<twig:ListingPage title="Users" :toolbarBleed="false">
    <twig:block name="toolbar">
        <twig:SearchForm resetHref="#" />
    </twig:block>
    <twig:block name="content">
        <twig:Table>
            <twig:Table:Header>
                <twig:Table:Row>
                    <twig:Table:Head>
                        Name
                    </twig:Table:Head>
                    <twig:Table:Head>
                        Email
                    </twig:Table:Head>
                    <twig:Table:Head>
                        Status
                    </twig:Table:Head>
                </twig:Table:Row>
            </twig:Table:Header>
            <twig:Table:Body>
                <twig:Table:Row>
                    <twig:Table:Cell class="font-medium">
                        Alice Martin
                    </twig:Table:Cell>
                    <twig:Table:Cell>
                        alice@example.com
                    </twig:Table:Cell>
                    <twig:Table:Cell>
                        <twig:Badge variant="success">
                            Active
                        </twig:Badge>
                    </twig:Table:Cell>
                </twig:Table:Row>
                <twig:Table:Row>
                    <twig:Table:Cell class="font-medium">
                        Bob Durand
                    </twig:Table:Cell>
                    <twig:Table:Cell>
                        bob@example.com
                    </twig:Table:Cell>
                    <twig:Table:Cell>
                        <twig:Badge variant="destructive">
                            Blocked
                        </twig:Badge>
                    </twig:Table:Cell>
                </twig:Table:Row>
                <twig:Table:Row>
                    <twig:Table:Cell class="font-medium">
                        Chloé Petit
                    </twig:Table:Cell>
                    <twig:Table:Cell>
                        chloe@example.com
                    </twig:Table:Cell>
                    <twig:Table:Cell>
                        <twig:Badge variant="success">
                            Active
                        </twig:Badge>
                    </twig:Table:Cell>
                </twig:Table:Row>
            </twig:Table:Body>
        </twig:Table>
    </twig:block>
    <twig:block name="footer">
        <twig:ResultsSummary :from="1" :to="3" :total="3" />
    </twig:block>
</twig:ListingPage>
```

### Toolbar Outside The Card

`toolbarPosition="outside"` puts the toolbar between the header and the card, with no band: the search sits on the page background and only the results are in the card.

<!-- height: 520 -->

```twig
<twig:ListingPage title="Users" toolbarPosition="outside">
    <twig:block name="toolbar">
        <twig:SearchForm resetHref="#" />
    </twig:block>
    <twig:block name="content">
        <twig:Table>
            <twig:Table:Header>
                <twig:Table:Row>
                    <twig:Table:Head>
                        Name
                    </twig:Table:Head>
                    <twig:Table:Head>
                        Email
                    </twig:Table:Head>
                </twig:Table:Row>
            </twig:Table:Header>
            <twig:Table:Body>
                <twig:Table:Row>
                    <twig:Table:Cell class="font-medium">
                        Alice Martin
                    </twig:Table:Cell>
                    <twig:Table:Cell>
                        alice@example.com
                    </twig:Table:Cell>
                </twig:Table:Row>
            </twig:Table:Body>
        </twig:Table>
    </twig:block>
</twig:ListingPage>
```

### Padded Content

`contentBleed` false adds padding around the results, for a list that is not a table.

<!-- height: 360 -->

```twig
<twig:ListingPage title="Teams" :contentBleed="false">
    <twig:block name="toolbar">
        <twig:SearchForm resetHref="#" />
    </twig:block>
    <twig:block name="content">
        <p class="text-sm">
            Any content: cards, a list, a grid.
        </p>
    </twig:block>
</twig:ListingPage>
```

### Custom Header

The `header` block replaces the whole title row.

<!-- height: 520 -->

```twig
<twig:ListingPage>
    <twig:block name="header">
        <twig:Badge variant="outline">
            3 users
        </twig:Badge>
        <twig:Button variant="outline">
            Export
        </twig:Button>
    </twig:block>
    <twig:block name="toolbar">
        <twig:SearchForm resetHref="#" />
    </twig:block>
    <twig:block name="content">
        <twig:Table>
            <twig:Table:Header>
                <twig:Table:Row>
                    <twig:Table:Head>
                        Name
                    </twig:Table:Head>
                    <twig:Table:Head>
                        Email
                    </twig:Table:Head>
                    <twig:Table:Head>
                        Status
                    </twig:Table:Head>
                </twig:Table:Row>
            </twig:Table:Header>
            <twig:Table:Body>
                <twig:Table:Row>
                    <twig:Table:Cell class="font-medium">
                        Alice Martin
                    </twig:Table:Cell>
                    <twig:Table:Cell>
                        alice@example.com
                    </twig:Table:Cell>
                    <twig:Table:Cell>
                        <twig:Badge variant="success">
                            Active
                        </twig:Badge>
                    </twig:Table:Cell>
                </twig:Table:Row>
                <twig:Table:Row>
                    <twig:Table:Cell class="font-medium">
                        Bob Durand
                    </twig:Table:Cell>
                    <twig:Table:Cell>
                        bob@example.com
                    </twig:Table:Cell>
                    <twig:Table:Cell>
                        <twig:Badge variant="destructive">
                            Blocked
                        </twig:Badge>
                    </twig:Table:Cell>
                </twig:Table:Row>
                <twig:Table:Row>
                    <twig:Table:Cell class="font-medium">
                        Chloé Petit
                    </twig:Table:Cell>
                    <twig:Table:Cell>
                        chloe@example.com
                    </twig:Table:Cell>
                    <twig:Table:Cell>
                        <twig:Badge variant="success">
                            Active
                        </twig:Badge>
                    </twig:Table:Cell>
                </twig:Table:Row>
            </twig:Table:Body>
        </twig:Table>
    </twig:block>
</twig:ListingPage>
```

### Dialogs

The `dialogs` block comes after the page: put the confirmation dialogs there. The block never renders one itself.

<!-- height: 520 -->

```twig
<twig:ListingPage title="Users">
    <twig:block name="content">
        <twig:Table>
            <twig:Table:Header>
                <twig:Table:Row>
                    <twig:Table:Head>
                        Name
                    </twig:Table:Head>
                    <twig:Table:Head>
                        Email
                    </twig:Table:Head>
                    <twig:Table:Head>
                        Status
                    </twig:Table:Head>
                </twig:Table:Row>
            </twig:Table:Header>
            <twig:Table:Body>
                <twig:Table:Row>
                    <twig:Table:Cell class="font-medium">
                        Alice Martin
                    </twig:Table:Cell>
                    <twig:Table:Cell>
                        alice@example.com
                    </twig:Table:Cell>
                    <twig:Table:Cell>
                        <twig:Badge variant="success">
                            Active
                        </twig:Badge>
                    </twig:Table:Cell>
                </twig:Table:Row>
                <twig:Table:Row>
                    <twig:Table:Cell class="font-medium">
                        Bob Durand
                    </twig:Table:Cell>
                    <twig:Table:Cell>
                        bob@example.com
                    </twig:Table:Cell>
                    <twig:Table:Cell>
                        <twig:Badge variant="destructive">
                            Blocked
                        </twig:Badge>
                    </twig:Table:Cell>
                </twig:Table:Row>
                <twig:Table:Row>
                    <twig:Table:Cell class="font-medium">
                        Chloé Petit
                    </twig:Table:Cell>
                    <twig:Table:Cell>
                        chloe@example.com
                    </twig:Table:Cell>
                    <twig:Table:Cell>
                        <twig:Badge variant="success">
                            Active
                        </twig:Badge>
                    </twig:Table:Cell>
                </twig:Table:Row>
            </twig:Table:Body>
        </twig:Table>
    </twig:block>
    <twig:block name="dialogs">
        <p class="text-xs text-muted-foreground">
            Dialogs are rendered here.
        </p>
    </twig:block>
</twig:ListingPage>
```

### Another Gutter

The gutter is a custom property of the card: give it another value with `cardClass`.

<!-- height: 520 -->

```twig
<twig:ListingPage title="Users" cardClass="[--listing-page-gutter:2rem] md:[--listing-page-gutter:2.5rem]">
    <twig:block name="toolbar">
        <twig:SearchForm resetHref="#" />
    </twig:block>
    <twig:block name="content">
        <twig:Table>
            <twig:Table:Header>
                <twig:Table:Row>
                    <twig:Table:Head>
                        Name
                    </twig:Table:Head>
                    <twig:Table:Head>
                        Email
                    </twig:Table:Head>
                </twig:Table:Row>
            </twig:Table:Header>
            <twig:Table:Body>
                <twig:Table:Row>
                    <twig:Table:Cell class="font-medium">
                        Alice Martin
                    </twig:Table:Cell>
                    <twig:Table:Cell>
                        alice@example.com
                    </twig:Table:Cell>
                </twig:Table:Row>
            </twig:Table:Body>
        </twig:Table>
    </twig:block>
    <twig:block name="footer">
        <twig:ResultsSummary :from="1" :to="1" :total="1" />
    </twig:block>
</twig:ListingPage>
```

### Overriding Classes

Every part takes classes: they are merged with the defaults, and a conflicting utility replaces the default one.

<!-- height: 520 -->

```twig
<twig:ListingPage
    title="Users"
    cardClass="border-primary/40 shadow-md"
    toolbarClass="bg-primary/5"
    footerClass="bg-muted/30"
>
    <twig:block name="toolbar">
        <twig:SearchForm resetHref="#" />
    </twig:block>
    <twig:block name="content">
        <twig:Table>
            <twig:Table:Header>
                <twig:Table:Row>
                    <twig:Table:Head>
                        Name
                    </twig:Table:Head>
                    <twig:Table:Head>
                        Email
                    </twig:Table:Head>
                    <twig:Table:Head>
                        Status
                    </twig:Table:Head>
                </twig:Table:Row>
            </twig:Table:Header>
            <twig:Table:Body>
                <twig:Table:Row>
                    <twig:Table:Cell class="font-medium">
                        Alice Martin
                    </twig:Table:Cell>
                    <twig:Table:Cell>
                        alice@example.com
                    </twig:Table:Cell>
                    <twig:Table:Cell>
                        <twig:Badge variant="success">
                            Active
                        </twig:Badge>
                    </twig:Table:Cell>
                </twig:Table:Row>
                <twig:Table:Row>
                    <twig:Table:Cell class="font-medium">
                        Bob Durand
                    </twig:Table:Cell>
                    <twig:Table:Cell>
                        bob@example.com
                    </twig:Table:Cell>
                    <twig:Table:Cell>
                        <twig:Badge variant="destructive">
                            Blocked
                        </twig:Badge>
                    </twig:Table:Cell>
                </twig:Table:Row>
                <twig:Table:Row>
                    <twig:Table:Cell class="font-medium">
                        Chloé Petit
                    </twig:Table:Cell>
                    <twig:Table:Cell>
                        chloe@example.com
                    </twig:Table:Cell>
                    <twig:Table:Cell>
                        <twig:Badge variant="success">
                            Active
                        </twig:Badge>
                    </twig:Table:Cell>
                </twig:Table:Row>
            </twig:Table:Body>
        </twig:Table>
    </twig:block>
    <twig:block name="footer">
        <twig:ResultsSummary :from="1" :to="3" :total="3" />
    </twig:block>
</twig:ListingPage>
```

## Accessibility

- The title is the `h1` of the page; replace the `header` block when the page already has one.
- The toolbar holds a form with the `search` role (see `SearchForm`).

## API

### `<twig:ListingPage>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `''` | The title of the default header. |
| `description` | `string` | `''` | The text under the title. |
| `empty` | `bool` | `false` | Shows the empty state instead of the content. |
| `emptyTitle` | `string` | `'No results'` | The title of the default empty state. |
| `emptyDescription` | `string` | `'Try another search or remove a filter.'` | The text of the default empty state. |
| `emptyIcon` | `string` | `'lucide:search-x'` | The icon of the default empty state. |
| `toolbarPosition` | `string` | `'inside'` | `inside` puts the toolbar in the card, `outside` between the header and the card. |
| `toolbarBleed` | `bool` | `true` | Inside only: the toolbar band spans the whole card. |
| `contentBleed` | `bool` | `true` | The results touch the edges of the card. |
| `cardClass` | `string` | `''` | Classes added to the card. |
| `headerClass` | `string` | `''` | Classes added to the header. |
| `toolbarClass` | `string` | `''` | Classes added to the toolbar. |
| `contentClass` | `string` | `''` | Classes added to the results. |
| `footerClass` | `string` | `''` | Classes added to the footer. |

| Block | Description |
| --- | --- |
| `header` | Replaces the title row; its `actions` block is the right side of the default one. |
| `actions` | The buttons next to the title. |
| `toolbar` | The search form and the filters; hidden when empty. |
| `content` | The results: a table, a list. |
| `empty` | Replaces the default empty state. |
| `footer` | The summary and the pagination; hidden when empty. |
| `dialogs` | After the page: confirmation dialogs and sheets. |
