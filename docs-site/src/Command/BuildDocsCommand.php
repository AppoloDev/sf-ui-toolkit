<?php

namespace App\Command;

use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Input\InputOption;
use Symfony\Component\Console\Output\OutputInterface;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Contracts\HttpClient\HttpClientInterface;
use Twig\Environment;

/**
 * Builds the static documentation site.
 *
 * For each docs/<recipe>.md: a <recipe>.html page, plus one preview page per example
 * (preview/<recipe>-<n>.html) shown in an iframe, which makes the responsive width control
 * faithful (media queries apply to the iframe width).
 */
#[AsCommand(name: 'app:build-docs', description: 'Builds the static documentation site into dist/')]
final class BuildDocsCommand extends Command
{
    /** The groups of the components, in the order shown in the sidebar and in the list. */
    private const CATEGORIES = ['Text and number inputs', 'Selection and pickers', 'Interactive controls', 'Date and time', 'Buttons and actions', 'Navigation', 'Feedback and status', 'Data and lists', 'Media', 'Effects and animation', 'Layout', 'Chat and AI', 'Developer tools'];

    /**
     * The Composer packages that nearly every recipe needs (the Toolkit itself, Twig, icons): they are not worth a
     * pictogram or a line in the dependencies of a page, only the other libraries are.
     */
    private const BASELINE_COMPOSER = ['twig/extra-bundle', 'twig/html-extra', 'symfony/ux-twig-component', 'tales-from-a-dev/twig-tailwind-extra', 'symfony/ux-icons'];

    /** @var array<string, string> repository link per package, so a package is looked up once per build */
    private array $repositories = [];

    public function __construct(
        private readonly Environment $twig,
        private readonly HttpClientInterface $http,
        #[Autowire('%kernel.project_dir%')]
        private readonly string $projectDir,
    ) {
        parent::__construct();
    }

    protected function configure(): void
    {
        $this->addOption('output', 'o', InputOption::VALUE_REQUIRED, 'Output directory', null);
    }

