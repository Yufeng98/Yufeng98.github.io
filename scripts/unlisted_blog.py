"""Build the unlisted /blogs/dev/ snapshot in a separate main worktree.

Only explicitly selected posts are copied. Already public entries use the live
site's links. Nothing in this script commits, pushes, or deletes a post.
"""

import argparse
from pathlib import Path
import re
from shutil import copyfile
from urllib.parse import urljoin

ROOT = Path(__file__).resolve().parents[1]
BASE = '/blogs/dev/'
ORIGIN = 'https://yufeng98.github.io'
TECH = ('ai-model-architecture', '100b-tokens', 'sparse-attention', 'kv-cache-storage-hierarchy')
MISC = ('diaoyu-fortress', 'emperors-and-marriage', 'connecticut', 'jiaohuaji')
PROJECTS = ('motivation-mining',)
ITEM = re.compile(r'<li>.*?</li>', re.S)
TITLE = re.compile(r'<a class="post-title" href="([^"]+)"')
DIRECTIVES = '''  <meta name="robots" content="noindex, nofollow, noarchive, noimageindex">
  <meta name="referrer" content="no-referrer">'''


def unlist(html):
    if '<head>' not in html or 'name="robots"' in html:
        raise ValueError('Unexpected page head. Check robots directives before publishing.')
    html = html.replace('<head>', '<head>\n' + DIRECTIVES, 1)
    html = re.sub(r'href="(?:\.\./)+stylesheet\.css', 'href="/stylesheet.css', html)
    html = html.replace('src="/blogs/language.js"', 'src="/blogs/dev/language.js"')
    return re.sub(r'href="/blogs/(?=["#])', f'href="{BASE}', html)


def title_url(item):
    return urljoin('/blogs/', TITLE.search(item)[1])


def index(public, paths):
    # Preserve the order and both sections of the dev index. Omit any future
    # drafts until their slugs are explicitly included above.
    published = {title_url(item): item for item in ITEM.findall(public) if TITLE.search(item)}
    selected = set()

    def entry(match):
        item = match[0]
        if not TITLE.search(item):
            raise ValueError('Unexpected list item in blogs/index.html')
        url = title_url(item)
        for prefix, slug in paths.items():
            if url.startswith(prefix):
                selected.add(slug)
                if url in published:
                    raise ValueError(f'{url} is still listed publicly')
                return re.sub(r'href="\.\./(?:miscellaneous|projects)/', 'href="', item)
        if url not in published:
            return ''
        # Use the dev labels and a direct translation link where it already
        # exists on the public site. Never link a reader to an absent draft.
        if 'post-translation' not in published[url] and url != '/blogs/pim/':
            item = re.sub(r' <a class="post-translation" .*?</a>', '', item)
        return re.sub(r'href="([^"]+)"', lambda m: f'href="{urljoin("/blogs/", m[1])}"', item)

    template = unlist((ROOT / 'blogs/index.html').read_text())
    template = template.replace(ORIGIN + '/blogs/"', ORIGIN + BASE + '"')
    template = template.replace('<title>Blog |', '<title>Blog preview |')
    template = template.replace('<h1>Blog</h1>', '<h1>Blog <span class="post-tag">Preview</span></h1>')
    html = ITEM.sub(entry, template)
    if selected != set(paths.values()):
        raise ValueError('Missing entries in dev: ' + str(set(paths.values()) - selected))
    return re.sub(r'(?m)^ +\n', '', html)


def build(main):
    if ROOT == main:
        raise ValueError('Use a separate checkout for the public site')
    paths = {f'/blogs/{s}/': s for s in TECH}
    paths.update({f'/miscellaneous/{s}/': s for s in MISC})
    paths.update({f'/projects/{s}/': s for s in PROJECTS})
    output = main / BASE.strip('/')
    page = index((main / 'blogs/index.html').read_text(), paths)
    output.mkdir(parents=True, exist_ok=True)
    stale = {p.name for p in output.iterdir() if p.is_dir()} - set(paths.values())
    if stale:
        raise ValueError('Remove obsolete preview directories before rebuilding: ' + ', '.join(sorted(stale)))
    for prefix, slug in paths.items():
        folder = ROOT / prefix.strip('/')
        if not (folder / 'index.html').is_file():
            raise FileNotFoundError(folder / 'index.html')
        for file in folder.rglob('*'):
            if not file.is_file() or file.is_symlink() or file.suffix not in {'.html', '.js', '.css', '.webp', '.svg'}:
                continue
            dest = output / slug / file.relative_to(folder)
            dest.parent.mkdir(parents=True, exist_ok=True)
            if file.suffix == '.html':
                html = unlist(file.read_text()).replace(ORIGIN + prefix, ORIGIN + BASE + slug + '/')
                dest.write_text(html)
            else:
                copyfile(file, dest)
    if TECH:
        copyfile(ROOT / 'blogs/language.js', output / 'language.js')
    if 'sparse-attention' in TECH or 'kv-cache-storage-hierarchy' in TECH:
        copyfile(ROOT / 'blogs/technical-diagrams.css', output / 'technical-diagrams.css')
    (output / 'index.html').write_text(page)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('main', type=Path, help='public checkout containing blogs/index.html')
    args = parser.parse_args()
    build(args.main.resolve())
