// Keep the reader at the same section when switching languages.
document.querySelectorAll('a[hreflang]').forEach(link => {
  const destination = new URL(link.href);
  function syncFragment() {
    destination.hash = location.hash;
    link.href = destination.href;
  }
  syncFragment();
  window.addEventListener('hashchange', syncFragment);
});
