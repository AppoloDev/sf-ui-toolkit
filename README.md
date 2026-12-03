# Appolo UI

Twig components for [Symfony UX Toolkit](https://symfony.com/bundles/ux-toolkit/current/index.html) that complement the official `shadcn` kit: what it does not provide.

Documentation and live previews: https://appolodev.github.io/sf-ui-toolkit/

## Installation

Install the Symfony UX Toolkit, then add a component from this kit:

```bash
composer require --dev symfony/ux-toolkit
php bin/console ux:install rating --kit=github.com/AppoloDev/sf-ui-toolkit
```

Replace `rating` with the component you want. The command copies its Twig templates (and Stimulus controller, if any) into your project.

Components that display icons use [Symfony UX Icons](https://symfony.com/bundles/ux-icons/current/index.html) with the [Lucide](https://lucide.dev) set; `ux:install` prints the `composer require symfony/ux-icons` command to run, and you can import the icons locally with `php bin/console ux:icons:import lucide:star`.

## Requirements

Some components are built on components of the official `shadcn` kit rather than reimplementing them (a popover panel, a button...). A recipe cannot depend on another kit, so the Installation section of their documentation page lists the shadcn components to install first, for example:

```bash
php bin/console ux:install popover button --kit=shadcn
php bin/console ux:install cascader --kit=github.com/AppoloDev/sf-ui-toolkit
```

## Translations

Components ship with English texts and no translation files. Every visible or spoken text is a prop (`addLabel`, `clearLabel`, ...) that you can translate where you use the component:

```twig
<twig:Filters :fields="fields" addLabel="{{ 'filters.add'|trans }}" clearLabel="{{ 'filters.clear'|trans }}" />
```

The props of each component are listed in its documentation.

## Components

### Text and number inputs

| Component | Description | Docs |
|---|---|---|
| `char-counter` | Shows how many characters an input or a textarea holds, against an optional limit, with a warning near the limit and a spoken update. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/char-counter.html) |
| `clearable` | Wraps a field (input, textarea or Select) and shows a clear button while it holds a value; clearing empties the field, fires input and change and refocuses it. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/clearable.html) |
| `float-label` | Label that sits inside a field and floats to the top on focus or when the field has a value, in four styles: over, in, on and ifta. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/float-label.html) |
| `inline-edit` | A text that turns into an input when clicked, and back to a text when saved or cancelled. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/inline-edit.html) |
| `input-mask` | Wraps an input to force a format as the user types (phone, date, serial number, with optional parts), or to filter the characters it accepts (digits, letters, hexadecimal, a custom pattern). | [Documentation](https://appolodev.github.io/sf-ui-toolkit/input-mask.html) |
| `number-field` | Numeric input with decrement and increment buttons, keyboard steps, press-and-hold repeat and min/max clamping. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/number-field.html) |
| `password-strength` | A strength meter for the password typed in a field, with an optional list of the requirements it meets. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/password-strength.html) |
| `password-toggle` | A button that shows or hides the password typed in an input, for use in an input group or next to any field. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/password-toggle.html) |
| `phone-input` | International phone field with a searchable country selector and an E.164 value. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/phone-input.html) |
| `rich-text-editor` | Rich text field built on TipTap with a configurable toolbar, links and an HTML value for the form. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/rich-text-editor.html) |
| `search-form` | A GET search form: a field with an icon, a submit button, a reset link and a slot for extra filters. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/search-form.html) |
| `value-sync` | Mirrors the value of a slider or a field into texts, an emoji, a progress bar, a bubble that follows the thumb and a number field, while it changes; buttons can step, set or reset it. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/value-sync.html) |

### Selection and pickers

