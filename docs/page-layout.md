# Page Layout

> Page layout with a sidebar (inset, plain or floating) or a top navigation bar: header, content width, sticky header, footer and a mobile menu. Every region is a slot.
<!-- category: Layout -->

## Installation

- sidebar
- sheet
- button
- breadcrumb (for the examples)
- navigation-menu (for the top navigation)
- avatar (for some examples)
- badge (this kit, for one example)
- theme-toggle (this kit, for one example)

## Usage

`PageLayout` places the regions of a page and leaves their content to you. The sidebar variants build on the official `Sidebar` (its provider, toggle, saved state, keyboard shortcut and drawer on small screens), so install it first.

<!-- height: 360 -->

```twig
<twig:PageLayout variant="inset" cookieName="" embedded minHeight="320px">
    <twig:block name="sidebar">
        <twig:Sidebar:Content>
            <twig:Sidebar:Group>
                <twig:Sidebar:GroupContent>
                    <twig:Sidebar:Menu>
                        <twig:Sidebar:MenuItem>
                            <twig:Sidebar:MenuButton as="a" href="#" active>
                                Dashboard
                            </twig:Sidebar:MenuButton>
                        </twig:Sidebar:MenuItem>
                    </twig:Sidebar:Menu>
                </twig:Sidebar:GroupContent>
            </twig:Sidebar:Group>
        </twig:Sidebar:Content>
    </twig:block>
    <twig:block name="header">
        Dashboard
    </twig:block>
    <p class="text-sm text-muted-foreground">
        Page content
    </p>
</twig:PageLayout>
```

| Slot | Variants | What goes in |
| --- | --- | --- |
| `sidebar` | inset, sidebar, floating | `Sidebar:Header`, `Sidebar:Content`, `Sidebar:Footer` |
| `header` | inset, sidebar, floating | A breadcrumb or a title, next to the sidebar toggle |
| `brand` | top-nav | The logo and the name |
| `nav` | top-nav | The navigation, from `md` up (a `NavigationMenu`) |
| `mobile` | top-nav | The navigation of the drawer below `md`; without it there is no menu button |
| `actions` | all | The right end of the header |
| `footer` | all | Below the content |

For a rail of icons with a navigation panel, use `AppShell` (see "Extending").

## Examples

### Inset Sidebar

`variant="inset"`: the page is a rounded panel next to the sidebar, which keeps the screen light. The header holds the sidebar toggle (Ctrl or Cmd+B) and your own title area; below `md` the sidebar opens as a drawer.

<!-- height: 480 -->

```twig
<twig:PageLayout variant="inset" cookieName="" embedded minHeight="440px">
<twig:block name="sidebar">
    <twig:Sidebar:Header>
        <twig:Sidebar:Menu>
            <twig:Sidebar:MenuItem>
                <twig:Sidebar:MenuButton as="a" href="#" size="lg">
                    <div class="flex size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                        <twig:ux:icon name="lucide:command" class="size-4" aria-hidden="true" />
                    </div>
                    <span class="font-medium">
                        Acme Inc.
                    </span>
                </twig:Sidebar:MenuButton>
            </twig:Sidebar:MenuItem>
        </twig:Sidebar:Menu>
    </twig:Sidebar:Header>
        <twig:Sidebar:Content>
            <twig:Sidebar:Group>
                <twig:Sidebar:GroupLabel>
                    Platform
                </twig:Sidebar:GroupLabel>
                <twig:Sidebar:GroupContent>
                    <twig:Sidebar:Menu>
                        <twig:Sidebar:MenuItem>
                            <twig:Sidebar:MenuButton as="a" href="#" active>
                                <twig:ux:icon name="lucide:layout-dashboard" aria-hidden="true" />
                                <span>
                                    Dashboard
                                </span>
                            </twig:Sidebar:MenuButton>
                        </twig:Sidebar:MenuItem>
                        <twig:Sidebar:MenuItem>
                            <twig:Sidebar:MenuButton as="a" href="#">
                                <twig:ux:icon name="lucide:folder" aria-hidden="true" />
                                <span>
                                    Projects
                                </span>
                            </twig:Sidebar:MenuButton>
                        </twig:Sidebar:MenuItem>
                        <twig:Sidebar:MenuItem>
                            <twig:Sidebar:MenuButton as="a" href="#">
                                <twig:ux:icon name="lucide:users" aria-hidden="true" />
                                <span>
                                    Team
                                </span>
                            </twig:Sidebar:MenuButton>
                        </twig:Sidebar:MenuItem>
                    </twig:Sidebar:Menu>
                </twig:Sidebar:GroupContent>
            </twig:Sidebar:Group>
            <twig:Sidebar:Group>
                <twig:Sidebar:GroupLabel>
                    Projects
                </twig:Sidebar:GroupLabel>
                <twig:Sidebar:GroupContent>
                    <twig:Sidebar:Menu>
                        <twig:Sidebar:MenuItem>
                            <twig:Sidebar:MenuButton as="a" href="#" active>
                                <twig:ux:icon name="lucide:map" aria-hidden="true" />
                                <span>
                                    Website redesign
                                </span>
                            </twig:Sidebar:MenuButton>
                        </twig:Sidebar:MenuItem>
                        <twig:Sidebar:MenuItem>
                            <twig:Sidebar:MenuButton as="a" href="#">
                                <twig:ux:icon name="lucide:chart-line" aria-hidden="true" />
                                <span>
                                    Sales and marketing
                                </span>
                            </twig:Sidebar:MenuButton>
                        </twig:Sidebar:MenuItem>
                    </twig:Sidebar:Menu>
                </twig:Sidebar:GroupContent>
            </twig:Sidebar:Group>
        </twig:Sidebar:Content>
    </twig:block>
    <twig:block name="header">
        <twig:Breadcrumb>
            <twig:Breadcrumb:List>
                <twig:Breadcrumb:Item>
                    <twig:Breadcrumb:Link href="#">
                        Platform
                    </twig:Breadcrumb:Link>
                </twig:Breadcrumb:Item>
                <twig:Breadcrumb:Separator />
                <twig:Breadcrumb:Item>
                    <twig:Breadcrumb:Page>
                        Dashboard
                    </twig:Breadcrumb:Page>
                </twig:Breadcrumb:Item>
            </twig:Breadcrumb:List>
        </twig:Breadcrumb>
    </twig:block>
    <div class="grid gap-4 md:grid-cols-3">
        <div class="aspect-video rounded-xl bg-muted/50"></div>
        <div class="aspect-video rounded-xl bg-muted/50"></div>
        <div class="aspect-video rounded-xl bg-muted/50"></div>
    </div>
</twig:PageLayout>
```

