// The tutorial's script runs after the page has been parsed. Keep the same
// URLs, section IDs and citation links for both languages.
const tutorial = (() => {
  const ui = /* UI_DICTIONARY */ {};
  const chapters = /* CHAPTER_DICTIONARIES */ {};
  const chinese = new URL(location.href).searchParams.get("lang") === "zh";
  const translate = text => chinese && ui[text] || text;

  // Navigation and the search index use relative paths with optional fragments.
  function pathInLanguage(path) {
    return chinese ? path.replace(/\.html(?=#|$)/, ".html?lang=zh") : path;
  }

  function translateChapter() {
    const slug = location.pathname.split("/").pop().replace(/\.html$/, "");
    const content = chapters[slug];
    if (!content) return;
    const decoder = document.createElement("textarea");
    const blocks = ".subs p, .subs li, .subs h3, .subs figcaption, .subs th, .subs td";
    document.querySelectorAll(blocks).forEach(block => {
      // Keep all inline tags, including each citation as a single opaque unit.
      const tags = [];
      decoder.innerHTML = block.innerHTML.replace(/<sup\b[^>]*>.*?<\/sup>|<[^>]+>/gs, tag => {
        tags.push(tag);
        return "@";
      });
      const key = decoder.value.trim().replace(/\s+/g, " ");
      const target = content[key] || ui[key];
      if (!target) return;
      let i = 0;
      block.innerHTML = target.replace(/&/g, "&amp;").replace(/</g, "&lt;")
        .replace(/>/g, "&gt;").replace(/@/g, () => tags[i++]);
    });
    document.querySelectorAll(".subs figure img[alt]").forEach(img => {
      const caption = img.closest("figure").querySelector("figcaption");
      if (caption) img.alt = caption.textContent.trim();
    });
  }

  function heading(text) {
    return text.replace(/^([\d.]+\s+)?(.+)$/, (_, n, title) => (n || "") + translate(title));
  }

  function translatePage() {
    document.documentElement.lang = "zh-CN";
    document.title = document.title.split(" · ").map(heading).join(" · ");
    translateChapter();
    const nodes = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (nodes.nextNode()) {
      const node = nodes.currentNode;
      const text = node.data.trim();
      if (!text || node.parentElement.closest(".sub-body, .ref-list, script, style")) continue;
      if (text === "." && node.parentElement.closest(".prose")) node.data = "。";
      else node.data = node.data.replace(text, heading(text)
        .replace(/^(\d+) sections · (\d+) topics$/, "$1 节 · $2 个主题"));
    }
    document.querySelectorAll("[aria-label], [placeholder]").forEach(el => {
      for (const attr of ["aria-label", "placeholder"]) {
        const text = el.getAttribute(attr);
        if (text) el.setAttribute(attr, text.startsWith("Link to ")
          ? "跳转到" + translate(text.slice(8)) : translate(text));
      }
    });
    document.querySelectorAll("a[href]").forEach(a => {
      const path = a.getAttribute("href");
      if (/^[\w./-]+\.html(?:#|$)/.test(path)) a.setAttribute("href", pathInLanguage(path));
    });
  }

  const styles = document.createElement("style");
  styles.textContent = [
    ".language { flex: none; font-size: 14px; padding: 8px 2px; color: var(--accent) }",
    ".language:hover { text-decoration: underline }",
    ".ref-t { overflow-wrap: anywhere }",
    ".tutorial-home { display: none }",
    "@media(max-width:860px){ .tutorial-home {display: block} }",
    "@media(max-width:560px){ .search-results {right:-43px; width: calc(100vw - 24px)} }"
  ].join("\n");
  document.head.append(styles);

  const sidebar = document.getElementById("sidebar");
  if (sidebar) {
    const home = document.createElement("a");
    home.className = "sb-link tutorial-home";
    home.href = (window.SITE_ROOT || "") + "index.html";
    home.textContent = "Tutorial home";
    sidebar.prepend(home);
  } else {
    document.getElementById("menu-btn").hidden = true;
  }
  if (chinese) translatePage();

  const toggle = document.createElement("a");
  toggle.className = "language";
  toggle.lang = toggle.hreflang = chinese ? "en" : "zh-CN";
  toggle.textContent = chinese ? "English" : "中文";
  function updateLink() {
    const url = new URL(location.href);
    if (chinese) url.searchParams.delete("lang");
    else url.searchParams.set("lang", "zh");
    toggle.href = url.href;
  }
  updateLink();
  window.addEventListener("hashchange", updateLink);
  document.querySelector(".search").before(toggle);

  function searchIndex(entries) {
    return entries.map(e => ({
      ...e,
      t: translate(e.t),
      m: translate(e.m),
      u: pathInLanguage(e.u),
      keywords: (e.t + " " + (ui[e.t] || "")).toLowerCase()
    }));
  }
  return { translate, searchIndex };
})();
