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

const numbers = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });
const percentages = new Intl.NumberFormat('en-US', {
  style: 'percent', minimumFractionDigits: 2, maximumFractionDigits: 2
});
const number = value => value == null ? '—' : numbers.format(value);
const percent = value => value == null ? '—' : percentages.format(value);
const releases = models.map(model => {
  const experts = model.experts;
  return {
    ...model,
    ...experts,
    attention: lang(model.attention_en, model.attention_zh),
    note: lang(model.note_en, model.note_zh),
    depth: zh ? model.depth.replace(' modules', ' 个模块') : model.depth,
    activeShare: model.active_b == null ? null : model.active_b / model.total_b,
    expertShare: experts ? experts.selected / experts.routed : null,
    inclusiveShare: experts ? (experts.selected + experts.shared) / (experts.routed + experts.shared) : null,
    weightGB: model.total_b * 2
  };
});

function sources(model) {
  const links = document.createElement('span');
  const architecture = cell('a', lang('Arch.', '架构'), model.source);
  const size = cell('a', lang('Size', '规模'), model.size_source);
  for (const link of [architecture, size]) {
    link.setAttribute('aria-label', model.name + ' · ' + link.textContent);
  }
  links.append(architecture, ' · ', size);
  return links;
}

const overview = document.querySelector('.model-overview');
const body = overview.querySelector('tbody');
const search = overview.querySelector('input');
const count = overview.querySelector('output');
const notes = overview.querySelector('.size-notes ul');
const sortButtons = overview.querySelectorAll('[data-sort]');
let sortKey = '';
let descending = false;

function modelRow(model) {
  const row = document.createElement('tr');
  const name = document.createElement('th');
  name.scope = 'row';
  name.append(cell('a', model.name, '#' + model.family));
  if (model.note) {
    const mark = cell('a', '*', '#size-notes');
    mark.title = model.note;
    mark.setAttribute('aria-label', model.note);
    mark.addEventListener('click', () => { notes.parentElement.open = true; });
    name.append(' ', mark);
  }
  row.append(name,
    cell('td', model.attention),
    cell('td', number(model.total_b)),
    cell('td', number(model.active_b)),
    cell('td', percent(model.activeShare)),
    cell('td', model.experts ? model.selected : lang('Dense', '稠密')),
    cell('td', number(model.routed)),
    cell('td', percent(model.expertShare)),
    cell('td', number(model.shared)),
    cell('td', model.depth),
    cell('td', number(model.weightGB)));
  row.insertCell().append(sources(model));
  return row;
}

function renderTable() {
  const query = search.value.trim().toLowerCase();
  const visible = releases.filter(model =>
    [model.name, model.family, model.attention_en, model.attention_zh].some(value => value.toLowerCase().includes(query)));
  if (sortKey) {
    visible.sort((left, right) => {
      const first = left[sortKey];
      const second = right[sortKey];
      if (first == null || second == null) return Number(first == null) - Number(second == null);
      return descending ? second - first : first - second;
    });
  }
  body.replaceChildren(...visible.map(modelRow));
  if (!visible.length) {
    const empty = body.insertRow().insertCell();
    empty.colSpan = overview.querySelectorAll('thead th').length;
    empty.textContent = lang('No matching models.', '没有匹配的模型。');
  }
  count.textContent = visible.length + ' / ' + releases.length;
  overview.querySelector('.model-scroll').scrollTop = 0;
}

for (const model of releases) {
  if (model.note) notes.append(cell('li', model.name + ' · ' + model.note));
}
search.addEventListener('input', renderTable);
for (const button of sortButtons) {
  button.addEventListener('click', () => {
    const key = button.dataset.sort;
    for (const other of sortButtons) other.parentElement.removeAttribute('aria-sort');
    if (sortKey === key && !descending) {
      sortKey = '';
    } else {
      descending = sortKey !== key;
      sortKey = key;
      button.parentElement.setAttribute('aria-sort', descending ? 'descending' : 'ascending');
    }
    renderTable();
  });
}
renderTable();

function renderModels() {
  const selected = picks.map(pick => releases[pick.selectedIndex]);
  grid.replaceChildren();
  function field(title, format) {
    const heading = cell('div', title);
    heading.className = 'model-field';
    grid.append(heading, ...selected.map(model => cell('div', format(model))));
  }
  selected.forEach(model => {
    const heading = document.createElement('h3');
    heading.append(cell('a', model.name, '#' + model.family));
    grid.append(heading);
  });
  field(lang('Attention / state', '注意力与状态'), model => model.attention);
  field(lang('Total / active parameters (B)', '总参数 / 每个 token 激活参数（B）'),
    model => number(model.total_b) + ' / ' + number(model.active_b));
  field(lang('Active parameter share', '参数激活率'), model => percent(model.activeShare));
  field(lang('Routed experts: selected / pool + shared', '每层专家：选中数 / 路由池 + 共享数'),
    model => model.experts ? model.selected + ' / ' + model.routed + ' + ' + model.shared : lang('Dense FFN', '稠密前馈网络'));
  field(lang('Selected share: routed only / including shared', '专家占比：仅路由 / 含共享'),
    model => model.experts ? percent(model.expertShare) + ' / ' + percent(model.inclusiveShare) : '—');
  field(lang('Backbone depth', '主干深度'), model => model.depth);
  field(lang('BF16 weights (GB)', 'BF16 权重（GB）'), model => number(model.weightGB));
  if (selected.some(model => model.note)) {
    field(lang('Counting notes', '统计口径'), model => model.note || '—');
  }
  for (const model of selected) {
    const links = document.createElement('div');
    links.append(sources(model));
    grid.append(links);
  }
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
  for (const model of releases) p.add(new Option(model.name, model.name));
  const wanted = params.get(keys[i]);
  p.value = releases.some(model => model.name === wanted) ? wanted : ['DeepSeek V3', 'DeepSeek V3.2'][i];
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
