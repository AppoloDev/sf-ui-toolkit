# QR Code

> Draws a QR code on the server from a text or a URL, as an inline SVG that follows the theme colors, with error correction levels, a logo slot and an optional download link. No JavaScript.
<!-- category: Media -->

## Installation

- card and badge (only for the label example)

The recipe needs the `bacon/bacon-qr-code` package (`composer require bacon/bacon-qr-code`, added by the recipe) and copies `src/Twig/QrCodeExtension.php` to your application, where Symfony registers it as a Twig extension. It needs the `xmlwriter` PHP extension, which is enabled by default.

## Usage

```twig
<twig:QrCode value="https://symfony.com/ux" label="QR code of the Symfony UX page" />
```

The code is drawn on the server, as an inline SVG: no JavaScript, and it works in a page cached as HTML.

## Examples

### Standard

A QR code for a URL. It takes the text and background colors of the theme: switch the theme of the docs to see it follow.

<!-- height: 240 -->

```twig
<twig:QrCode value="https://symfony.com/ux" label="QR code of the Symfony UX page" />
```

### Robust

`level="H"` adds error correction: the code stays readable when up to 30% of it is hidden or damaged, at the price of a denser pattern.

<!-- height: 240 -->

```twig
<div class="flex items-start gap-6">
    <twig:QrCode value="https://symfony.com/ux" level="L" label="Level L" />
    <twig:QrCode value="https://symfony.com/ux" level="H" label="Level H" />
</div>
```

### Sizes

The `size` is in pixels; the code is a vector, so it stays sharp.

<!-- height: 280 -->

```twig
<div class="flex items-end gap-6">
    <twig:QrCode value="https://symfony.com/ux" :size="96" label="Small" />
    <twig:QrCode value="https://symfony.com/ux" :size="144" label="Medium" />
    <twig:QrCode value="https://symfony.com/ux" :size="208" label="Large" />
</div>
```

### Text

Any text can be encoded, not only a URL.

<!-- height: 240 -->

```twig
<twig:QrCode value="Meeting room 4, second floor. Coffee is on the way." label="QR code of a short message" />
```

### Custom Colors

Fixed colors for the modules and the background. Keep a strong contrast: scanners expect dark modules on a light background.

<!-- height: 240 -->

```twig
<div class="flex items-start gap-6">
    <twig:QrCode value="https://symfony.com/ux" foreground="#1e3a8a" background="#dbeafe" label="Blue code" />
    <twig:QrCode value="https://symfony.com/ux" foreground="#000000" background="#ffffff" label="Black on white" />
</div>
```

### With A Logo

The `logo` block sits over the middle of the code. Use level `H` so that the hidden part can be recovered.

<!-- height: 260 -->

```twig
<twig:QrCode value="https://symfony.com/ux" level="H" :size="176" label="QR code with a logo">
    <twig:block name="logo">
        <twig:ux:icon name="lucide:qr-code" class="size-full" />
    </twig:block>
</twig:QrCode>
```

### Download

`downloadLabel` adds a button that saves the code as an SVG file named `filename`.

<!-- height: 280 -->

```twig
<twig:QrCode value="https://symfony.com/ux" downloadLabel="Download SVG" filename="symfony-ux.svg" label="QR code of the Symfony UX page" />
```

### Wi-Fi Network

The text of a Wi-Fi code: phones offer to join the network.

<!-- height: 240 -->

```twig
<twig:QrCode value="WIFI:T:WPA;S:Office;P:correct-horse-battery;;" level="Q" label="QR code to join the Office Wi-Fi network" />
```

### Contact Card

A vCard, written as a Twig string with line breaks: scanning it offers to add the contact.

<!-- height: 260 -->

```twig
<twig:QrCode :value='"BEGIN:VCARD\nVERSION:3.0\nFN:Ada Lovelace\nORG:Analytical Engines\nTEL:+442012345678\nEMAIL:ada@example.com\nEND:VCARD"' level="Q" :size="192" label="QR code of the contact card of Ada Lovelace" />
```

### Equipment Label

A label for a piece of equipment, built with `Card` and `Badge`: the code carries the identifier that a scan opens.

<!-- height: 360 -->

```twig
<twig:Card class="w-64">
    <twig:Card:Header>
        <twig:Card:Title>
            Laptop 0042
        </twig:Card:Title>
        <twig:Card:Description>
            Inventory label
        </twig:Card:Description>
        <twig:Card:Action>
            <twig:Badge variant="secondary">IT</twig:Badge>
        </twig:Card:Action>
    </twig:Card:Header>
    <twig:Card:Content class="flex justify-center">
        <twig:QrCode value="https://example.com/assets/0042" :size="144" level="Q" label="QR code of the laptop 0042" />
    </twig:Card:Content>
</twig:Card>
```

### Too Long For The Level

When the text does not fit the level, the code is not drawn and `errorLabel` is shown instead: lower the level or shorten the text.

<!-- height: 200 -->

```twig
<twig:QrCode level="H" :value="range(1, 3000)|join('')" errorLabel="The text is too long for level H." label="QR code" />
```

## Accessibility

- The code is an image (`role="img"`) with an accessible name (`label`). Say what the code leads to: a screen reader user cannot scan it, so also give the text or the link next to it.
- The default colors follow the theme. Scanners expect dark modules on a light background: if a scan fails in the dark theme, set `foreground` and `background`.
- The download is a real link with its text (`downloadLabel`).
- The error text (`errorLabel`) is announced with `role="alert"`.

## Extending

The code is drawn by the Twig functions of `src/Twig/QrCodeExtension.php`, copied to your application by the recipe: `qr_code_svg(value, level, margin)` returns the SVG, `qr_code_data_uri(value, level, margin, foreground, background)` a `data:` URI of the same code with real colors. Use them directly to put a code in an email or a PDF, or change the extension to restyle the modules (rounded dots, colored eyes) with the renderer options of bacon/bacon-qr-code.

The code is drawn when the page is rendered: it does not change while the page is open. To follow a value typed by the user, render the component in a Live Component or in a Turbo frame.

## API

### `<twig:QrCode>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | string | | The text or the URL to encode. |
| `size` | integer | `160` | The side of the code, in pixels. |
| `level` | `L`, `M`, `Q`, `H` | `M` | The error correction level: 7%, 15%, 25% or 30% of the code can be hidden. |
| `margin` | integer | `1` | The quiet zone around the code, in modules. |
| `label` | string | `QR code` | The accessible name of the code. |
| `foreground` | string or null | `null` | The color of the modules. Without it, the text color of the theme. |
| `background` | string or null | `null` | The color of the background. Without it, the background color of the theme. |
| `downloadLabel` | string or null | `null` | The text of a link that downloads the SVG. Without it, no link. |
| `filename` | string | `qr-code.svg` | The name of the downloaded file. |
| `errorLabel` | string | `This text is too long for this level.` | The text shown instead of the code when the value does not fit the level. |

| Block | Description |
| --- | --- |
| `logo` | An image or an icon shown in the middle of the code. Use level `H`. |