| Component | Description | Docs |
|---|---|---|
| `autocomplete` | A select with a search field for Symfony UX Autocomplete: a shadcn theme for Tom Select and a component that wires a Twig select to the bundle. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/autocomplete.html) |
| `cascader` | Pick a value in a hierarchy through columns or one level at a time, with search, single or multiple choice. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/cascader.html) |
| `checkbox-tree` | Checkboxes arranged in a tree: a parent checkbox checks and unchecks its children, and shows a mixed state when only some of them are checked. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/checkbox-tree.html) |
| `color-picker` | Color field with a popover: saturation/brightness area, hue and opacity sliders, typed CSS colors, swatches and eye dropper. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/color-picker.html) |
| `emoji-picker` | Searchable emoji grid in a popover or inline, with categories, skin tones and recents. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/emoji-picker.html) |
| `pick-list` | Two lists to move items between: available on the left, chosen on the right, buttons to move the selection or everything, optional up and down buttons to order the chosen ones, and hidden inputs for a form. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/pick-list.html) |
| `tree-select` | A select whose options are a tree: a button that opens a popup with the Tree, one or several nodes chosen, hidden inputs for the form, and an optional search field. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/tree-select.html) |

### Interactive controls

| Component | Description | Docs |
|---|---|---|
| `knob` | A rotary input: drag around the ring, use the keyboard or the wheel, a value in the middle, min, max and step, and a hidden field for forms. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/knob.html) |
| `rating` | Star rating: read-only display (partial stars) or input with radio buttons, half stars and hover preview. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/rating.html) |
| `signature-pad` | Handwritten signature captured with a mouse, a finger or a stylus, exported as PNG, JPEG, SVG or JSON. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/signature-pad.html) |

### Date and time

| Component | Description | Docs |
|---|---|---|
| `date-selector` | One control to pick a day, a week, a month, a year or a custom period: previous and next arrows, a mode switcher, a readable label, and hidden start and end dates for a form. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/date-selector.html) |
| `event-calendar` | A calendar of events with month, week, day, agenda, year and resource timeline views, closed days, week numbers, day links, range loading, drag and drop, and custom chips and cards. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/event-calendar.html) |
| `mini-calendar` | A strip of consecutive days to pick a date: five or seven days around the chosen one, arrows to page, today and event counts, min and max dates, and a value for the form. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/mini-calendar.html) |
| `relative-time` | A date shown as a relative time such as "3 minutes ago", kept up to date while the page stays open. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/relative-time.html) |
| `time-picker` | Typed time field with a popover of scrollable columns (hours, minutes, seconds, AM/PM), steps, min/max and 12/24h display. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/time-picker.html) |
| `timer` | A countdown or a stopwatch with start, pause and reset: a formatted display, optional controls, events on every second and at the end, and a live region that announces only the end. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/timer.html) |

### Buttons and actions

