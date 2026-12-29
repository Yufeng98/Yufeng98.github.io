"""Link the two Hugo articles to their hand-written Chinese translations."""

from pathlib import Path
import sys


def link_translation(html, slug):
    origin = 'https://yufeng98.github.io'
    en = f'/public/blogs/{slug}/'
    zh = f'/blogs/{slug}/zh/'
    english = f'<link rel="alternate" hreflang="en" href="{origin}{en}">'
    chinese = f'<link rel="alternate" hreflang="zh-CN" href="{origin}{zh}">'
    alternate = f'<link rel="alternate" hreflang="x-default" href="{origin}{en}">'
    script = '<script src="/blogs/language.js" defer></script>'
    switch = (
        '<span style="white-space:nowrap"> &middot; <span aria-current="page">English</span> / '
        f'<a href="{zh}" lang="zh-CN" hreflang="zh-CN" style="text-decoration:underline">中文</a></span>'
    )
    if english not in html or '<div class="post-meta">' not in html:
        raise ValueError(f'Unexpected Hugo article template for {slug}')
    if chinese not in html:
        html = html.replace(english, '\n'.join((english, chinese, alternate, script)), 1)
    responsive = '<style>.post-content figure img { max-width: 100%; min-width: 0; height: auto; align-self: center; }</style>'
    if slug == 'modern-quantization-methods-in-llm' and responsive not in html:
        html = html.replace(script, f'{script}\n{responsive}', 1)
    if switch not in html:
        pos = html.index('\n', html.index('<div class="post-meta">'))
        html = html[:pos] + switch + html[pos:]
    return html


if __name__ == '__main__':
    for slug in ('modern-quantization-methods-in-llm', 'tool-tutorial'):
        path = Path(sys.argv[1]) / 'blogs' / slug / 'index.html'
        original = path.read_text(encoding='utf-8')
        updated = link_translation(original, slug)
        if updated != original:
            path.write_text(updated, encoding='utf-8')
