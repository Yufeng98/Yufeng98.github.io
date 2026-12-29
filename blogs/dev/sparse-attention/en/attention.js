(() => {
  const zh = document.documentElement.lang === 'zh-CN';
  const byId = id => document.getElementById(id);
  const context = byId('context-size');
  const similarity = byId('similarity');
  const strength = byId('strength');
  const format = n => n.toLocaleString(document.documentElement.lang);

  function updateSearch() {
    const tokens = 2 ** context.valueAsNumber;
    const full = 5 * tokens;
    const pooled = tokens + 4 * Math.min(tokens, 2048 * 8);
    context.setAttribute('aria-valuetext', format(tokens) + (zh ? ' 个位置' : ' positions'));
    byId('context-label').value = format(tokens);
    byId('full-count').textContent = format(full);
    byId('pool-count').textContent = format(pooled);
    byId('pool-bar').style.width = (100 * pooled / full) + '%';
  }

  function plotChange(name, delta) {
    const bar = byId(name + '-bar');
    bar.style.left = Math.min(50, 50 + delta * 12.5) + '%';
    bar.style.width = Math.abs(delta * 12.5) + '%';
    byId(name + '-change').textContent = (delta > 0 ? '+' : '') + delta.toFixed(2);
  }

  function updateDelta() {
    for (const input of [similarity, strength]) {
      const value = (input.valueAsNumber / 100).toFixed(2);
      input.setAttribute('aria-valuetext', value);
      byId(input.id + '-label').value = value;
    }
    const change = (6 - 2) * strength.valueAsNumber / 100;
    plotChange('same', change);
    plotChange('other', change * similarity.valueAsNumber / 100);
  }

  context.addEventListener('input', updateSearch);
  similarity.addEventListener('input', updateDelta);
  strength.addEventListener('input', updateDelta);
  updateSearch();
  updateDelta();
  document.querySelectorAll('.attention .control').forEach(el => el.hidden = false);
})();