| Component | Description | Docs |
|---|---|---|
| `button-feedback` | A button that shows a pending, a done and a failed state around an action: copying a text, or waiting for a request. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/button-feedback.html) |
| `confirm-dialog` | A confirmation dialog shared by the whole page: a trigger button (or any element) fills its title and text, then confirming posts to a URL, with an optional CSRF token and a destructive style. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/confirm-dialog.html) |
| `confirm-popup` | A confirmation popup anchored to the button that asks for it: a message, an accept and a reject button, events for both, and the option to submit a form on accept. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/confirm-popup.html) |
| `form-actions` | The action bar at the bottom of a form: a dashed rule, submit and reset buttons tied to the form by id, and a slot for an action on the other side such as a delete. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/form-actions.html) |
| `row-actions` | A menu of actions for a row, a card or a page, written as data: links, downloads, POST forms with a CSRF token and actions that ask for a confirmation first. Built on the official DropdownMenu. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/row-actions.html) |
| `scroll-top` | A button that appears after the page (or a scrolling box) has been scrolled and brings it back to the top, with a smooth scroll that respects reduced motion. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/scroll-top.html) |
| `speed-dial` | A floating action button that fans out a few actions: direction up, down, left or right, icons with labels, closes on Escape or an outside click, and can be fixed to a corner of the page. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/speed-dial.html) |
| `theme-toggle` | Light, dark and system theme: an icon or labeled button that toggles, a three-way switcher, or a bare controller for your own menu. The choice is stored and applied as the dark class. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/theme-toggle.html) |
| `toolbar` | A bar of actions with start, center and end areas and arrow-key navigation (Toolbar), and a floating bar that appears with the number of selected rows and their actions (ActionBar). | [Documentation](https://appolodev.github.io/sf-ui-toolkit/toolbar.html) |

### Navigation

| Component | Description | Docs |
|---|---|---|
| `bottom-navigation` | Icon navigation bar for the bottom of a mobile screen, with four looks: tab bar, floating pill, macOS-style dock with magnification, and limelight highlight. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/bottom-navigation.html) |
| `breadcrumbs` | A breadcrumb trail written as data: a list of links and the current page, on the official Breadcrumb. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/breadcrumbs.html) |
| `scrollable-tabs` | Adds scroll arrows to a row of tabs that is wider than its container: the arrows show only when needed, and the selected tab scrolls into view. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/scrollable-tabs.html) |
| `scrollspy` | Table-of-contents navigation that highlights the section currently in view. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/scrollspy.html) |
| `skip-nav` | Skip links for keyboard and screen reader users: hidden until focused, they jump over the navigation to the main content. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/skip-nav.html) |
| `step-tour` | Content in steps, shown one at a time with a counter, dots and previous and next buttons: a guided tour, release notes, a short onboarding. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/step-tour.html) |
| `stepper` | Multi-step navigation with indicators, states, vertical layout, panels and cancelable step changes (per-step validation). | [Documentation](https://appolodev.github.io/sf-ui-toolkit/stepper.html) |

### Feedback and status

| Component | Description | Docs |
|---|---|---|
| `alert` | The shadcn Alert with info, success, warning and invert variants, in solid or light appearance. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/alert.html) |
| `badge` | The shadcn Badge with success, info and warning colors, solid, outline and light appearances, sizes and radius, plus badges for a yes/no value and for a role or status. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/badge.html) |
| `banner` | A full-width banner for an announcement or a notice: variants, an icon, an action, a dismiss button that can remember the choice, and an optional sticky position. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/banner.html) |
| `block-ui` | Covers a region with a translucent layer and a spinner while something loads: blocked from a prop, from code, or automatically while a form inside it is submitted. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/block-ui.html) |
| `circular-progress` | A circular progress ring or a half-circle gauge: determinate or indeterminate, sizes, thickness, colors by threshold, and any content in the middle. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/circular-progress.html) |
| `count-up` | A number that counts up (or down) to its value when it comes into view: decimals, prefix and suffix, locale formatting, duration, and a quiet version for people who prefer reduced motion. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/count-up.html) |
| `flashes` | The flash messages of the session shown as toasts when the page loads, or any list of messages. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/flashes.html) |
| `sonner-html` | A Sonner whose toasts can hold any markup, and that can follow a request from a loading toast to its result. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/sonner-html.html) |
| `spinner` | The shadcn Spinner with an icon prop to swap the spinning icon. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/spinner.html) |

### Data and lists