### Plain Sidebar

`variant="sidebar"` joins the sidebar to the page with a border; `actions` is the right end of the header; `footer` sits under the content.

<!-- height: 480 -->

```twig
<twig:PageLayout variant="sidebar" cookieName="" embedded minHeight="440px">
<twig:block name="sidebar">
    <twig:Sidebar:Header>
        <twig:Sidebar:Menu>
            <twig:Sidebar:MenuItem>
                <twig:Sidebar:MenuButton as="a" href="#" size="lg">
                    <div class="flex size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                        <twig:ux:icon name="lucide:command" class="size-4" aria-hidden="true" />
                    </div>
                    <span class="font-medium">
                        Acme Inc.
                    </span>
                </twig:Sidebar:MenuButton>
            </twig:Sidebar:MenuItem>
        </twig:Sidebar:Menu>
    </twig:Sidebar:Header>
        <twig:Sidebar:Content>
            <twig:Sidebar:Group>
                <twig:Sidebar:GroupLabel>
                    Platform
                </twig:Sidebar:GroupLabel>
                <twig:Sidebar:GroupContent>
                    <twig:Sidebar:Menu>
                        <twig:Sidebar:MenuItem>
                            <twig:Sidebar:MenuButton as="a" href="#" active>
                                <twig:ux:icon name="lucide:layout-dashboard" aria-hidden="true" />
                                <span>
                                    Dashboard
                                </span>
                            </twig:Sidebar:MenuButton>
                        </twig:Sidebar:MenuItem>
                        <twig:Sidebar:MenuItem>
                            <twig:Sidebar:MenuButton as="a" href="#">
                                <twig:ux:icon name="lucide:folder" aria-hidden="true" />
                                <span>
                                    Projects
                                </span>
                            </twig:Sidebar:MenuButton>
                        </twig:Sidebar:MenuItem>
                        <twig:Sidebar:MenuItem>
                            <twig:Sidebar:MenuButton as="a" href="#">
                                <twig:ux:icon name="lucide:users" aria-hidden="true" />
                                <span>
                                    Team
                                </span>
                            </twig:Sidebar:MenuButton>
                        </twig:Sidebar:MenuItem>
                    </twig:Sidebar:Menu>
                </twig:Sidebar:GroupContent>
            </twig:Sidebar:Group>
        </twig:Sidebar:Content>
        <twig:Sidebar:Footer>
            <twig:Sidebar:Menu>
                <twig:Sidebar:MenuItem>
                    <twig:Sidebar:MenuButton as="a" href="#">
                        <twig:ux:icon name="lucide:settings" aria-hidden="true" />
                        <span>
                            Settings
                        </span>
                    </twig:Sidebar:MenuButton>
                </twig:Sidebar:MenuItem>
            </twig:Sidebar:Menu>
        </twig:Sidebar:Footer>
    </twig:block>
    <twig:block name="header">
        <twig:Breadcrumb>
            <twig:Breadcrumb:List>
                <twig:Breadcrumb:Item>
                    <twig:Breadcrumb:Link href="#">
                        Platform
                    </twig:Breadcrumb:Link>
                </twig:Breadcrumb:Item>
                <twig:Breadcrumb:Separator />
                <twig:Breadcrumb:Item>
                    <twig:Breadcrumb:Page>
                        Dashboard
                    </twig:Breadcrumb:Page>
                </twig:Breadcrumb:Item>
            </twig:Breadcrumb:List>
        </twig:Breadcrumb>
    </twig:block>
    <twig:block name="actions">
        <twig:Button variant="outline" size="sm">
            Share
        </twig:Button>
    </twig:block>
    <twig:block name="footer">
        <p class="text-sm text-muted-foreground">
            © 2026 Acme Inc.
        </p>
    </twig:block>
    <div class="grid gap-4 md:grid-cols-3">
        <div class="aspect-video rounded-xl bg-muted/50"></div>
        <div class="aspect-video rounded-xl bg-muted/50"></div>
        <div class="aspect-video rounded-xl bg-muted/50"></div>
    </div>
</twig:PageLayout>
```

