"""Apply the homepage copyright to the generated site before publishing it."""

from datetime import date
from pathlib import Path
import re
import sys


def add_footer(html):
    if re.search(r'http-equiv=["\']refresh', html, re.I) or 'id="copyright-year"' in html:
        return html

    year = date.today().year
    notice = f'&copy; <span id="copyright-year">{year}</span> Yufeng Gu'
    script = '<script src="/copyright.js"></script>'
    footer = f'<footer class="footer">{notice}</footer>\n{script}'

    if '<footer class="footer">' in html:
        # Keep PaperMod's article metadata and navigation intact.
        return re.sub(r'<footer class="footer">.*?</footer>', footer, html, count=1, flags=re.S)

    if '<main class="content">' in html:
        # The tutorial's sidebars flank the scrolling main column.
        footer = f'<footer style="text-align:center;color:var(--fg-dim);font-size:14px;margin-top:2rem">{notice}</footer>'
        return html.replace('</main>', f'{footer}\n{script}\n</main>', 1)

    if '<footer>' in html:
        # Retain the interactive chart's source and ownership credits above the footer.
        footer = f'<footer style="text-align:center">{notice}</footer>'
        return re.sub(r'<footer>(.*?)</footer>', rf'<div class="muted">\1</div>\n{footer}\n{script}', html, count=1, flags=re.S)

    return html.replace('</body>', f'{footer}\n</body>', 1)


if __name__ == '__main__':
    for path in Path(sys.argv[1]).rglob('*.html'):
        original = path.read_text(encoding='utf-8')
        updated = add_footer(original)
        if original != updated:
            path.write_text(updated, encoding='utf-8')
