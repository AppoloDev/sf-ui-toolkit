<?php

namespace App\Twig;

use Twig\Extension\AbstractExtension;
use Twig\TwigFunction;

/**
 * Stands in for the `form_start()` and `form_end()` of the Symfony form extension, which the docs site does not
 * install: the examples never pass a form view, but a template that calls them must still compile.
 */
final class FormStubExtension extends AbstractExtension
{
    public function getFunctions(): array
    {
        return [
            new TwigFunction('form_start', static fn (mixed $form, array $options = []): string => '<form method="post" id="'.htmlspecialchars((string) ($options['attr']['id'] ?? '')).'">', ['is_safe' => ['html']]),
            new TwigFunction('form_end', static fn (mixed $form = null): string => '</form>', ['is_safe' => ['html']]),
        ];
    }
}