### Floating Sidebar

`variant="floating"`: the sidebar is a card with a margin around it.

<!-- height: 480 -->

```twig
<twig:PageLayout variant="floating" cookieName="" embedded minHeight="440px">
<twig:block name="sidebar">
    <twig:Sidebar:Header>
        <twig:Sidebar:Menu>
            <twig:Sidebar:MenuItem>
                <twig:Sidebar:MenuButton as="a" href="#" size="lg">
                    <div class="flex size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                        <twig:ux:icon name="lucide:command" class="size-4" aria-hidden="true" />
                    </div>
                    <span class="font-medium">
                        Acme Inc.
                    </span>
                </twig:Sidebar:MenuButton>
            </twig:Sidebar:MenuItem>
        </twig:Sidebar:Menu>
    </twig:Sidebar:Header>
        <twig:Sidebar:Content>
            <twig:Sidebar:Group>
                <twig:Sidebar:GroupLabel>
                    Platform
                </twig:Sidebar:GroupLabel>
                <twig:Sidebar:GroupContent>
                    <twig:Sidebar:Menu>
                        <twig:Sidebar:MenuItem>
                            <twig:Sidebar:MenuButton as="a" href="#" active>
                                <twig:ux:icon name="lucide:layout-dashboard" aria-hidden="true" />
                                <span>
                                    Dashboard
                                </span>
                            </twig:Sidebar:MenuButton>
                        </twig:Sidebar:MenuItem>
                        <twig:Sidebar:MenuItem>
                            <twig:Sidebar:MenuButton as="a" href="#">
                                <twig:ux:icon name="lucide:folder" aria-hidden="true" />
                                <span>
                                    Projects
                                </span>
                            </twig:Sidebar:MenuButton>
                        </twig:Sidebar:MenuItem>
                        <twig:Sidebar:MenuItem>
                            <twig:Sidebar:MenuButton as="a" href="#">
                                <twig:ux:icon name="lucide:users" aria-hidden="true" />
                                <span>
                                    Team
                                </span>
                            </twig:Sidebar:MenuButton>
                        </twig:Sidebar:MenuItem>
                    </twig:Sidebar:Menu>
                </twig:Sidebar:GroupContent>
            </twig:Sidebar:Group>
            <twig:Sidebar:Group>
                <twig:Sidebar:GroupLabel>
                    Projects
                </twig:Sidebar:GroupLabel>
                <twig:Sidebar:GroupContent>
                    <twig:Sidebar:Menu>
                        <twig:Sidebar:MenuItem>
                            <twig:Sidebar:MenuButton as="a" href="#" active>
                                <twig:ux:icon name="lucide:map" aria-hidden="true" />
                                <span>
                                    Website redesign
                                </span>
                            </twig:Sidebar:MenuButton>
                        </twig:Sidebar:MenuItem>
                        <twig:Sidebar:MenuItem>
                            <twig:Sidebar:MenuButton as="a" href="#">
                                <twig:ux:icon name="lucide:chart-line" aria-hidden="true" />
                                <span>
                                    Sales and marketing
                                </span>
                            </twig:Sidebar:MenuButton>
                        </twig:Sidebar:MenuItem>
                    </twig:Sidebar:Menu>
                </twig:Sidebar:GroupContent>
            </twig:Sidebar:Group>
        </twig:Sidebar:Content>
    </twig:block>
    <twig:block name="header">
        <twig:Breadcrumb>
            <twig:Breadcrumb:List>
                <twig:Breadcrumb:Item>
                    <twig:Breadcrumb:Link href="#">
                        Platform
                    </twig:Breadcrumb:Link>
                </twig:Breadcrumb:Item>
                <twig:Breadcrumb:Separator />
                <twig:Breadcrumb:Item>
                    <twig:Breadcrumb:Page>
                        Dashboard
                    </twig:Breadcrumb:Page>
                </twig:Breadcrumb:Item>
            </twig:Breadcrumb:List>
        </twig:Breadcrumb>
    </twig:block>
    <div class="grid gap-4 md:grid-cols-3">
        <div class="aspect-video rounded-xl bg-muted/50"></div>
        <div class="aspect-video rounded-xl bg-muted/50"></div>
        <div class="aspect-video rounded-xl bg-muted/50"></div>
    </div>
</twig:PageLayout>
```

