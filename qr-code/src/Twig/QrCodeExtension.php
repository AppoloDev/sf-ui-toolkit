<?php

namespace App\Twig;

use BaconQrCode\Common\ErrorCorrectionLevel;
use BaconQrCode\Renderer\Color\Rgb;
use BaconQrCode\Renderer\Image\SvgImageBackEnd;
use BaconQrCode\Renderer\ImageRenderer;
use BaconQrCode\Renderer\RendererStyle\Fill;
use BaconQrCode\Renderer\RendererStyle\RendererStyle;
use BaconQrCode\Writer;
use Twig\Extension\AbstractExtension;
use Twig\TwigFunction;

/**
 * The functions of the QrCode component: the code is drawn on the server with bacon/bacon-qr-code.
 *
 * - qr_code_svg(value, level, margin): the SVG of the code, drawn with `currentColor` (the modules) and a transparent
 *   background, so it follows the colors of the page. Empty when the value is empty or does not fit the level.
 * - qr_code_data_uri(value, level, margin, foreground, background): the same code as a standalone image with real
 *   colors, as a `data:` URI (for a download link). Empty in the same cases.
 */
final class QrCodeExtension extends AbstractExtension
{
    // Colors that cannot appear by chance in the drawing: they are replaced once the SVG is written.
    private const DARK = '#010101';
    private const LIGHT = '#fefefe';

    public function getFunctions(): array
    {
        return [
            new TwigFunction('qr_code_svg', $this->svg(...), ['is_safe' => ['html']]),
            new TwigFunction('qr_code_data_uri', $this->dataUri(...)),
        ];
    }

    public function svg(string $value, string $level = 'M', int $margin = 1): string
    {
        $svg = $this->draw($value, $level, $margin);
        if ('' === $svg) {
            return '';
        }

        return str_ireplace([self::DARK, self::LIGHT, '<svg '], ['currentColor', 'transparent', '<svg aria-hidden="true" focusable="false" '], $svg);
    }

    public function dataUri(string $value, string $level = 'M', int $margin = 1, string $foreground = '#000000', string $background = '#ffffff'): string
    {
        $svg = $this->draw($value, $level, $margin, true);
        if ('' === $svg) {
            return '';
        }
        $svg = str_ireplace([self::DARK, self::LIGHT], [htmlspecialchars($foreground, \ENT_QUOTES), htmlspecialchars($background, \ENT_QUOTES)], $svg);

        return 'data:image/svg+xml;base64,'.base64_encode($svg);
    }

    private function draw(string $value, string $level, int $margin, bool $standalone = false): string
    {
        if ('' === $value) {
            return '';
        }
        try {
            // The size only sets the units of the drawing: the SVG keeps its viewBox and scales with its container.
            $style = new RendererStyle(256, max(0, $margin), null, null, Fill::uniformColor(new Rgb(254, 254, 254), new Rgb(1, 1, 1)));
            $svg = (new Writer(new ImageRenderer($style, new SvgImageBackEnd())))->writeString($value, 'UTF-8', $this->level($level));
        } catch (\Throwable) {
            // The text is too long for the level (or cannot be encoded): the component shows its error text.
            return '';
        }
        $svg = (string) preg_replace('/^<\?xml[^>]*\?>\s*/', '', $svg);
        if (!$standalone) {
            // Without a width and a height, the SVG fills the box it is placed in.
            $svg = (string) preg_replace('/(<svg\b[^>]*?)\s+width="[^"]*"\s+height="[^"]*"/', '$1', $svg, 1);
        }

        return $svg;
    }

    private function level(string $level): ErrorCorrectionLevel
    {
        $level = in_array(strtoupper($level), ['L', 'M', 'Q', 'H'], true) ? strtoupper($level) : 'M';

        // bacon/bacon-qr-code 2 has static constructors, version 3 an enum.
        return enum_exists(ErrorCorrectionLevel::class) ? constant(ErrorCorrectionLevel::class.'::'.$level) : \call_user_func([ErrorCorrectionLevel::class, $level]);
    }
}
