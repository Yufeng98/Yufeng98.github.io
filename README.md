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