### Icons Only

`collapsible="icon"` shrinks the sidebar to its icons instead of hiding it; `defaultOpen` set to `false` starts it that way.

<!-- height: 480 -->

```twig
<twig:PageLayout variant="inset" collapsible="icon" :defaultOpen="false" cookieName="" embedded minHeight="440px">
<twig:block name="sidebar">
    <twig:Sidebar:Header>
        <twig:Sidebar:Menu>
            <twig:Sidebar:MenuItem>
                <twig:Sidebar:MenuButton as="a" href="#" size="lg">
                    <div class="flex size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                        <twig:ux:icon name="lucide:command" class="size-4" aria-hidden="true" />
                    </div>
                    <span class="font-medium">
                        Acme Inc.
                    </span>
                </twig:Sidebar:MenuButton>
            </twig:Sidebar:MenuItem>
        </twig:Sidebar:Menu>
    </twig:Sidebar:Header>
        <twig:Sidebar:Content>
            <twig:Sidebar:Group>
                <twig:Sidebar:GroupLabel>
                    Platform
                </twig:Sidebar:GroupLabel>
                <twig:Sidebar:GroupContent>
                    <twig:Sidebar:Menu>
                        <twig:Sidebar:MenuItem>
                            <twig:Sidebar:MenuButton as="a" href="#" active>
                                <twig:ux:icon name="lucide:layout-dashboard" aria-hidden="true" />
                                <span>
                                    Dashboard
                                </span>
                            </twig:Sidebar:MenuButton>
                        </twig:Sidebar:MenuItem>
                        <twig:Sidebar:MenuItem>
                            <twig:Sidebar:MenuButton as="a" href="#">
                                <twig:ux:icon name="lucide:folder" aria-hidden="true" />
                                <span>
                                    Projects
                                </span>
                            </twig:Sidebar:MenuButton>
                        </twig:Sidebar:MenuItem>
                        <twig:Sidebar:MenuItem>
                            <twig:Sidebar:MenuButton as="a" href="#">
                                <twig:ux:icon name="lucide:users" aria-hidden="true" />
                                <span>
                                    Team
                                </span>
                            </twig:Sidebar:MenuButton>
                        </twig:Sidebar:MenuItem>
                    </twig:Sidebar:Menu>
                </twig:Sidebar:GroupContent>
            </twig:Sidebar:Group>
        </twig:Sidebar:Content>
    </twig:block>
    <twig:block name="header">
        <twig:Breadcrumb>
            <twig:Breadcrumb:List>
                <twig:Breadcrumb:Item>
                    <twig:Breadcrumb:Link href="#">
                        Platform
                    </twig:Breadcrumb:Link>
                </twig:Breadcrumb:Item>
                <twig:Breadcrumb:Separator />
                <twig:Breadcrumb:Item>
                    <twig:Breadcrumb:Page>
                        Dashboard
                    </twig:Breadcrumb:Page>
                </twig:Breadcrumb:Item>
            </twig:Breadcrumb:List>
        </twig:Breadcrumb>
    </twig:block>
    <div class="grid gap-4 md:grid-cols-3">
        <div class="aspect-video rounded-xl bg-muted/50"></div>
        <div class="aspect-video rounded-xl bg-muted/50"></div>
        <div class="aspect-video rounded-xl bg-muted/50"></div>
    </div>
</twig:PageLayout>
```

### Right Sidebar

`side="right"` puts the sidebar on the other edge, for an inspector or a help panel.

<!-- height: 480 -->

