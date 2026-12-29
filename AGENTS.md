# Yufeng Gu’s personal site

## Find the source

- Run Git commands from the repository root. Check the branch and working tree first. Development usually happens on `dev`. The CUHK prospective-student page and its homepage link have deliberately been kept off `main`. Check the intended scope before porting changes between branches.
- Edit `index.html` for the homepage. Shared styles, mobile navigation and the footer year live in `stylesheet.css`, `navigation.js` and `copyright.js`. Keep published paths under `files/` and `images/` stable.
- Put technical writing in `blogs/`, personal essays in `miscellaneous/`, and standalone interactive projects in `projects/`. Keep page-specific assets beside their page.
- Follow redirects to find the real source before editing, including the English articles under `blogs/<slug>/en/`. Use relative paths for article photos and their thumbnails.
- `external/myblog/` and `external/ai-architecture-system/` are separate Git submodules. The root `public/` tree is tracked generated output. See the README for the legacy build. A regular HTML edit needs no Hugo build or submodule update.

## Keep shared UI consistent

- Unless the user limits the scope, apply changes to shared elements such as icons, branding, navigation, banners and footers across every page that uses them. Check the homepage, lists, articles in every language, standalone projects, redirects and legacy pages. Update generation steps too so rebuilds keep the change.
- Define tab and touch icons in `scripts/site_icons.py`. Run `python3 scripts/site_icons.py` after changing them or adding pages. Keep icon paths root-relative so nested pages use the same assets.

## Add or move an article

1. Use a short lowercase, hyphenated slug and an `index.html` in its folder. Follow `blogs/100b-tokens/` or `miscellaneous/half-marathon-training/` for the shared layout.
2. Write Blog posts in English and Misc posts in Chinese. Keep the author's voice, names, numbers and dates. Update the HTML language, title, description, canonical URL, heading, date and current navigation item. Keep the canonical host `https://yufeng98.github.io`.
3. Update the relevant list in `blogs/index.html` in reverse chronological order. Misc is the final section there. Keep `miscellaneous/index.html` as a redirect. Blog entries include a tag and summary. Misc entries only need a date and title.
4. On a move, update internal links and keep the old address working. Preserve query strings, fragment IDs, media URLs and a no-JavaScript fallback.

## Verify

- Run `python3 scripts/check_site.py` and `git diff --check`. Check staged changes with `git diff --cached --check`.
- Serve the repository root with `python3 -m http.server 8765 --bind 127.0.0.1`. Check the affected list, page, mobile menu and return navigation on narrow and wide screens. Test old links after moves.
- For intentional generated-site updates, inspect the submodule commits and review the full `public/` diff for unexpected removals. The build mirrors its output with `rsync --delete`.
- Keep shared agent instructions in this file. `CLAUDE.md` imports it for older Claude Code versions.