| Component | Description | Docs |
|---|---|---|
| `contribution-graph` | A calendar heatmap like the contribution graph of a code host: one square per day over a year, intensity levels, month labels, a legend, and a tooltip text for every day. Twig and CSS only. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/contribution-graph.html) |
| `detail-list` | A list of label and value pairs for a record: inline or stacked, with optional dividers, sizes and a fallback for empty values. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/detail-list.html) |
| `file-type` | File icon with a colored extension label for documents, spreadsheets, images, archives and code, in four variants and six sizes. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/file-type.html) |
| `filters` | Schema-driven filter bar: chips with operator and value editors, add and clear, state carried in the URL query. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/filters.html) |
| `kanban` | Board of columns with draggable cards, moved by pointer or keyboard, with the board carried by the form. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/kanban.html) |
| `org-chart` | An organization chart drawn with nested nodes: connectors in CSS, cards with a title and a subtitle, custom card content, and no JavaScript. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/org-chart.html) |
| `results-summary` | A one-line summary of a page of results (from, to, total) with every text a prop. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/results-summary.html) |
| `sortable` | Reorderable list or grid: drag and drop on a handle, full keyboard reordering, and the order submitted with the form. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/sortable.html) |
| `table` | Rows that expand to show a detail panel under them, and headers that sort by a link, for the Table component of the shadcn kit. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/table.html) |
| `timeline` | Chronological list of events (activity feed, milestones, roadmap), vertical or horizontal, with completed and active states. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/timeline.html) |
| `tree` | Expandable hierarchy with WAI-ARIA tree keyboard navigation (arrows, Home/End, typeahead), selection and optional guide lines. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/tree.html) |
| `virtual-scroller` | Scrolls very long lists (and grids) without slowing the page: only the rows in view are in the DOM, with horizontal and grid layouts, lazy loading by chunks and a placeholder while a chunk loads. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/virtual-scroller.html) |

### Media

| Component | Description | Docs |
|---|---|---|
| `audio-player` | A styled player over the native audio element: play and pause, a seek bar, current time and duration, volume and mute, playback speed, and a title, all keyboard friendly. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/audio-player.html) |
| `comparison` | Two images or panels on top of each other with a draggable divider to compare them, horizontal or vertical, with keyboard support. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/comparison.html) |
| `credit-card` | A bank card illustration: number, holder, expiry and brand detected from the number, a flip to the back for the CVC, and optional live binding to the fields of a payment form. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/credit-card.html) |
| `device-frame` | Frames for screenshots and live previews: a phone (iOS or Android style), a tablet, a laptop and a browser window with an address bar. CSS only. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/device-frame.html) |
| `icon-stack` | Layered isometric tile that holds an icon, for empty states and feature highlights. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/icon-stack.html) |
| `icon-tile` | Square or circular tile giving an icon a fixed size, radius and surface: outline, elevated or frame. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/icon-tile.html) |
| `image-zoom` | An image that opens in a full-screen viewer on click: zoom in and out, move around, Escape to close, and previous and next buttons to browse a group of images. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/image-zoom.html) |
| `qr-code` | Draws a QR code on the server from a text or a URL, as an inline SVG that follows the theme colors, with error correction levels, a logo slot and an optional download link. No JavaScript. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/qr-code.html) |

### Effects and animation

| Component | Description | Docs |
|---|---|---|
| `marquee` | Content that scrolls in a loop: logos, quotes, badges. Direction, speed, pause on hover, soft fading edges, vertical mode, and a still version for people who prefer reduced motion. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/marquee.html) |
| `reveal` | Reveals content as it scrolls into view: fade, slide or zoom, a delay for staggering, a one-time or repeating effect, and no animation at all for people who prefer reduced motion. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/reveal.html) |
| `ripple` | Two ripple effects: concentric rings that pulse behind a centered element (a hero, a call to action), and a click ripple on any button or card. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/ripple.html) |
| `tilt-card` | A wrapper that tilts its content in 3D toward the pointer, with an optional glare, scale on hover, a smooth return, and no movement for people who prefer reduced motion. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/tilt-card.html) |

### Layout

| Component | Description | Docs |
|---|---|---|
| `card` | The shadcn Card with overflow-clip instead of overflow-hidden, so a sticky element inside it can stick to the viewport. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/card.html) |
| `floating-panel` | A small window that floats above the page: draggable by its header, movable with the keyboard, with minimize and close buttons, a position that stays on screen, and opened from any button. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/floating-panel.html) |
| `frame` | Bounded container that groups page regions into bordered panels: settings pages, dashboard sections, status lists. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/frame.html) |
| `sticky-bar` | A bar of actions stuck to the bottom of the page: full width, a floating rounded bar inside an inset or floating PageLayout, or docked into a Card. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/sticky-bar.html) |
| `typography` | Headings and text whose size, weight and variant do not depend on the HTML element: Heading, Heading:H1 to H6, Text, and its Lead, Large, Small, Muted, Code and Quote variants. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/typography.html) |

