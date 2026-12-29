"""Add the language selector and localizable strings to the generated chart.

Usage: python3 scripts/localize_chart.py public
Apply after public_footers.py. The source English chart comes from myblog.
"""
from pathlib import Path
import sys


def insert_once(text, old, new):
    if new in text:
        return text
    if text.count(old) != 1:
        raise ValueError(f"Unexpected scaling chart template near {old!r}")
    return text.replace(old, new)


def chart_html(page):
    page = insert_once(page, '<div class="links">', '''<nav class="chart-language" aria-label="Language">
    <a href="?lang=en" lang="en" hreflang="en">English</a> /
    <a href="?lang=zh" lang="zh-CN" hreflang="zh-CN">中文</a>
  </nav>
  <div class="links">''')
    page = insert_once(page, '</head>', '''<link rel="stylesheet" href="/blogs/ai-datacenter-survey/locale.css">
</head>''')
    return insert_once(page, '<script src="js/chart.js"></script>', '''<script src="/blogs/ai-datacenter-survey/locale.js"></script>
<script src="js/chart.js"></script>''')


def chart_js(source):
    # Preserve the original data, rendering logic and English labels. Translate
    # data-dependent UI at render time, including text drawn on ECharts' canvas.
    if 'const zh = document.documentElement.lang === "zh-CN";' in source:
        return source
    replacements = (
        ('const D = window.SCALING_DATA;', 'const zh = document.documentElement.lang === "zh-CN";\n  const D = window.SCALING_DATA;'),
        ('const DATASET_LABEL = {', 'const DATASET_LABEL = zh ? { "survey-figure": "综述图 2", "survey-table": "综述第 5 节各表", "chip-corpus": "芯片资料库（public/chips）" } : {'),
        ('const STATUS_LABEL = {', 'const STATUS_LABEL = zh ? { released: "已发布", preliminary: "初步规格", forthcoming: "即将发布" } : {'),
        ('return MONTHS[', 'if (zh) return y + " 年 " + Number(m) + " 月";\n    return MONTHS['),
        ('> Select all</label>', "> ' + (zh ? '全选' : 'Select all') + '</label>"),
        ('>Status:</span>', ">' + (zh ? '状态' : 'Status:') + '</span>"),
        ('esc(p.status)', 'esc(zh ? STATUS_LABEL[p.status] : p.status)'),
        ('>Source:</span>', ">' + (zh ? '来源' : 'Source:') + '</span>"),
        ('>Click for details</span>', ">' + (zh ? '点击查看详情' : 'Click for details') + '</span>"),
        ('+ "%/yr"', '+ (zh ? "%/年" : "%/yr")'),
        ('+ " points shown"', '+ (zh ? " 个可见数据点" : " points shown")'),
        ('? "<span>Model</span>"', '? (zh ? "<span>模型</span>" : "<span>Model</span>")'),
        ('"<table><thead><tr><th>Metric', '(zh ? "<table><thead><tr><th>指标</th><th>数值</th><th>相对基准</th><th>来源</th><th>备注</th></tr></thead><tbody>" : "<table><thead><tr><th>Metric'),
        ('</thead><tbody>" + rows + "</tbody></table>"', '</thead><tbody>") + rows + "</tbody></table>"'),
        (">Corpus notes: '", ">' + (zh ? '芯片资料库 · ' : 'Corpus notes: ')"),
        ('= "(" + D.sources.length + " sources, "', '= zh ? "（共 " + D.sources.length + " 条，当前引用 " + used.size + " 条）" : "(" + D.sources.length + " sources, "'),
        ('t.innerHTML = "<thead>', 't.innerHTML = (zh ? "<thead><tr><th>数据点</th><th>厂商或机构</th><th>日期</th><th>指标</th><th>数值</th><th>相对基准</th><th>状态</th><th>数据集</th><th>来源</th></tr></thead><tbody>" : "<thead>'),
        ('</thead><tbody>" + rows + "</tbody>"', '</thead><tbody>") + rows + "</tbody>"'),
    )
    for old, new in replacements:
        source = insert_once(source, old, new)
    for original, localized in (
        ("Chart data or ECharts failed to load.", "图表数据或 ECharts 加载失败。"),
        ("Reset zoom", "重置缩放"), ("Save image", "保存图片"),
        ("Release date", "发布日期"), ("Normalized scaling (log scale)", "相对基准的倍数（对数坐标）"),
    ):
        source = insert_once(source, f'"{original}"', f'zh ? "{localized}" : "{original}"')
    return source


if __name__ == '__main__':
    base = Path(sys.argv[1]) / 'blogs' / 'ai-datacenter-survey'
    for file, transform in [('index.html', chart_html), ('js/chart.js', chart_js)]:
        path = base / file
        original = path.read_text(encoding='utf-8')
        updated = transform(original)
        if updated != original:
            path.write_text(updated, encoding='utf-8')
