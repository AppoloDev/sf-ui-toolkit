# Sticky Bar

> A bar of actions stuck to the bottom of the page while the content scrolls. Inside a PageLayout with an inset or floating sidebar it becomes a rounded floating bar; everywhere else it is a full width bar.
<!-- category: Layout -->

## Installation

- button
- card (for the examples)
- badge (for the examples)
- input (for the examples)
- sidebar and sheet (for the PageLayout examples, this kit's `page-layout`)

## Usage

Put `StickyBar` at the end of the page content, in the same flow as the form. The default slot holds the actions, the `start` block a status or a hint. With `variant="auto"` the bar adapts to the layout around it: floating and rounded next to an inset or floating `Sidebar`, full width with a top border in any other layout. Force one look with `variant="full"` or `variant="floating"`.

```twig
<twig:StickyBar>
    <twig:block name="start">
        Unsaved changes
    </twig:block>
    <twig:Button variant="outline">
        Cancel
    </twig:Button>
    <twig:Button>
        Save
    </twig:Button>
</twig:StickyBar>
```

## Examples

### Inset Sidebar

Rounded and floating: the bar follows the inset layout.

<!-- height: 480 -->

```twig
<twig:PageLayout variant="inset" cookieName="" embedded minHeight="420px">
    <twig:block name="sidebar">
        <twig:Sidebar:Content>
            <twig:Sidebar:Group>
                <twig:Sidebar:GroupContent>
                    <twig:Sidebar:Menu>
                        <twig:Sidebar:MenuItem>
                            <twig:Sidebar:MenuButton as="a" href="#" active>
                                Settings
                            </twig:Sidebar:MenuButton>
                        </twig:Sidebar:MenuItem>
                    </twig:Sidebar:Menu>
                </twig:Sidebar:GroupContent>
            </twig:Sidebar:Group>
        </twig:Sidebar:Content>
    </twig:block>
    <twig:block name="header">
        Project settings
    </twig:block>
    <twig:block name="content">
        <twig:Card>
            <twig:Card:Header>
                <twig:Card:Title>
                    General
                </twig:Card:Title>
                <twig:Card:Description>
                    Name and visibility of the project.
                </twig:Card:Description>
            </twig:Card:Header>
            <twig:Card:Content class="h-96">
                <twig:Input value="Atlas" aria-label="Name" />
            </twig:Card:Content>
        </twig:Card>
        <twig:StickyBar>
            <twig:block name="start">
                <twig:Badge variant="warning">
                    Unsaved changes
                </twig:Badge>
            </twig:block>
            <twig:Button variant="outline">
                Cancel
            </twig:Button>
            <twig:Button>
                Save
            </twig:Button>
        </twig:StickyBar>
    </twig:block>
</twig:PageLayout>
```

### Plain Sidebar

Full width: the sidebar is a plain column, so the bar spans the content.

<!-- height: 480 -->

```twig
<twig:PageLayout variant="sidebar" cookieName="" embedded minHeight="420px">
    <twig:block name="sidebar">
        <twig:Sidebar:Content>
            <twig:Sidebar:Group>
                <twig:Sidebar:GroupContent>
                    <twig:Sidebar:Menu>
                        <twig:Sidebar:MenuItem>
                            <twig:Sidebar:MenuButton as="a" href="#" active>
                                Settings
                            </twig:Sidebar:MenuButton>
                        </twig:Sidebar:MenuItem>
                    </twig:Sidebar:Menu>
                </twig:Sidebar:GroupContent>
            </twig:Sidebar:Group>
        </twig:Sidebar:Content>
    </twig:block>
    <twig:block name="header">
        Project settings
    </twig:block>
    <twig:block name="content">
        <twig:Card>
            <twig:Card:Header>
                <twig:Card:Title>
                    General
                </twig:Card:Title>
                <twig:Card:Description>
                    Name and visibility of the project.
                </twig:Card:Description>
            </twig:Card:Header>
            <twig:Card:Content class="h-96">
                <twig:Input value="Atlas" aria-label="Name" />
            </twig:Card:Content>
        </twig:Card>
        <twig:StickyBar>
            <twig:block name="start">
                <twig:Badge variant="warning">
                    Unsaved changes
                </twig:Badge>
            </twig:block>
            <twig:Button variant="outline">
                Cancel
            </twig:Button>
            <twig:Button>
                Save
            </twig:Button>
        </twig:StickyBar>
    </twig:block>
</twig:PageLayout>
```

### Forced Floating

`variant="floating"` keeps the rounded bar whatever the layout.

<!-- height: 480 -->

```twig
<twig:PageLayout variant="sidebar" cookieName="" embedded minHeight="420px">
    <twig:block name="sidebar">
        <twig:Sidebar:Content>
            <twig:Sidebar:Group>
                <twig:Sidebar:GroupContent>
                    <twig:Sidebar:Menu>
                        <twig:Sidebar:MenuItem>
                            <twig:Sidebar:MenuButton as="a" href="#" active>
                                Settings
                            </twig:Sidebar:MenuButton>
                        </twig:Sidebar:MenuItem>
                    </twig:Sidebar:Menu>
                </twig:Sidebar:GroupContent>
            </twig:Sidebar:Group>
        </twig:Sidebar:Content>
    </twig:block>
    <twig:block name="header">
        Project settings
    </twig:block>
    <twig:block name="content">
        <twig:Card>
            <twig:Card:Header>
                <twig:Card:Title>
                    General
                </twig:Card:Title>
                <twig:Card:Description>
                    Name and visibility of the project.
                </twig:Card:Description>
            </twig:Card:Header>
            <twig:Card:Content class="h-96">
                <twig:Input value="Atlas" aria-label="Name" />
            </twig:Card:Content>
        </twig:Card>
        <twig:StickyBar variant="floating">
            <twig:block name="start">
                <twig:Badge variant="warning">
                    Unsaved changes
                </twig:Badge>
            </twig:block>
            <twig:Button variant="outline">
                Cancel
            </twig:Button>
            <twig:Button>
                Save
            </twig:Button>
        </twig:StickyBar>
    </twig:block>
</twig:PageLayout>
```

### Forced Full Width

`variant="full"` keeps the full width bar in an inset layout.

<!-- height: 480 -->

```twig
<twig:PageLayout variant="inset" cookieName="" embedded minHeight="420px">
    <twig:block name="sidebar">
        <twig:Sidebar:Content>
            <twig:Sidebar:Group>
                <twig:Sidebar:GroupContent>
                    <twig:Sidebar:Menu>
                        <twig:Sidebar:MenuItem>
                            <twig:Sidebar:MenuButton as="a" href="#" active>
                                Settings
                            </twig:Sidebar:MenuButton>
                        </twig:Sidebar:MenuItem>
                    </twig:Sidebar:Menu>
                </twig:Sidebar:GroupContent>
            </twig:Sidebar:Group>
        </twig:Sidebar:Content>
    </twig:block>
    <twig:block name="header">
        Project settings
    </twig:block>
    <twig:block name="content">
        <twig:Card>
            <twig:Card:Header>
                <twig:Card:Title>
                    General
                </twig:Card:Title>
                <twig:Card:Description>
                    Name and visibility of the project.
                </twig:Card:Description>
            </twig:Card:Header>
            <twig:Card:Content class="h-96">
                <twig:Input value="Atlas" aria-label="Name" />
            </twig:Card:Content>
        </twig:Card>
        <twig:StickyBar variant="full">
            <twig:block name="start">
                <twig:Badge variant="warning">
                    Unsaved changes
                </twig:Badge>
            </twig:block>
            <twig:Button variant="outline">
                Cancel
            </twig:Button>
            <twig:Button>
                Save
            </twig:Button>
        </twig:StickyBar>
    </twig:block>
</twig:PageLayout>
```

## Accessibility

- The bar is a `region` named by `label`, so it can be reached from the landmarks list.
- It stays in the tab order at its place in the page; the buttons keep their own labels.
- The blurred background keeps the text readable over the content that scrolls under it.

## API

### `<twig:StickyBar>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'auto', 'full', 'floating'` | `'auto'` | Full width bar, floating rounded bar, or follow the layout (floating in an inset or floating PageLayout). |
| `bleed` | `bool` | `true` | Let a full width bar reach the edges of the page content, cancelling its padding. |
| `label` | `string` | `'Actions'` | Accessible name of the bar. |

| Block | Description |
| --- | --- |
| `default` | The actions, on the end side. |
| `start` | What goes on the start side, such as a status or a hint. |
