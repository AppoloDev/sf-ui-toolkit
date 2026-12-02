// Moves the dropdown of every Symfony UX Autocomplete field (Tom Select) to <body>, so a container with
// `overflow: clip` or `overflow: auto` (a Card, a Table wrapper, a scroll area) cannot cut it.
//
// Import it once, before Stimulus starts: import './modules/autocomplete-dropdown.js';
//
// A field inside a <dialog> or a [popover] (Dialog, Sheet, Drawer, Popover...) keeps its dropdown in place: those
// elements live in the top layer, which no z-index can overtake, so a dropdown in <body> would stay behind them.
// A field that already sets `dropdownParent` (event.detail.options) is left alone.

document.addEventListener('autocomplete:pre-connect', (event) => {
    const options = event.detail.options;

    if (undefined !== options.dropdownParent || event.target.closest('dialog, [popover]')) {
        return;
    }

    options.dropdownParent = 'body';
});

document.addEventListener('autocomplete:connect', (event) => {
    const tomSelect = event.detail.tomSelect;

    if ('body' !== tomSelect.settings.dropdownParent) {
        return;
    }

    // The tokens of the theme (`--popover`, `--accent`...) come from a `.dark` class that may sit on an ancestor
    // of the field, not on <html>: the dropdown carries it along.
    if (tomSelect.input.closest('.dark') && !document.documentElement.classList.contains('dark')) {
        tomSelect.dropdown.classList.add('dark');
    }

    // Tom Select follows the scroll of the window; a field in a scrolling container needs the same for it.
    const follow = () => tomSelect.positionDropdown();
    tomSelect.on('dropdown_open', () => {
        window.addEventListener('scroll', follow, true);
        window.addEventListener('resize', follow);
    });
    tomSelect.on('dropdown_close', () => {
        window.removeEventListener('scroll', follow, true);
        window.removeEventListener('resize', follow);
    });
});
