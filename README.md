# Yufeng Gu 的个人网站

这是一个可以直接从仓库根目录预览的静态网站。修改主页、技术文章和随笔时，直接编辑 HTML 即可。

## 本地预览

在仓库根目录运行以下命令，然后访问 [主页](http://127.0.0.1:8765/)、[Blog](http://127.0.0.1:8765/blogs/) 或 [Misc](http://127.0.0.1:8765/blogs/#miscellaneous)。

```sh
python3 scripts/check_site.py
python3 -m http.server 8765 --bind 127.0.0.1
```

检查脚本使用 Python 标准库，检查手写页面的本地链接、图片、跳转目标和页内锚点。它也检查指向 `public/` 的路径是否存在，不会抓取外部网站。

全站的标签页图标和触屏图标由 [site_icons.py](scripts/site_icons.py) 统一管理。更换图标或新增页面后，运行 `python3 scripts/site_icons.py` 同步所有页面。上述检查脚本会列出遗漏的页面，旧版网站构建时也会自动同步图标。

## 去哪里修改

| 内容 | 位置 |
| --- | --- |
| 个人主页、研究、新闻和论文 | [index.html](index.html) |
| 技术文章 | [blogs/](blogs/)，其中 [tutorials/](blogs/tutorials/) 保存早期独立教程 |
| 旅行、历史、跑步和生活随笔 | [miscellaneous/](miscellaneous/) |
| 独立项目 | [projects/](projects/)，例如 [Motivation Mining](projects/motivation-mining/) |
| CUHK 博士申请指南 | [prospective-students/](prospective-students/)，目前只在 dev |
| 共享样式、导航和版权年份 | [stylesheet.css](stylesheet.css)、[navigation.js](navigation.js)、[copyright.js](copyright.js) |
| 简历、论文、报告、引用文件和图片 | [files/](files/) 和 [images/](images/) |
| Hugo 博客和架构教程源码 | [external/](external/) 下的两个 Git 子模块 |
| 已生成的旧版网站 | [public/](public/)，由 Git 跟踪，仍有文章从这里提供 |
| 维护脚本 | [scripts/](scripts/) 和 [build-site.sh](build-site.sh) |

**新增文章**时，在对应栏目下创建 `<slug>/index.html`，再更新 [Blog 列表](blogs/index.html) 中对应的分区。随笔列在页尾的 Misc 分区，原 Misc 首页会跳转到这里。可参考 [技术文章](blogs/100b-tokens/index.html) 和 [生活随笔](miscellaneous/half-marathon-training/index.html)。改路径时保留旧地址的跳转。更多编辑约定见 [AGENTS.md](AGENTS.md)。

## 中英文技术文章

Blog 标题默认打开英文版，旁边的「中文」链接直达译文。手写文章的中文版在同目录或同级的 `zh/` 中，两种语言共用章节 ID，方便切换时保留位置。模型架构综述的对比数据维护在调研仓库的 `model-architecture/models.json`，由脚本生成 [models.js](blogs/ai-model-architecture/models.js)。

旧站构建时依次运行以下脚本，单独更新翻译时可在仓库根目录用 `python3 scripts/脚本名.py public` 重新生成相应文件。

- [translate_legacy_posts.py](scripts/translate_legacy_posts.py) 为量化文章和工具教程添加语言链接。
- [localize_chart.py](scripts/localize_chart.py) 接入硬件扩展图表的[中文界面](blogs/ai-datacenter-survey/locale.js)。
- [localize_tutorial.py](scripts/localize_tutorial.py) 载入[章节译文](scripts/tutorial-zh/)和[界面翻译](scripts/tutorial_ui_zh.json)，生成架构教程脚本。

架构教程、硬件图表和论文动机分析使用 `?lang=zh` 打开中文界面，需要启用 JavaScript。

## 分享未列出的文章

在 dev 编辑原文，公开列表由 main 独立维护。要刷新分享页，先把目标文章从 main 的公开列表移除，确认 [unlisted_blog.py](scripts/unlisted_blog.py) 中的 `TECH`、`MISC` 和 `PROJECTS` 只包含准备分享的目录名。在 dev 根目录运行以下命令，参数为 main 的工作目录。

```sh
python3 scripts/unlisted_blog.py ../Yufeng98.github.io
```

脚本把文章和配图复制到 main 的 `blogs/dev/`，已公开的文章沿用常规地址。检查 main 的变更后再发布，新增草稿不会自动上线。移除某篇文章时也要移除对应的预览目录。知道链接的人均可访问，页面的 `noindex` 标记不提供访问控制。

获奖论文分析的源文件在 dev 的 `projects/motivation-mining/`，分享地址是 `/blogs/dev/motivation-mining/`。main 的 `/projects/motivation-mining/` 和 `/posts/motivation-mining/` 仅保留转址页。AI 模型架构的对照表由 `AI-datacenter-survey/model-architecture/build.py` 生成，更新步骤见调研仓库的 `update-model-architecture` skill。

## 仅在更新旧版网站时构建

- [myblog](https://github.com/Yufeng98/myblog) 位于 `external/myblog/`。Hugo 从这里生成量化文章、工具教程、数据中心图表和架构教程入口。
- [AI-architecture-system](https://github.com/Yufeng98/AI-architecture-system) 位于 `external/ai-architecture-system/`。它生成的教程正文会复制到 `public/blogs/ai-architecture-system/docs/`。
- [public_footers.py](scripts/public_footers.py) 在发布前统一页脚。脚本最后用 `rsync --delete` 将暂存结果同步至 `public/`。先检查工作区，避免覆盖未保存的手工修改。

构建需要 Git、Bash、Python 3、Hugo 和 rsync。已用 Hugo 0.165.0 验证。首次初始化需要访问两个子模块，其中 myblog 使用 GitHub SSH 地址。

```sh
git submodule update --init --recursive
./build-site.sh
git diff --stat -- public
git status --short
python3 scripts/check_site.py
```

如果修改了子模块源码，先在对应仓库提交，再在主仓库暂存更新后的子模块指针，最后运行构建。脚本会按主仓库索引中的提交初始化子模块。检查构建结果后，将子模块指针和相应的生成文件一起提交。
