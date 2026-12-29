"""Check the hand-written site's local links, including targets in public/."""

from html.parser import HTMLParser
from pathlib import Path
import subprocess
import sys
from urllib.parse import unquote, urljoin, urlsplit

ROOT = Path(__file__).resolve().parents[1]
ORIGIN = 'https://yufeng98.github.io/'


class Page(HTMLParser):
    def __init__(self, file):
        super().__init__()
        self.links = []
        self.ids = set()
        self.feed(file.read_text(encoding='utf-8'))
        self.close()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get('id'):
            self.ids.add(attrs['id'])
        for key in ('href', 'src', 'poster'):
            if attrs.get(key):
                self.links.append(attrs[key])
        if attrs.get('srcset') and 'data:' not in attrs['srcset']:
            self.links.extend(item.split()[0] for item in attrs['srcset'].split(',') if item.strip())
        if tag == 'meta' and attrs.get('http-equiv', '').lower() == 'refresh':
            self.links.append(attrs['content'].split('=', 1)[-1].strip())


def main():
    subprocess.run([sys.executable, ROOT / 'scripts/site_icons.py', '--check'], check=True)
    files = [ROOT / 'index.html']
    for folder in ('blogs', 'miscellaneous', 'projects', 'prospective-students'):
        files.extend(sorted((ROOT / folder).rglob('*.html')))
    pages = {file: Page(file) for file in files}
    errors = set()
    for file, page in pages.items():
        name = file.relative_to(ROOT).as_posix()
        for link in page.links:
            url = urlsplit(urljoin(ORIGIN + name, link))
            if url.hostname != 'yufeng98.github.io':
                continue
            target = ROOT / unquote(url.path).lstrip('/')
            if target.is_dir():
                target /= 'index.html'
            if not target.is_file():
                errors.add(f'{name} -> {link} (missing file)')
            elif url.fragment and target in pages and unquote(url.fragment) not in pages[target].ids:
                errors.add(f'{name} -> {link} (missing anchor)')
    if errors:
        raise SystemExit('\n'.join(sorted(errors)))
    print(f'Local links OK in {len(pages)} hand-written pages.')


if __name__ == '__main__':
    main()