```twig
<twig:PageLayout variant="sidebar" side="right" cookieName="" embedded minHeight="440px">
<twig:block name="sidebar">
        <twig:Sidebar:Content>
            <twig:Sidebar:Group>
                <twig:Sidebar:GroupLabel>
                    Details
                </twig:Sidebar:GroupLabel>
                <twig:Sidebar:GroupContent>
                    <twig:Sidebar:Menu>
                        <twig:Sidebar:MenuItem>
                            <twig:Sidebar:MenuButton as="a" href="#" active>
                                <twig:ux:icon name="lucide:info" aria-hidden="true" />
                                <span>
                                    Overview
                                </span>
                            </twig:Sidebar:MenuButton>
                        </twig:Sidebar:MenuItem>
                        <twig:Sidebar:MenuItem>
                            <twig:Sidebar:MenuButton as="a" href="#">
                                <twig:ux:icon name="lucide:history" aria-hidden="true" />
                                <span>
                                    Activity
                                </span>
                            </twig:Sidebar:MenuButton>
                        </twig:Sidebar:MenuItem>
                        <twig:Sidebar:MenuItem>
                            <twig:Sidebar:MenuButton as="a" href="#">
                                <twig:ux:icon name="lucide:settings" aria-hidden="true" />
                                <span>
                                    Settings
                                </span>
                            </twig:Sidebar:MenuButton>
                        </twig:Sidebar:MenuItem>
                    </twig:Sidebar:Menu>
                </twig:Sidebar:GroupContent>
            </twig:Sidebar:Group>
        </twig:Sidebar:Content>
    </twig:block>
    <twig:block name="header">
        <twig:Breadcrumb>
            <twig:Breadcrumb:List>
                <twig:Breadcrumb:Item>
                    <twig:Breadcrumb:Link href="#">
                        Platform
                    </twig:Breadcrumb:Link>
                </twig:Breadcrumb:Item>
                <twig:Breadcrumb:Separator />
                <twig:Breadcrumb:Item>
                    <twig:Breadcrumb:Page>
                        Dashboard
                    </twig:Breadcrumb:Page>
                </twig:Breadcrumb:Item>
            </twig:Breadcrumb:List>
        </twig:Breadcrumb>
    </twig:block>
    <div class="grid gap-4 md:grid-cols-3">
        <div class="aspect-video rounded-xl bg-muted/50"></div>
        <div class="aspect-video rounded-xl bg-muted/50"></div>
        <div class="aspect-video rounded-xl bg-muted/50"></div>
    </div>
</twig:PageLayout>
```

### Narrow Content

`container` limits the width of the content: `wide` (80rem) or `narrow` (48rem), centered. Good for forms and reading.

<!-- height: 480 -->

```twig
<twig:PageLayout variant="inset" container="narrow" cookieName="" embedded minHeight="440px">
<twig:block name="sidebar">
    <twig:Sidebar:Header>
        <twig:Sidebar:Menu>
            <twig:Sidebar:MenuItem>
                <twig:Sidebar:MenuButton as="a" href="#" size="lg">
                    <div class="flex size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                        <twig:ux:icon name="lucide:command" class="size-4" aria-hidden="true" />
                    </div>
                    <span class="font-medium">
                        Acme Inc.
                    </span>
                </twig:Sidebar:MenuButton>
            </twig:Sidebar:MenuItem>
        </twig:Sidebar:Menu>
    </twig:Sidebar:Header>
        <twig:Sidebar:Content>
            <twig:Sidebar:Group>
                <twig:Sidebar:GroupLabel>
                    Platform
                </twig:Sidebar:GroupLabel>
                <twig:Sidebar:GroupContent>
                    <twig:Sidebar:Menu>
                        <twig:Sidebar:MenuItem>
                            <twig:Sidebar:MenuButton as="a" href="#" active>
                                <twig:ux:icon name="lucide:layout-dashboard" aria-hidden="true" />
                                <span>
                                    Dashboard
                                </span>
                            </twig:Sidebar:MenuButton>
                        </twig:Sidebar:MenuItem>
                        <twig:Sidebar:MenuItem>
                            <twig:Sidebar:MenuButton as="a" href="#">
                                <twig:ux:icon name="lucide:folder" aria-hidden="true" />
                                <span>
                                    Projects
                                </span>
                            </twig:Sidebar:MenuButton>
                        </twig:Sidebar:MenuItem>
                        <twig:Sidebar:MenuItem>
                            <twig:Sidebar:MenuButton as="a" href="#">
                                <twig:ux:icon name="lucide:users" aria-hidden="true" />
                                <span>
                                    Team
                                </span>
                            </twig:Sidebar:MenuButton>
                        </twig:Sidebar:MenuItem>
                    </twig:Sidebar:Menu>
                </twig:Sidebar:GroupContent>
            </twig:Sidebar:Group>
        </twig:Sidebar:Content>
    </twig:block>
    <twig:block name="header">
        <twig:Breadcrumb>
            <twig:Breadcrumb:List>
                <twig:Breadcrumb:Item>
                    <twig:Breadcrumb:Link href="#">
                        Platform
                    </twig:Breadcrumb:Link>
                </twig:Breadcrumb:Item>
                <twig:Breadcrumb:Separator />
                <twig:Breadcrumb:Item>
                    <twig:Breadcrumb:Page>
                        Dashboard
                    </twig:Breadcrumb:Page>
                </twig:Breadcrumb:Item>
            </twig:Breadcrumb:List>
        </twig:Breadcrumb>
    </twig:block>
    <div class="grid gap-3">
        <div class="h-8 rounded-md bg-muted/50"></div>
        <div class="h-24 rounded-md bg-muted/50"></div>
        <div class="h-24 rounded-md bg-muted/50"></div>
    </div>
</twig:PageLayout>
```

