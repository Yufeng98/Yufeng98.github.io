# Keep shared UI consistent

- Unless the user limits the scope, apply changes to shared elements such as icons, branding, navigation, banners and footers across every page that uses them. Check the homepage, lists, articles in every language, standalone projects, redirects and legacy pages. Update generation steps too so rebuilds keep the change.
- Define tab and touch icons in `scripts/site_icons.py`. Run `python3 scripts/site_icons.py` after changing them or adding pages. Keep icon paths root-relative so nested pages use the same assets.
- Verify all pages with `python3 scripts/site_icons.py --check` before publishing.
