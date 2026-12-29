import { models } from './models.js';

const zh = document.documentElement.lang.startsWith('zh');
const lang = (en, cn) => zh ? cn : en;
const compare = document.querySelector('.model-comparison');
const picks = [...compare.querySelectorAll('select')];
const grid = compare.querySelector('.model-grid');
const params = new URL(location.href).searchParams;
const keys = ['a', 'b'];

function cell(type, label, href) {
  const el = document.createElement(type);
  el.textContent = label;
  if (href) el.href = href;
  return el;
}

function renderModels() {
  const selected = picks.map(p => models[p.selectedIndex]);
  grid.replaceChildren();
  function field(title, format) {
    const heading = cell('div', title);
    heading.className = 'model-field';
    grid.append(heading, ...selected.map(row => cell('div', format(row))));
  }
  selected.forEach(row => {
    const h = document.createElement('h3');
    h.append(cell('a', row[1], '#' + row[0]));
    grid.append(h);
  });
  field(lang('Attention / state', '注意力与状态'), row => row[zh ? 3 : 2]);
  field(lang('Experts per MoE layer', '单个 MoE 层的专家选择'), row =>
    row[4] === 'dense' ? lang('Dense FFN', '稠密前馈网络') : row[4]);
  field(lang('Backbone depth', '主干深度'), row =>
    zh ? row[5].replace(' modules', ' 个模块') : row[5]);
  selected.forEach(row => {
    const wrap = document.createElement('div');
    const a = cell('a', lang('Source ↗', '原始资料 ↗'), row[6]);
    a.setAttribute('aria-label', lang('Source for ', '原始资料：') + row[1]);
    wrap.append(a);
    grid.append(wrap);
  });
}

function updateURL() {
  const url = new URL(location.href);
  picks.forEach((p, i) => url.searchParams.set(keys[i], p.value));
  history.replaceState(null, '', url);
  syncSwitch();
}

function syncSwitch() {
  const link = document.querySelector('.post-meta a[hreflang]');
  const dest = new URL(link.href);
  picks.forEach((p, i) => dest.searchParams.set(keys[i], p.value));
  dest.hash = location.hash;
  link.href = dest.href;
}

picks.forEach((p, i) => {
  for (const row of models) p.add(new Option(row[1], row[1]));
  const wanted = params.get(keys[i]);
  p.value = models.some(row => row[1] === wanted) ? wanted : ['Kimi K3', 'Kimi K3.1-Pro'][i];
  p.addEventListener('change', () => { renderModels(); updateURL(); });
});
renderModels();
compare.hidden = false;
syncSwitch();
window.addEventListener('hashchange', syncSwitch);

// A given expert is skipped by one token with probability 1 - 8/256.
const batch = document.querySelector('#batch-size');
function showExperts() {
  const tokens = Number(batch.value);
  const fraction = 1 - (1 - 8 / 256) ** tokens;
  document.querySelector('#batch-value').textContent = tokens;
  document.querySelector('#expert-value').textContent = (256 * fraction).toFixed(1);
  document.querySelector('#expert-bar').style.width = 100 * fraction + '%';
}
batch.addEventListener('input', showExperts);
batch.disabled = false;
showExperts();

// Count only the logical K and V tensors. Sink logits do not add a KV entry.
const context = document.querySelector('#context-length');
function showCache() {
  const n = 2 ** Number(context.value);
  const full = n * 24 * 2048;
  const hybrid = (n + Math.min(n, 128)) * 12 * 2048;
  const label = n.toLocaleString('en-US');
  context.setAttribute('aria-valuetext', label + ' tokens');
  document.querySelector('#context-value').textContent = label;
  for (const [name, value] of [['all', full], ['hybrid', hybrid]]) {
    document.querySelector('#' + name + '-size').textContent =
      (value / 2 ** 20).toLocaleString('en-US') + ' MiB';
    document.querySelector('#' + name + '-bar').style.width =
      (100 * value / (2 ** 17 * 24 * 2048)) + '%';
  }
}
context.addEventListener('input', showCache);
context.disabled = false;
showCache();

const passes = document.querySelector('#passes');
function showLoop() {
  const n = Number(passes.value);
  const path = document.querySelector('#variable-path');
  path.replaceChildren();
  for (let i = 0; i < n + 2; i++) {
    const count = (i === 0 || i === n + 1) ? 6 : 12;
    const segment = cell('span', count);
    if (count === 12) segment.className = 'core';
    segment.style.setProperty('--count', count);
    path.append(segment);
  }
  document.querySelector('#pass-value').textContent = n;
  document.querySelector('#depth-value').textContent = 12 + 12 * n;
}
passes.addEventListener('input', showLoop);
passes.disabled = false;
showLoop();