### Content Wrapper

The `contentWrapper` block sits right under the header and replaces the padded area: put your own wrapper in it and the `content` block inside. Here the page is a card that fills the rest of the panel, so nothing cuts the header from the content.

<!-- height: 360 -->

```twig
<twig:PageLayout variant="inset" cookieName="" embedded minHeight="320px">
    <twig:block name="sidebar">
        <twig:Sidebar:Content>
            <twig:Sidebar:Group>
                <twig:Sidebar:GroupContent>
                    <twig:Sidebar:Menu>
                        <twig:Sidebar:MenuItem>
                            <twig:Sidebar:MenuButton as="a" href="#" active>
                                Dashboard
                            </twig:Sidebar:MenuButton>
                        </twig:Sidebar:MenuItem>
                    </twig:Sidebar:Menu>
                </twig:Sidebar:GroupContent>
            </twig:Sidebar:Group>
        </twig:Sidebar:Content>
    </twig:block>
    <twig:block name="header">
        Dashboard
    </twig:block>
    <twig:block name="contentWrapper">
        <div class="min-h-full space-y-6 rounded-xl bg-card p-4 md:p-6">
            <twig:block name="content">
                <twig:Card>
                    <twig:Card:Header>
                        <twig:Card:Title>
                            Overview
                        </twig:Card:Title>
                    </twig:Card:Header>
                </twig:Card>
                <twig:Card>
                    <twig:Card:Header>
                        <twig:Card:Title>
                            Activity
                        </twig:Card:Title>
                    </twig:Card:Header>
                </twig:Card>
            </twig:block>
        </div>
    </twig:block>
</twig:PageLayout>
```

### Content Wrapper In A Plain Sidebar

The same block works in every variant. The `container` width and the default padding belong to the block, so a wrapper of your own sets its own.

<!-- height: 360 -->

```twig
<twig:PageLayout variant="sidebar" cookieName="" embedded minHeight="320px">
    <twig:block name="sidebar">
        <twig:Sidebar:Content>
            <twig:Sidebar:Group>
                <twig:Sidebar:GroupContent>
                    <twig:Sidebar:Menu>
                        <twig:Sidebar:MenuItem>
                            <twig:Sidebar:MenuButton as="a" href="#" active>
                                Dashboard
                            </twig:Sidebar:MenuButton>
                        </twig:Sidebar:MenuItem>
                    </twig:Sidebar:Menu>
                </twig:Sidebar:GroupContent>
            </twig:Sidebar:Group>
        </twig:Sidebar:Content>
    </twig:block>
    <twig:block name="header">
        Dashboard
    </twig:block>
    <twig:block name="contentWrapper">
        <div class="m-4 min-h-full space-y-6 rounded-xl border bg-card p-6">
            <twig:block name="content">
                <twig:Card>
                    <twig:Card:Header>
                        <twig:Card:Title>
                            Overview
                        </twig:Card:Title>
                    </twig:Card:Header>
                </twig:Card>
                <twig:Card>
                    <twig:Card:Header>
                        <twig:Card:Title>
                            Activity
                        </twig:Card:Title>
                    </twig:Card:Header>
                </twig:Card>
            </twig:block>
        </div>
    </twig:block>
</twig:PageLayout>
```

### Top Navigation

`variant="top-nav"`: no sidebar. The `brand`, `nav` and `actions` slots fill the header; below `md` the `nav` is replaced by a menu button that opens the `mobile` slot in a drawer (narrow the preview to see it).

<!-- height: 480 -->

