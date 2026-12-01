# Sticky Bar

> A bar of actions stuck to the bottom of the page while the content scrolls. Inside a PageLayout with an inset or floating sidebar it becomes a rounded floating bar, elsewhere a full width bar; as the last child of a Card it floats while the card is longer than the screen and docks into it at the end.
<!-- category: Layout -->

## Installation

- button
- card (for the examples)
- badge (for the examples)
- input (for the examples)
- sidebar and sheet (for the PageLayout examples, this kit's `page-layout`)
- card (this kit, only for `variant="card"`: it replaces the official `overflow-hidden` by `overflow-clip`)
- field and textarea (for the Card examples)

## Usage

Put `StickyBar` at the end of the page content, in the same flow as the form. The default slot holds the actions, the `start` block a status or a hint. With `variant="auto"` the bar adapts to the layout around it: floating and rounded next to an inset or floating `Sidebar`, full width with a top border in any other layout. Force one look with `variant="full"` or `variant="floating"`. As the last child of a `Card`, use `variant="card"`: the bar floats while the card is longer than the screen and docks into the card at its end. It needs the `card` recipe of this kit, because the official Card clips with `overflow-hidden`, which stops a sticky element from sticking to the screen.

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
<!-- autoscroll -->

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

### Short Page

When the page is shorter than the screen the bar goes to the bottom of it instead of following the content, as long as its parent is a flex column, which the content of a `PageLayout` is.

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
            </twig:Card:Header>
            <twig:Card:Content>
                <twig:Input value="Atlas" aria-label="Name" />
            </twig:Card:Content>
        </twig:Card>
        <twig:StickyBar>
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
<!-- autoscroll -->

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
<!-- autoscroll -->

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
<!-- autoscroll -->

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

### Card

`variant="card"` as the last child of a Card. While the end of the card is below the screen the bar is stuck: it floats `--card-spacing` above the bottom of the screen, as wide as the card content, with its own surface and padding. At the end of the card it docks: its surface disappears and a line across the card separates it from the form.

<!-- height: 480 -->
<!-- autoscroll -->

```twig
<div class="p-4">
    <twig:Card>
        <twig:Card:Header>
            <twig:Card:Title>
                Profile
            </twig:Card:Title>
            <twig:Card:Description>
                Scroll down: the bar floats until the end of the card.
            </twig:Card:Description>
        </twig:Card:Header>
        <twig:Card:Content>
            <form id="bordered-form" class="flex flex-col gap-4">
                <twig:Field>
                    <twig:Field:Label for="bordered-first-name">
                        First name
                    </twig:Field:Label>
                    <twig:Input id="bordered-first-name" name="first-name" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="bordered-last-name">
                        Last name
                    </twig:Field:Label>
                    <twig:Input id="bordered-last-name" name="last-name" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="bordered-email">
                        Email
                    </twig:Field:Label>
                    <twig:Input id="bordered-email" name="email" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="bordered-company">
                        Company
                    </twig:Field:Label>
                    <twig:Input id="bordered-company" name="company" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="bordered-job-title">
                        Job title
                    </twig:Field:Label>
                    <twig:Input id="bordered-job-title" name="job-title" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="bordered-phone">
                        Phone
                    </twig:Field:Label>
                    <twig:Input id="bordered-phone" name="phone" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="bordered-website">
                        Website
                    </twig:Field:Label>
                    <twig:Input id="bordered-website" name="website" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="bordered-city">
                        City
                    </twig:Field:Label>
                    <twig:Input id="bordered-city" name="city" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="bordered-country">
                        Country
                    </twig:Field:Label>
                    <twig:Input id="bordered-country" name="country" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="bordered-time-zone">
                        Time zone
                    </twig:Field:Label>
                    <twig:Input id="bordered-time-zone" name="time-zone" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="bordered-language">
                        Language
                    </twig:Field:Label>
                    <twig:Input id="bordered-language" name="language" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="bordered-referral">
                        Referral
                    </twig:Field:Label>
                    <twig:Input id="bordered-referral" name="referral" />
                </twig:Field>
            </form>
        </twig:Card:Content>
        <twig:StickyBar variant="card">
            <twig:block name="start">
                <twig:Badge variant="warning">
                    Unsaved changes
                </twig:Badge>
            </twig:block>
            <twig:Button variant="outline" type="reset" form="bordered-form">
                Cancel
            </twig:Button>
            <twig:Button type="submit" form="bordered-form">
                Save
            </twig:Button>
        </twig:StickyBar>
    </twig:Card>
</div>
```

### Card With Another Padding
The bar reads its spacing from the card, so a different padding needs no option: here the card has `p-10`.

<!-- height: 480 -->
<!-- autoscroll -->

```twig
<div class="p-4">
    <twig:Card class="p-10">
        <twig:Card:Header>
            <twig:Card:Title>
                Profile
            </twig:Card:Title>
            <twig:Card:Description>
                Scroll down: the bar floats until the end of the card.
            </twig:Card:Description>
        </twig:Card:Header>
        <twig:Card:Content>
            <form id="padded-form" class="flex flex-col gap-4">
                <twig:Field>
                    <twig:Field:Label for="padded-first-name">
                        First name
                    </twig:Field:Label>
                    <twig:Input id="padded-first-name" name="first-name" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="padded-last-name">
                        Last name
                    </twig:Field:Label>
                    <twig:Input id="padded-last-name" name="last-name" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="padded-email">
                        Email
                    </twig:Field:Label>
                    <twig:Input id="padded-email" name="email" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="padded-company">
                        Company
                    </twig:Field:Label>
                    <twig:Input id="padded-company" name="company" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="padded-job-title">
                        Job title
                    </twig:Field:Label>
                    <twig:Input id="padded-job-title" name="job-title" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="padded-phone">
                        Phone
                    </twig:Field:Label>
                    <twig:Input id="padded-phone" name="phone" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="padded-website">
                        Website
                    </twig:Field:Label>
                    <twig:Input id="padded-website" name="website" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="padded-city">
                        City
                    </twig:Field:Label>
                    <twig:Input id="padded-city" name="city" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="padded-country">
                        Country
                    </twig:Field:Label>
                    <twig:Input id="padded-country" name="country" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="padded-time-zone">
                        Time zone
                    </twig:Field:Label>
                    <twig:Input id="padded-time-zone" name="time-zone" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="padded-language">
                        Language
                    </twig:Field:Label>
                    <twig:Input id="padded-language" name="language" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="padded-referral">
                        Referral
                    </twig:Field:Label>
                    <twig:Input id="padded-referral" name="referral" />
                </twig:Field>
            </form>
        </twig:Card:Content>
        <twig:StickyBar variant="card">
            <twig:block name="start">
                <twig:Badge variant="warning">
                    Unsaved changes
                </twig:Badge>
            </twig:block>
            <twig:Button variant="outline" type="reset" form="padded-form">
                Cancel
            </twig:Button>
            <twig:Button type="submit" form="padded-form">
                Save
            </twig:Button>
        </twig:StickyBar>
    </twig:Card>
</div>
```

### Card Without A Border

The docked bar has no style of its own, so it works in a card with no ring and no background: it looks like plain content of the page.

<!-- height: 480 -->
<!-- autoscroll -->

```twig
<div class="p-4">
    <twig:Card class="bg-transparent ring-0">
        <twig:Card:Header>
            <twig:Card:Title>
                Profile
            </twig:Card:Title>
            <twig:Card:Description>
                Scroll down: the bar floats until the end of the card.
            </twig:Card:Description>
        </twig:Card:Header>
        <twig:Card:Content>
            <form id="borderless-form" class="flex flex-col gap-4">
                <twig:Field>
                    <twig:Field:Label for="borderless-first-name">
                        First name
                    </twig:Field:Label>
                    <twig:Input id="borderless-first-name" name="first-name" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="borderless-last-name">
                        Last name
                    </twig:Field:Label>
                    <twig:Input id="borderless-last-name" name="last-name" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="borderless-email">
                        Email
                    </twig:Field:Label>
                    <twig:Input id="borderless-email" name="email" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="borderless-company">
                        Company
                    </twig:Field:Label>
                    <twig:Input id="borderless-company" name="company" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="borderless-job-title">
                        Job title
                    </twig:Field:Label>
                    <twig:Input id="borderless-job-title" name="job-title" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="borderless-phone">
                        Phone
                    </twig:Field:Label>
                    <twig:Input id="borderless-phone" name="phone" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="borderless-website">
                        Website
                    </twig:Field:Label>
                    <twig:Input id="borderless-website" name="website" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="borderless-city">
                        City
                    </twig:Field:Label>
                    <twig:Input id="borderless-city" name="city" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="borderless-country">
                        Country
                    </twig:Field:Label>
                    <twig:Input id="borderless-country" name="country" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="borderless-time-zone">
                        Time zone
                    </twig:Field:Label>
                    <twig:Input id="borderless-time-zone" name="time-zone" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="borderless-language">
                        Language
                    </twig:Field:Label>
                    <twig:Input id="borderless-language" name="language" />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="borderless-referral">
                        Referral
                    </twig:Field:Label>
                    <twig:Input id="borderless-referral" name="referral" />
                </twig:Field>
            </form>
        </twig:Card:Content>
        <twig:StickyBar variant="card">
            <twig:block name="start">
                <twig:Badge variant="warning">
                    Unsaved changes
                </twig:Badge>
            </twig:block>
            <twig:Button variant="outline" type="reset" form="borderless-form">
                Cancel
            </twig:Button>
            <twig:Button type="submit" form="borderless-form">
                Save
            </twig:Button>
        </twig:StickyBar>
    </twig:Card>
</div>
```

## Accessibility

- The bar is a `region` named by `label`, so it can be reached from the landmarks list.
- It stays in the tab order at its place in the page; the buttons keep their own labels.
- The blurred background keeps the text readable over the content that scrolls under it.
- `data-stuck` and the `sticky-bar:change` event are only visual state; the order of the buttons in the page does not change when the bar docks.

## Extending

The `card` variant sets `data-stuck="true"` while the bar floats and `data-stuck="false"` once it is docked, and dispatches `sticky-bar:change` with `detail.stuck` on every change. The bar is its own surface: its side margins are the `--card-spacing` of the Card, so the floating bar is exactly as wide as the card content. Its look is keyed on that attribute (`data-[stuck=true]:...`), so a class passed to the bar can restyle either state. The side margins are the left and right padding of the nearest element before the bar, or inside it down to three levels, that has some (the card content, even inside a form) and the distance from the bottom is the bottom padding of the card, both read by the controller when it connects and when the window is resized (`--sticky-bar-start`, `--sticky-bar-end`, `--sticky-bar-edge` and the gap of the card as `--sticky-bar-gap`, with `--card-spacing` as the fallback), so a card with its own padding needs no option. Floating, it has `p-3`, a ring, a shadow, a background and a blur; docked, it has no surface, its buttons align with the fields above, and a line across the card separates it from the form, like the border of a card footer, with the bottom padding of the card above and below it. The padding and the margins change together, so the buttons stay at the same place and the bar takes the same space in the card in both states. The ring is a `box-shadow` and the line is a pseudo-element, so neither takes any space. Only the `p-3` of the floating surface is fixed. The state is detected with an IntersectionObserver on a 1px element placed after the bar, in every browser.

## API

### `<twig:StickyBar>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'auto', 'full', 'floating', 'card'` | `'auto'` | Full width bar, floating rounded bar, follow the layout (floating in an inset or floating PageLayout), or dock into the Card it ends. |
| `bleed` | `bool` | `true` | Let a full width bar reach the edges of the page content, cancelling its padding. |
| `label` | `string` | `'Actions'` | Accessible name of the bar. |

| Block | Description |
| --- | --- |
| `default` | The actions, on the end side. |
| `start` | What goes on the start side, such as a status or a hint. |
