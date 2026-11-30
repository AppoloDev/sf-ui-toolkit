#!/usr/bin/env python3
"""Adds or replaces the README row of a recipe, keeping the tables sorted.

Usage: readme-row.py <slug> "<description>" [--block]
Components go in the table of their category (the `<!-- category: ... -->` comment of docs/<slug>.md, under
"## Components"), blocks in the "Block" table (under "## Blocks"). A new category gets its own table.
"""
import argparse, re, subprocess

CATEGORIES = ['Text and number inputs', 'Selection and pickers', 'Interactive controls', 'Date and time', 'Buttons and actions', 'Navigation', 'Feedback and status', 'Data and lists', 'Media', 'Effects and animation', 'Layout', 'Chat and AI', 'Developer tools']

parser = argparse.ArgumentParser()
parser.add_argument('slug')
parser.add_argument('description')
parser.add_argument('--block', action='store_true')
args = parser.parse_args()

root = subprocess.check_output(['git', 'rev-parse', '--show-toplevel'], text=True).strip()
path = root + '/README.md'
lines = open(path).read().split('\n')
row = '| `%s` | %s | [Documentation](https://appolodev.github.io/sf-ui-toolkit/%s.html) |' % (args.slug, args.description, args.slug)


def fill(header_index):
    """Rewrite the table whose header is at header_index with the new row, sorted by slug."""
    start = header_index + 2
    end = start
    while end < len(lines) and lines[end].startswith('|'):
        end += 1
    rows = [r for r in lines[start:end] if not r.startswith('| `%s` |' % args.slug)]
    rows.append(row)
    rows.sort(key=lambda r: r.split('`')[1])
    lines[start:end] = rows


if args.block:
    fill(lines.index('| Block | Description | Docs |'))
    print('README row written in the Block table')
else:
    docs = open('%s/docs/%s.md' % (root, args.slug)).read()
    match = re.search(r'<!--\s*category:\s*(.+?)\s*-->', docs)
    if not match or match.group(1) not in CATEGORIES:
        raise SystemExit('docs/%s.md needs `<!-- category: ... -->` under its description, one of: %s' % (args.slug, ', '.join(CATEGORIES)))
    category = match.group(1)
    # A recipe that changed category leaves its old table.
    for i, line in enumerate(lines):
        if line.startswith('| `%s` |' % args.slug):
            del lines[i]
            break
    heading = '### %s' % category
    if heading not in lines:
        # Insert the new category before the first later one that exists, else before "## Blocks".
        later = [c for c in CATEGORIES[CATEGORIES.index(category) + 1:] if '### %s' % c in lines]
        at = lines.index('### %s' % later[0]) if later else lines.index('## Blocks')
        lines[at:at] = [heading, '', '| Component | Description | Docs |', '|---|---|---|', '', ]
    index = lines.index(heading)
    fill(index + 2)
    print('README row written in the %s table' % category)
open(path, 'w').write('\n'.join(lines))