    protected function execute(InputInterface $input, OutputInterface $output): int
    {
        $root = dirname($this->projectDir);
        $outDir = $input->getOption('output') ?? $root.'/dist';
        foreach ([$outDir, $outDir.'/preview', $outDir.'/controllers'] as $directory) {
            if (!is_dir($directory) && !mkdir($directory, 0777, true) && !is_dir($directory)) {
                $output->writeln(sprintf('<error>Cannot create %s</error>', $directory));

                return Command::FAILURE;
            }
        }

        $kit = json_decode((string) file_get_contents($root.'/manifest.json'), true) ?: [];

        $kitCss = $this->projectDir.'/var/ux/src/Toolkit/kits/shadcn/kit.css';
        if (!is_file($kitCss)) {
            $output->writeln('<error>The shadcn kit is missing: run bin/fetch-shadcn-kit.sh first.</error>');

            return Command::FAILURE;
        }
        $recipeCss = '';
        foreach (glob($root.'/*/assets/styles/*.css') ?: [] as $stylesheet) {
            $recipeCss .= "\n".file_get_contents($stylesheet);
        }
        $this->twig->addGlobal('kit_css', file_get_contents($kitCss).$recipeCss);

        $pages = [];
        foreach (glob($root.'/docs/*.md') ?: [] as $file) {
            $slug = basename($file, '.md');
            $page = $this->parse((string) file_get_contents($file));
            $page['slug'] = $slug;
            $recipe = json_decode((string) @file_get_contents($root.'/'.$slug.'/manifest.json'), true) ?: [];
            $page['kind'] = 'block' === ($recipe['type'] ?? null) ? 'block' : 'component';
            $page['install'] = $this->install($root, $slug);
            $page['dependencies'] = $this->dependencies($recipe);
            $page['uses_js'] = [] !== array_filter($page['dependencies'], static fn (array $dependency): bool => 'npm' === $dependency['type']);
            $page['uses_php'] = [] !== array_filter($page['dependencies'], static fn (array $dependency): bool => 'composer' === $dependency['type']);
            $pages[$slug] = $page;
        }
        ksort($pages);
        $this->twig->addGlobal('categories', $this->categories($pages));
        foreach ($this->kitPages($root) as $slug => $page) {
            $pages[$slug] = $page;
        }

        // A recipe that overrides a component of the official kit (badge, alert...) also shows the examples of that
        // component, so its page is complete on its own; they come first (default, variants...), then the new ones.
        foreach ($pages as $slug => $page) {
            if ('ux' === $page['kind'] || !isset($pages['ux-'.$slug])) {
                continue;
            }
            $inherited = [];
            foreach ($pages['ux-'.$slug]['examples'] as $example) {
                if ('RTL' !== $example['title']) {
                    $inherited[] = ['added' => false, 'inherited' => true] + $example;
                }
            }
            $examples = array_merge($inherited, $page['examples']);
            if (isset($page['order'])) {
                // Stable sort: the examples that are not listed keep their order, after the listed ones.
                $position = static fn (array $example): int => (false === ($at = array_search($example['title'], $page['order'], true))) ? count($page['order']) : $at;
                $keyed = array_map(static fn (array $example, int $index): array => [$position($example), $index, $example], $examples, array_keys($examples));
                usort($keyed, static fn (array $a, array $b): int => [$a[0], $a[1]] <=> [$b[0], $b[1]]);
                $examples = array_column($keyed, 2);
            }
            $pages[$slug]['examples'] = $examples;
            // The component is documented under Components, with every example of the official kit: its Symfony UX page would repeat it.
            unset($pages['ux-'.$slug]);
        }

        $this->buildControllers($root, $outDir);
        $imports = $this->importMap($pages);
        copy($this->projectDir.'/assets/docs.js', $outDir.'/docs.js');

        $failed = 0;
        foreach ($pages as $page) {
            foreach ($page['examples'] as $index => &$example) {
                $example['preview'] = sprintf('preview/%s-%d.html', $page['slug'], $index + 1);
                try {
                    $example['html'] = $this->twig->createTemplate($example['code'])->render();
                } catch (\Throwable $exception) {
                    // The examples of the official kit are not ours: one that cannot be rendered here is shown as code only.
                    if ('ux' !== $page['kind'] && !($example['inherited'] ?? false)) {
                        throw $exception;
                    }
                    $example['error'] = strtok($exception->getMessage(), "\n");
                    $output->writeln(sprintf('  <comment>%s: "%s" not rendered: %s</comment>', $page['slug'], $example['title'], $example['error']));
                    ++$failed;
                    continue;
                }
                file_put_contents(
                    $outDir.'/'.$example['preview'],
                    $this->twig->render('docs/preview.html.twig', ['html' => $example['html'], 'imports' => $imports, 'autoscroll' => $example['autoscroll'] ?? false]),
                );
            }
            unset($example);

            file_put_contents(
                sprintf('%s/%s.html', $outDir, $page['slug']),
                $this->twig->render('docs/page.html.twig', ['page' => $page, 'pages' => $pages, 'kit' => $kit, 'current_kind' => $page['kind'], 'imports' => $imports]),
            );
            $output->writeln(sprintf('  <info>%s.html</info> (%d examples)', $page['slug'], count($page['examples'])));
        }
        if ($failed > 0) {
            $output->writeln(sprintf('<comment>%d examples of the official kit were not rendered (shown as code).</comment>', $failed));
        }

        $this->writeSearchIndex($pages, $outDir);

        file_put_contents($outDir.'/index.html', $this->twig->render('docs/index.html.twig', ['pages' => $pages, 'kit' => $kit, 'current_kind' => 'kit', 'current_page' => 'index', 'imports' => $imports]));
        file_put_contents($outDir.'/components.html', $this->twig->render('docs/components.html.twig', ['pages' => $pages, 'kit' => $kit, 'current_kind' => 'component', 'current_page' => 'components', 'imports' => $imports]));
        file_put_contents($outDir.'/symfony-ux.html', $this->twig->render('docs/symfony-ux.html.twig', ['pages' => $pages, 'kit' => $kit, 'current_kind' => 'ux', 'current_page' => 'symfony-ux', 'imports' => $imports]));
        file_put_contents($outDir.'/blocks.html', $this->twig->render('docs/blocks.html.twig', ['pages' => $pages, 'kit' => $kit, 'current_kind' => 'block', 'current_page' => 'blocks', 'imports' => $imports]));
        $output->writeln(sprintf('<info>%d components documented in %s</info>', count($pages), $outDir));

        return Command::SUCCESS;
    }