```twig
<twig:PageLayout variant="top-nav" minHeight="440px">
    <twig:block name="brand">
        <twig:ux:icon name="lucide:command" class="size-5" aria-hidden="true" />
        <span class="font-semibold">
            Acme Inc.
        </span>
    </twig:block>
    <twig:block name="nav">
        <twig:NavigationMenu>
            <twig:NavigationMenu:List>
                <twig:NavigationMenu:Item>
                    <twig:NavigationMenu:Trigger>
                        Get started
                    </twig:NavigationMenu:Trigger>
                    <twig:NavigationMenu:Content>
                        <div class="grid w-64 gap-1">
                            <twig:NavigationMenu:Link href="#">
                                Introduction
                            </twig:NavigationMenu:Link>
                            <twig:NavigationMenu:Link href="#">
                                Installation
                            </twig:NavigationMenu:Link>
                        </div>
                    </twig:NavigationMenu:Content>
                </twig:NavigationMenu:Item>
                <twig:NavigationMenu:Item>
                    <twig:NavigationMenu:Trigger>
                        Apps
                    </twig:NavigationMenu:Trigger>
                    <twig:NavigationMenu:Content>
                        <div class="grid w-64 gap-1">
                            <twig:NavigationMenu:Link href="#">
                                Calendar
                            </twig:NavigationMenu:Link>
                            <twig:NavigationMenu:Link href="#">
                                Tasks
                            </twig:NavigationMenu:Link>
                        </div>
                    </twig:NavigationMenu:Content>
                </twig:NavigationMenu:Item>
                <twig:NavigationMenu:Item>
                    <twig:NavigationMenu:Link href="#" aria-current="page">
                        Pages
                    </twig:NavigationMenu:Link>
                </twig:NavigationMenu:Item>
            </twig:NavigationMenu:List>
        </twig:NavigationMenu>
    </twig:block>
    <twig:block name="mobile">
        <nav aria-label="Main" class="grid gap-1 text-sm">
            <a href="#" class="rounded-md px-2 py-2 hover:bg-muted">
                Get started
            </a>
            <a href="#" class="rounded-md px-2 py-2 hover:bg-muted">
                Apps
            </a>
            <a href="#" class="rounded-md bg-muted px-2 py-2 font-medium" aria-current="page">
                Pages
            </a>
        </nav>
    </twig:block>
    <twig:block name="actions">
        <twig:Button variant="ghost" size="icon" aria-label="Mail">
            <twig:ux:icon name="lucide:mail" aria-hidden="true" />
        </twig:Button>
        <twig:Button variant="ghost" size="icon" aria-label="Notifications" class="relative">
            <twig:ux:icon name="lucide:bell" aria-hidden="true" />
            <twig:Badge variant="destructive" appearance="solid" radius="full" size="xs" class="absolute -top-1 -right-1 min-w-4 px-1">
                3
            </twig:Badge>
        </twig:Button>
        <twig:Avatar>
            <twig:Avatar:Fallback>
                MD
            </twig:Avatar:Fallback>
        </twig:Avatar>
    </twig:block>
    <div class="grid gap-4 md:grid-cols-3">
        <div class="aspect-video rounded-xl bg-muted/50"></div>
        <div class="aspect-video rounded-xl bg-muted/50"></div>
        <div class="aspect-video rounded-xl bg-muted/50"></div>
    </div>
</twig:PageLayout>
```

### Top Navigation With A Theme Toggle

The same frame with a dot on the bell and the `theme-toggle` of this kit in the actions. `container="wide"` keeps the header and the content on the same width.

<!-- height: 480 -->

