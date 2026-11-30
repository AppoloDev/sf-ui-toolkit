# Breadcrumbs

> A breadcrumb trail written as data: a list of links and the current page, on the official Breadcrumb.
<!-- category: Navigation -->

## Installation

- breadcrumb

## Usage

```twig
<twig:Breadcrumbs :items="[{label: 'Home', path: path('app_home')}, {label: 'Projects', path: path('app_projects')}]" current="Atlas" />
```

## Examples

### Basic

Links for the parents, then the current page.

<!-- height: 100 -->

```twig
<twig:Breadcrumbs :items="[{label: 'Home', path: '/'}, {label: 'Projects', path: '/projects'}]" current="Atlas" />
```

### Without Parents

Only the current page.

<!-- height: 100 -->

```twig
<twig:Breadcrumbs current="Dashboard" />
```

### Text Items

An item without a path is plain text, useful for a section that has no page.

<!-- height: 100 -->

```twig
<twig:Breadcrumbs :items="[{label: 'Home', path: '/'}, {label: 'Settings'}]" current="Profile" />
```

### Long Trail

The trail wraps on small screens.

<!-- height: 120 -->

```twig
<twig:Breadcrumbs :items="[{label: 'Home', path: '/'}, {label: 'Documents', path: '/d'}, {label: 'Contracts', path: '/d/c'}, {label: '2026', path: '/d/c/2026'}]" current="Supplier agreement" />
```

### Another Language

The accessible name is a prop.

<!-- height: 100 -->

```twig
<twig:Breadcrumbs label="Fil d'Ariane" :items="[{label: 'Accueil', path: '/'}, {label: 'Projets', path: '/projets'}]" current="Atlas" />
```

## Accessibility

- It is the official Breadcrumb: a `nav` with an accessible name, an ordered list, the separators hidden from assistive technology and the current page marked with `aria-current="page"`.

## API

### `<twig:Breadcrumbs>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | array | `[]` | The parents: `label` and `path`. An item without a path is not a link. |
| `current` | string | | The current page, last and not a link. |
| `label` | string | `Breadcrumb` | The accessible name of the navigation. |

| Block | Description |
| --- | --- |
| `default` | Not used. |