    /**
     * The components grouped by category, in the order of CATEGORIES.
     *
     * @param array<string, array<string, mixed>> $pages
     *
     * @return array<string, array<string, array<string, mixed>>> category => slug => page
     */
    private function categories(array $pages): array
    {
        $groups = array_fill_keys(self::CATEGORIES, []);
        foreach ($pages as $slug => $page) {
            if ('component' !== $page['kind']) {
                continue;
            }
            $category = $page['category'] ?? null;
            if (null === $category || !isset($groups[$category])) {
                throw new \RuntimeException(\sprintf('The page "%s" needs a known category: add `<!-- category: ... -->` under its description, one of: %s.', $slug, implode(', ', self::CATEGORIES)));
            }
            $groups[$category][$slug] = $page;
        }

        return array_filter($groups);
    }

    /**
     * search-index.json: one entry per page and one per example (title, description, Twig code), read by the search
     * box of the docs. Loaded on first use, so the pages stay light.
     *
     * @param array<string, array<string, mixed>> $pages
     */
    private function writeSearchIndex(array $pages, string $outDir): void
    {
        $entries = [];
        foreach ($pages as $page) {
            $entries[] = [
                'p' => $page['slug'],
                'k' => $page['kind'],
                't' => $page['title'],
                'd' => trim(strip_tags((string) ($page['description'] ?? ''))),
            ];
            foreach ($page['examples'] as $index => $example) {
                $entries[] = [
                    'p' => $page['slug'],
                    'k' => $page['kind'],
                    't' => $page['title'],
                    'i' => $index + 1,
                    'e' => $example['title'],
                    'd' => trim(strip_tags((string) ($example['description'] ?? ''))),
                    'c' => (string) $example['code'],
                ];
            }
        }
        file_put_contents($outDir.'/search-index.json', json_encode($entries, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR));
    }

    /**
     * The "Symfony UX" section: one page per component of the official shadcn kit, generated from its README (title,
     * description, usage, examples, accessibility), plus the examples of docs/symfony-ux/<component>.md, which are
     * added here because shadcn/ui documents them and the official kit does not.
     *
     * @return array<string, array<string, mixed>>
     */
    private function kitPages(string $root): array
    {
        $pages = [];
        $files = glob($this->projectDir.'/var/ux/src/Toolkit/kits/shadcn/*/README.md') ?: [];
        sort($files);
        foreach ($files as $file) {
            $name = basename(dirname($file));
            // login-01, signup-01 and sidebar-01 are page blocks of the kit, not components.
            if (1 === preg_match('/^(login|signup|sidebar)-\d+$/', $name)) {
                continue;
            }
            $page = $this->kitPage((string) file_get_contents($file));
            $page['slug'] = 'ux-'.$name;
            $page['name'] = $name;
            $page['kind'] = 'ux';
            $page['shadcn'] = [$name];
            // The JavaScript packages of the official recipe (Embla for the carousel...) go to the import map of the previews.
            $officialManifest = dirname($file).'/manifest.json';
            $officialNpm = is_file($officialManifest) ? (json_decode((string) file_get_contents($officialManifest), true)['dependencies']['npm'] ?? []) : [];
            $page['install'] = ['command' => sprintf('php bin/console ux:install %s --kit=shadcn', $name), 'description' => '', 'composer' => [], 'npm' => [], 'previewNpm' => $officialNpm, 'files' => []];

            $added = $root.'/docs/symfony-ux/'.$name.'.md';
            if (is_file($added)) {
                foreach ($this->parse((string) file_get_contents($added))['examples'] as $example) {
                    $page['examples'][] = $example + ['added' => true];
                }
            }
            $page['added_count'] = count(array_filter($page['examples'], static fn (array $example): bool => $example['added'] ?? false));
            $pages[$page['slug']] = $page;
        }

        return $pages;
    }