### Chat and AI

| Component | Description | Docs |
|---|---|---|
| `citation` | Numbered source references for generated or researched text: an inline citation chip that opens its source, and a collapsible list of sources. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/citation.html) |
| `prompt-input` | A message box with an auto-growing textarea: Enter sends, Shift+Enter adds a line, a send button that stays disabled while empty, a stop state for a running answer, and slots for attachments and tools. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/prompt-input.html) |
| `speech-input` | A microphone button that types what you say into a field using the browser's speech recognition: start and stop, live partial results, a language, and a clear message when the browser cannot do it. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/speech-input.html) |

### Developer tools

| Component | Description | Docs |
|---|---|---|
| `code-highlight` | Server-side syntax highlighting for code blocks: a Twig filter and a component with a language prop, no JavaScript in the browser. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/code-highlight.html) |
| `environment-variables` | A table of environment variables or settings with secret values masked: reveal one or all, copy a value, and a plain list for non secret values. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/environment-variables.html) |
| `stack-trace` | A readable PHP-style stack trace: the exception class and message, frames with file, line and function, vendor frames dimmed or folded, a copy button, and a plain text export. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/stack-trace.html) |
| `terminal` | A terminal window for commands and their output: prompts, command lines with a copy button, output, errors and success lines, and an optional typing animation that respects reduced motion. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/terminal.html) |
| `test-results` | A test run summary: passed, failed and skipped counts with a segmented bar, the duration, and suites that open to show each test with its status, time and failure message. Twig and native details, no JavaScript. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/test-results.html) |

## Blocks

Page sections built from a few props and slots. They are installed like any component.

| Block | Description | Docs |
|---|---|---|
| `activity-feed` | Activity feed grouped by day: actor avatar or icon, action text, time, description, attachments and a slot for a load-more button. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/activity-feed.html) |
| `app-shell` | Application layout: optional icon rail, collapsible navigation panel, header and content, with a mobile drawer. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/app-shell.html) |
| `cta` | Call-to-action section with eyebrow, title, description, actions and optional media: centered, split or inline, in four tones. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/cta.html) |
| `faq` | Frequently asked questions as a native accordion: single or split layout, multiple or exclusive answers, optional FAQPage structured data. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/faq.html) |
| `form-page` | A form inside a card with its action bar: submit, reset, an optional action such as a delete, or a sticky bar docked into the card. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/form-page.html) |
| `listing-page` | A listing page: header with actions, search toolbar, results and footer inside one card, each part replaceable by a block. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/listing-page.html) |
| `navbar` | Application bar with start, center and end areas, an optional row of tabs, sticky and bordered options, and link items with active state. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/navbar.html) |
| `onboarding` | Setup flow shell: step counter, progress bar or dot indicator, title, description, content and footer actions, server-driven or interactive. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/onboarding.html) |
| `page-layout` | Page layout with a sidebar (inset, plain or floating) or a top navigation bar: header, content width, sticky header, footer and a mobile menu. Every region is a slot. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/page-layout.html) |
| `pricing` | Pricing plan cards in a responsive grid: price, period, included and excluded features, badge, highlighted plan and a call-to-action slot. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/pricing.html) |
| `settings` | Settings page layout: optional side navigation, titled sections and rows with label, description, badge and one control. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/settings.html) |
| `stats` | KPI cards in a responsive grid: label, value, trend badge, comparison line, optional icon and progress meter. | [Documentation](https://appolodev.github.io/sf-ui-toolkit/stats.html) |

## License

MIT
