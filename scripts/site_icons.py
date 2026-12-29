"""Synchronize tab and touch icons across the static site or a staged build."""

import argparse
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
FAVICON = '/images/meta.ico'
TOUCH_ICON = '/images/meta-touch.png'
TAGS = (
    f'<link rel="icon" type="image/x-icon" sizes="16x16 32x32" href="{FAVICON}">',
    f'<link rel="apple-touch-icon" sizes="160x160" href="{TOUCH_ICON}">',
)
ICON = re.compile(
    r"""<link\b(?=[^>]*\brel=["'](?:shortcut icon|icon|apple-touch-icon|mask-icon)["'])[^>]*>""",
    re.I,
)
# PaperMod also emits the publisher logo in two forms of JSON-LD.
LOGO = re.compile(r'("logo":\s*(?:\{\s*"@type":\s*"ImageObject",\s*"url":\s*)?")https://yufeng98\.github\.io/[^"]+"')


def pages(directory):
    if directory:
        yield from directory.rglob('*.html')
        return
    for entry in ROOT.iterdir():
        if entry.name.startswith('.') or entry.name in ('blog', 'external'):
            continue
        if entry.is_dir():
            yield from entry.rglob('*.html')
        elif entry.suffix == '.html':
            yield entry


def synchronize(html):
    head, end, body = html.partition('</head>')
    if not end:
        raise ValueError('Missing </head>')
    # Reuse the first icon position. Pages without icons get them before the title.
    first = ICON.search(head) or re.search(r'<title\b', head, re.I)
    if not first:
        raise ValueError('Missing title and icons')
    indent = re.search(r'[ \t]*$', head[:first.start()])[0]
    tags = ('\n' + indent).join(TAGS)
    if ICON.search(head):
        # Drop the remaining icon tags without disturbing surrounding markup.
        tail = re.sub(r'^[ \t]*' + ICON.pattern + r'[ \t]*\n', '',
                      head[first.end():], flags=re.M | re.I)
        head = head[:first.start()] + tags + ICON.sub('', tail)
    else:
        head = head[:first.start()] + tags + '\n' + indent + head[first.start():]
    head = LOGO.sub(rf'\g<1>https://yufeng98.github.io{TOUCH_ICON}"', head)
    return head + end + body


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='report differences without writing')
    parser.add_argument('--stage', type=Path, help='only process a generated site before publication')
    args = parser.parse_args()
    for icon in (FAVICON, TOUCH_ICON):
        if not (ROOT / icon.lstrip('/')).is_file():
            raise SystemExit(f'Missing site icon: {icon}')
    files = sorted(pages(args.stage))
    changed = []
    for path in files:
        original = path.read_text(encoding='utf-8')
        updated = synchronize(original)
        if updated != original:
            changed.append(str(path))
            if not args.check:
                path.write_text(updated, encoding='utf-8')
    if args.check and changed:
        raise SystemExit('Run python3 scripts/site_icons.py to update icons in:\n' + '\n'.join(changed))
    print(f'Site icons OK in {len(files)} pages ({len(changed)} updated).')


if __name__ == '__main__':
    main()