    /**
     * @return array<string, mixed>
     */
    private function kitPage(string $readme): array
    {
        $page = ['title' => 'Untitled', 'kind' => 'ux', 'description' => '', 'usage' => null, 'examples' => [], 'extending' => [], 'shadcn' => [], 'accessibility' => [], 'api' => []];
        $twig = static fn (string $body): ?string => preg_match('/```twig[^\n]*\n(.*?)```/s', $body, $match) ? rtrim($match[1]) : null;
        $text = static fn (string $body): string => trim((string) preg_replace(['/```.*?```/s', '/<!--.*?-->/s', '/^:::.*$/m'], '', $body));

        // Comments of a yaml or shell block start with "#": hide the code blocks while headings are split.
        $fences = [];
        $readme = (string) preg_replace_callback('/```.*?```/s', static function (array $match) use (&$fences): string {
            $fences[] = $match[0];

            return sprintf('@@FENCE%d@@', count($fences) - 1);
        }, $readme);
        $restore = static fn (string $body): string => (string) preg_replace_callback('/@@FENCE(\d+)@@/', static fn (array $match): string => $fences[(int) $match[1]], $body);

        $tokens = preg_split('/^(#{1,3}) +(.+)$/m', $readme, -1, PREG_SPLIT_DELIM_CAPTURE) ?: [];
        $part = null;
        for ($i = 1; $i + 2 < count($tokens) + 1; $i += 3) {
            $level = strlen($tokens[$i]);
            $heading = trim($tokens[$i + 1] ?? '');
            $body = $restore($tokens[$i + 2] ?? '');

            if (1 === $level) {
                $page['title'] = $heading;
                $page['description'] = trim((string) preg_replace('/\s+/', ' ', $text($body)));
                if (null !== ($hero = $twig($body))) {
                    $page['examples'][] = ['title' => 'Default', 'description' => '', 'code' => $hero, 'min_height' => 0];
                }
                continue;
            }
            if (2 === $level) {
                $part = mb_strtolower($heading);
                if ('usage' === $part) {
                    $page['usage'] = ['text' => $this->inline($text($body)), 'code' => $twig($body)];
                } elseif ('accessibility' === $part) {
                    preg_match_all('/^- (.+)$/m', $body, $items);
                    $page['accessibility'] = array_map($this->inline(...), $items[1]);
                }
                continue;
            }
            if ('examples' === $part && null !== ($code = $twig($body))) {
                $page['examples'][] = ['title' => $heading, 'description' => $this->inline($text($body)), 'code' => $code, 'min_height' => 0];
            }
        }
        $page['description_html'] = $this->inline($page['description']);

        return $page;
    }

    /**
     * The libraries a recipe depends on, besides the baseline: Composer packages and npm packages with a link to their
     * repository, and the other recipes of this kit.
     *
     * @param array<string, mixed> $recipe the manifest of the recipe
     *
     * @return list<array{type: string, name: string, version: string, url: string}>
     */
    private function dependencies(array $recipe): array
    {
        $dependencies = [];
        foreach ($recipe['dependencies']['composer'] ?? [] as $entry) {
            [$name, $version] = array_pad(explode(':', $entry, 2), 2, '');
            if (!in_array($name, self::BASELINE_COMPOSER, true)) {
                $dependencies[] = ['type' => 'composer', 'name' => $name, 'version' => $version, 'url' => $this->repository('composer', $name, $version)];
            }
        }
        foreach ($recipe['dependencies']['npm'] ?? [] as $entry) {
            $at = strrpos($entry, '@');
            [$name, $version] = (false === $at || 0 === $at) ? [$entry, ''] : [substr($entry, 0, $at), substr($entry, $at + 1)];
            $dependencies[] = ['type' => 'npm', 'name' => $name, 'version' => $version, 'url' => $this->repository('npm', $name, $version)];
        }
        foreach ($recipe['dependencies']['recipe'] ?? [] as $name) {
            $dependencies[] = ['type' => 'recipe', 'name' => $name, 'version' => '', 'url' => $name.'.html'];
        }

        return $dependencies;
    }