```twig
<twig:PageLayout variant="top-nav" container="wide" minHeight="440px">
    <twig:block name="brand">
        <twig:ux:icon name="lucide:command" class="size-5" aria-hidden="true" />
        <span class="font-semibold">
            Acme Inc.
        </span>
    </twig:block>
    <twig:block name="nav">
        <twig:NavigationMenu>
            <twig:NavigationMenu:List>
                <twig:NavigationMenu:Item>
                    <twig:NavigationMenu:Trigger>
                        Get started
                    </twig:NavigationMenu:Trigger>
                    <twig:NavigationMenu:Content>
                        <div class="grid w-64 gap-1">
                            <twig:NavigationMenu:Link href="#">
                                Introduction
                            </twig:NavigationMenu:Link>
                            <twig:NavigationMenu:Link href="#">
                                Installation
                            </twig:NavigationMenu:Link>
                        </div>
                    </twig:NavigationMenu:Content>
                </twig:NavigationMenu:Item>
                <twig:NavigationMenu:Item>
                    <twig:NavigationMenu:Trigger>
                        Apps
                    </twig:NavigationMenu:Trigger>
                    <twig:NavigationMenu:Content>
                        <div class="grid w-64 gap-1">
                            <twig:NavigationMenu:Link href="#">
                                Calendar
                            </twig:NavigationMenu:Link>
                            <twig:NavigationMenu:Link href="#">
                                Tasks
                            </twig:NavigationMenu:Link>
                        </div>
                    </twig:NavigationMenu:Content>
                </twig:NavigationMenu:Item>
                <twig:NavigationMenu:Item>
                    <twig:NavigationMenu:Link href="#" aria-current="page">
                        Pages
                    </twig:NavigationMenu:Link>
                </twig:NavigationMenu:Item>
            </twig:NavigationMenu:List>
        </twig:NavigationMenu>
    </twig:block>
    <twig:block name="mobile">
        <nav aria-label="Main" class="grid gap-1 text-sm">
            <a href="#" class="rounded-md px-2 py-2 hover:bg-muted">
                Get started
            </a>
            <a href="#" class="rounded-md px-2 py-2 hover:bg-muted">
                Apps
            </a>
            <a href="#" class="rounded-md bg-muted px-2 py-2 font-medium" aria-current="page">
                Pages
            </a>
        </nav>
    </twig:block>
    <twig:block name="actions">
        <twig:ThemeToggle buttonVariant="ghost" />
        <twig:Button variant="ghost" size="icon" aria-label="Mail">
            <twig:ux:icon name="lucide:mail" aria-hidden="true" />
        </twig:Button>
        <twig:Button variant="ghost" size="icon" aria-label="Notifications" class="relative">
            <twig:ux:icon name="lucide:bell" aria-hidden="true" />
            <span class="absolute top-2 right-2 size-2 rounded-full bg-destructive"></span>
        </twig:Button>
        <twig:Avatar>
            <twig:Avatar:Fallback>
                MD
            </twig:Avatar:Fallback>
        </twig:Avatar>
    </twig:block>
    <div class="grid gap-4 md:grid-cols-3">
        <div class="aspect-video rounded-xl bg-muted/50"></div>
        <div class="aspect-video rounded-xl bg-muted/50"></div>
        <div class="aspect-video rounded-xl bg-muted/50"></div>
    </div>
</twig:PageLayout>
```

## Extending

A layout with an icon rail and a collapsible panel is the job of the `AppShell` block of this kit: it has its own parts (`AppShell:Rail`, `AppShell:Panel`, `AppShell:Header`). Use `PageLayout` when one sidebar or a top bar is enough, and `AppShell` for two levels of navigation.

## Accessibility

- The sidebar is an `aside` named by `sidebarLabel`; the toggle is a button named by `toggleLabel`, and Ctrl or Cmd+B toggles it.
- The top navigation is a `nav` (the `NavigationMenu`); the menu button of small screens is named by `menuLabel` and opens a drawer with a title and a description for screen readers.
- The content is in a `main` element (the inset variants) or a `main` below the header (top navigation).
- Mark the current page with `aria-current="page"` in the navigation.

## API

### `<twig:PageLayout>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `string` | `inset` | `inset` (the page is a rounded panel), `sidebar`, `floating` or `top-nav`. |
| `side` | `string` | `left` | `left` or `right`: the side of the sidebar. |
| `collapsible` | `string` | `offcanvas` | How the desktop sidebar collapses: `offcanvas` (slides away), `icon` (shrinks to icons) or `none`. |
| `defaultOpen` | `bool` | `true` | Whether the sidebar starts open when no saved choice exists. |
| `cookieName` | `string` | `sidebar:state` | Cookie that remembers the sidebar state; empty to not remember it. |
| `keyboardShortcut` | `string` | `b` | Letter used with Ctrl or Cmd to toggle the sidebar; empty for none. |
| `container` | `string` | `full` | Width of the content: `full`, `wide` (80rem) or `narrow` (48rem). |
| `stickyHeader` | `bool` | `true` | Keep the header at the top while the page scrolls. |
| `minHeight` | `string` | `100svh` | Minimum height of the layout, any CSS length. |
| `embedded` | `bool` | `false` | Set it when the layout sits in a box instead of taking the whole screen: the sidebar then follows the height of the layout, not of the window. |
| `id` | `string` | generated | Unique id of the layout, used by the sidebar and the drawer. |
| `sidebarLabel` | `string` | `Sidebar` | Accessible name of the sidebar. |
| `toggleLabel` | `string` | `Toggle sidebar` | Accessible name of the sidebar toggle. |
| `menuLabel` | `string` | `Menu` | Accessible name of the menu button and title of the drawer (top-nav). |
| `menuDescription` | `string` | `Navigation links` | Description of the drawer for screen readers (top-nav). |

| Block | Description |
| --- | --- |
| `default` | The page content. |
| `contentWrapper` | Everything under the header: replaces the padded, width-limited area around the content. Put the `content` block inside it. |
| `sidebar` | The content of the sidebar (sidebar variants). |
| `header` | The title area of the header, next to the toggle (sidebar variants). |
| `brand` | The logo of the header (top-nav). |
| `nav` | The navigation of the header, from `md` up (top-nav). |
| `mobile` | The navigation of the drawer below `md` (top-nav). |
| `actions` | The right end of the header. |
| `footer` | Below the content. |