    /**
     * The GitHub page of a package, asked to its registry (Packagist, npm); when the registry does not answer or the
     * package is not on GitHub, the page of the package on the registry.
     */
    private function repository(string $type, string $name, string $version): string
    {
        $key = $type.':'.$name.'@'.$version;
        if (isset($this->repositories[$key])) {
            return $this->repositories[$key];
        }
        $fallback = 'npm' === $type ? 'https://www.npmjs.com/package/'.$name : 'https://packagist.org/packages/'.$name;
        $url = $fallback;
        try {
            if ('npm' === $type) {
                $data = $this->http->request('GET', 'https://registry.npmjs.org/'.$name.('' !== $version ? '/'.$version : ''), ['timeout' => 10])->toArray();
                $repository = $data['repository'] ?? null;
                $found = is_array($repository) ? ($repository['url'] ?? '') : (string) $repository;
                $directory = is_array($repository) ? ($repository['directory'] ?? '') : '';
            } else {
                $data = $this->http->request('GET', 'https://repo.packagist.org/p2/'.$name.'.json', ['timeout' => 10])->toArray();
                $found = $data['packages'][$name][0]['source']['url'] ?? '';
                $directory = '';
            }
            if (preg_match('#github\.com[:/]([^/]+/[^/.]+?)(?:\.git)?$#', (string) $found, $match)) {
                $url = 'https://github.com/'.$match[1].('' !== $directory ? '/tree/HEAD/'.$directory : '');
            }
        } catch (\Throwable) {
            // Offline or unknown package: the registry page is a fine link.
        }

        return $this->repositories[$key] = $url;
    }

    /**
     * Copies the recipes' Stimulus controllers and generates controllers.js, which registers them.
     */
    private function buildControllers(string $root, string $outDir): void
    {
        $registrations = [];
        // The shadcn kit controllers (popover, ...) are registered too, as in an app that installed them; the ones
        // importing a package that their recipe does not declare (so the previews would not load it) are left out.
        $files = array_merge(
            glob($root.'/*/assets/controllers/*_controller.js') ?: [],
            glob($this->projectDir.'/shims/*_controller.js') ?: [],
            array_filter(
                glob($this->projectDir.'/var/ux/src/Toolkit/kits/shadcn/*/assets/controllers/*_controller.js') ?: [],
                static function (string $file): bool {
                    $manifest = dirname($file, 3).'/manifest.json';
                    $declared = array_map(
                        static fn (string $package): string => (false === ($at = strrpos($package, '@')) || 0 === $at) ? $package : substr($package, 0, $at),
                        is_file($manifest) ? (json_decode((string) file_get_contents($manifest), true)['dependencies']['npm'] ?? []) : [],
                    );
                    preg_match_all('/^import .* from [\'"]([^\'"]+)[\'"]/m', (string) file_get_contents($file), $matches);

                    return [] === array_diff($matches[1], ['@hotwired/stimulus'], $declared);
                },
            ),
        );
        foreach ($files as $file) {
            $base = basename($file);
            $name = str_replace('_', '-', substr($base, 0, -strlen('_controller.js')));
            copy($file, $outDir.'/controllers/'.$base);
            $registrations[] = sprintf("load('%s', './controllers/%s')", $name, $base);
        }

        // Plain modules of the recipes (assets/modules/*.js) are imported too: they register their own listeners.
        foreach (glob($root.'/*/assets/modules/*.js') ?: [] as $file) {
            $base = basename($file);
            if (!is_dir($outDir.'/modules')) {
                mkdir($outDir.'/modules', 0777, true);
            }
            copy($file, $outDir.'/modules/'.$base);
            $registrations[] = sprintf("import('./modules/%s').catch((error) => console.error('Module \"%s\" failed to load:', error))", $base, $base);
        }

        file_put_contents(
            $outDir.'/controllers.js',
            <<<'JS'
import { Application } from '@hotwired/stimulus';

// Each controller is imported on its own: a broken file only disables that controller, not the others.
const application = Application.start();
const load = (name, path) => import(path)
    .then((module) => application.register(name, module.default))
    .catch((error) => console.error(`Controller "${name}" failed to load:`, error));

window.controllersReady = Promise.all([

JS
            .implode(",\n", $registrations)."\n]);\n",
        );
    }

    /**
     * Import map of the previews: the JavaScript packages that recipes declare in `dependencies.npm`
     * ("name@version") are loaded from esm.sh, and only when a controller actually imports them.
     *
     * @param array<string, array<string, mixed>> $pages
     *
     * @return array<string, string>
     */
    private function importMap(array $pages): array
    {
        $imports = ['@hotwired/stimulus' => 'https://esm.sh/@hotwired/stimulus@3.2.2'];
        foreach ($pages as $page) {
            foreach ([...$page['install']['npm'], ...($page['install']['previewNpm'] ?? [])] as $package) {
                $at = strrpos($package, '@');
                $name = false === $at || 0 === $at ? $package : substr($package, 0, $at);
                $imports[$name] = 'https://esm.sh/'.$package;
            }
        }

        return $imports;
    }

    /**
     * @return array{command: string, composer: list<string>, npm: list<string>, files: list<string>}
     */
    private function install(string $root, string $slug): array
    {
        $manifestFile = $root.'/'.$slug.'/manifest.json';
        $manifest = is_file($manifestFile) ? (json_decode((string) file_get_contents($manifestFile), true) ?: []) : [];

        $files = [];
        $directory = $root.'/'.$slug;
        if (is_dir($directory)) {
            $iterator = new \RecursiveIteratorIterator(new \RecursiveDirectoryIterator($directory, \FilesystemIterator::SKIP_DOTS));
            foreach ($iterator as $file) {
                $relative = substr($file->getPathname(), strlen($directory) + 1);
                if ('manifest.json' !== $relative) {
                    $files[] = $relative;
                }
            }
            sort($files);
        }

        return [
            'command' => sprintf('php bin/console ux:install %s --kit=github.com/AppoloDev/sf-ui-toolkit', $slug),
            'description' => $manifest['description'] ?? '',
            'composer' => $manifest['dependencies']['composer'] ?? [],
            'npm' => $manifest['dependencies']['npm'] ?? [],
            'files' => $files,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    private function parse(string $markdown): array
    {
        $page = ['title' => 'Untitled', 'kind' => 'component', 'description' => '', 'usage' => null, 'examples' => [], 'extending' => [], 'shadcn' => [], 'accessibility' => [], 'api' => []];

        $tokens = preg_split('/^(#{1,3}) +(.+)$/m', $markdown, -1, PREG_SPLIT_DELIM_CAPTURE) ?: [];
        $part = null;
        for ($i = 1; $i + 2 < count($tokens) + 1; $i += 3) {
            $level = strlen($tokens[$i]);
            $heading = trim($tokens[$i + 1] ?? '');
            $body = $tokens[$i + 2] ?? '';

            if (1 === $level) {
                $page['title'] = $heading;
                preg_match_all('/^> ?(.*)$/m', $body, $quote);
                $page['description'] = trim(implode(' ', $quote[1]));
                // <!-- category: Form fields --> puts a component in a group of the sidebar and of the list.
                if (preg_match('/<!--\s*category:\s*(.+?)\s*-->/s', $body, $category)) {
                    $page['category'] = trim($category[1]);
                }
                // <!-- order: Default, Variants, ... --> sets the order of the examples, official ones included.
                if (preg_match('/<!--\s*order:\s*(.+?)\s*-->/s', $body, $order)) {
                    $page['order'] = array_map('trim', explode(',', $order[1]));
                }
                continue;
            }

            if (2 === $level) {
                $part = mb_strtolower($heading);
                if ('usage' === $part) {
                    $page['usage'] = $this->block($body);
                } elseif ('extending' === $part) {
                    $page['extending'][] = ['title' => null] + $this->section($body);
                } elseif ('installation' === $part) {
                    preg_match_all('/^- `?([\w-]+)`?\s*$/m', $body, $recipes);
                    $page['shadcn'] = $recipes[1];
                } elseif ('accessibility' === $part) {
                    preg_match_all('/^- (.+)$/m', $body, $items);
                    $page['accessibility'] = array_map($this->inline(...), $items[1]);
                }
                continue;
            }

            if ('extending' === $part) {
                $page['extending'][] = ['title' => $heading] + $this->section($body);
            } elseif ('examples' === $part) {
                $minHeight = preg_match('/<!--\s*height:\s*(\d+)\s*-->/', $body, $height) ? (int) $height[1] : 0;
                $autoscroll = 1 === preg_match('/<!--\s*autoscroll\s*-->/', $body);
                $block = $this->block((string) preg_replace('/<!--.*?-->/s', '', $body));
                if (null !== $block['code']) {
                    $page['examples'][] = ['title' => $heading, 'description' => $block['text'], 'code' => $block['code'], 'min_height' => $minHeight, 'autoscroll' => $autoscroll];
                }
            } elseif ('api' === $part) {
                $props = [];
                $blocks = [];
                $mode = 'props';
                foreach (preg_split('/\R/', $body) ?: [] as $line) {
                    if (!str_starts_with(trim($line), '|') || preg_match('/^\|[\s:|-]+\|?$/', trim($line))) {
                        continue;
                    }
                    $cells = array_map('trim', explode('|', trim(trim($line), '|')));
                    if ('Prop' === $cells[0]) {
                        $mode = 'props';
                        continue;
                    }
                    if ('Block' === $cells[0]) {
                        $mode = 'blocks';
                        continue;
                    }
                    if ('blocks' === $mode) {
                        $blocks[] = ['name' => $cells[0] ?? '', 'description' => $this->inline($cells[1] ?? '')];
                        continue;
                    }
                    $props[] = ['name' => $cells[0] ?? '', 'type' => $cells[1] ?? '', 'default' => $cells[2] ?? '', 'description' => $this->inline($cells[3] ?? '')];
                }
                $page['api'][] = ['title' => trim($heading, '`'), 'props' => $props, 'blocks' => $blocks];
            }
        }

        $page['description_html'] = $this->inline($page['description']);

        return $page;
    }

    /**
     * Paragraphs and fenced code blocks (any language) of a free-form section. A fence info string such as
     * "js Vanilla" labels the block: consecutive labeled blocks are grouped into tabs, one tab per label.
     *
     * @return array{paragraphs: list<string>, items: list<array<string, mixed>>}
     */
    private function section(string $body): array
    {
        preg_match_all('/```(\w*)[ \t]*([^\n]*)\n(.*?)```/s', $body, $fences, PREG_SET_ORDER);
        $text = trim((string) preg_replace('/```\w*[^\n]*\n.*?```/s', '', $body));

        $items = [];
        foreach ($fences as $fence) {
            $block = ['lang' => $fence[1], 'code' => rtrim($fence[3])];
            $label = trim($fence[2]);
            if ('' === $label) {
                $items[] = ['tabs' => null, 'block' => $block];
                continue;
            }
            $last = count($items) - 1;
            if ($last < 0 || null === $items[$last]['tabs']) {
                $items[] = ['tabs' => [], 'block' => null];
                ++$last;
            }
            $items[$last]['tabs'][$label][] = $block;
        }

        return [
            'paragraphs' => array_values(array_map($this->inline(...), array_filter(array_map('trim', preg_split('/\n\s*\n/', $text) ?: [])))),
            'items' => $items,
        ];
    }

    /**
     * @return array{text: string, code: string|null}
     */
    private function block(string $body): array
    {
        $code = preg_match('/```twig\n(.*?)```/s', $body, $match) ? rtrim($match[1]) : null;
        $text = trim((string) preg_replace('/```twig\n.*?```/s', '', $body));

        return ['text' => $this->inline($text), 'code' => $code];
    }

    /**
     * Escapes the text and turns `code` into <code>. The result is meant for |raw.
     */
    private function inline(string $text): string
    {
        $escaped = htmlspecialchars($text, \ENT_QUOTES | \ENT_SUBSTITUTE, 'UTF-8');

        return (string) preg_replace('/`([^`]+)`/', '<code class="rounded bg-muted px-1 py-0.5 text-[0.85em]">$1</code>', $escaped);
    }
}
