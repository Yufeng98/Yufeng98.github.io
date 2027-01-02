import { training } from './training-data.js';

const section = document.querySelector('.training');
const plots = section.querySelector('.training-plots');
const zoom = section.querySelector('input');
const steps = section.querySelectorAll('[data-step]');
const buttons = section.querySelectorAll('[data-period]');
const races = Array.from(document.querySelectorAll('.race-table tbody tr'), row => ({
  date: row.querySelector('time').dateTime,
  name: row.querySelector('.race-name').textContent
}));
const left = 45;
const right = 14;
let period;
let rows = [];
let selected = 0;
let cursors = [];

function dateLabel(date) {
  return date.replaceAll('-', '/');
}

function paceLabel(seconds) {
  return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
}

function rangeLabel(row) {
  if (period === 'month') return row.start.slice(0, 7).replace('-', ' 年 ') + ' 月';
  const start = row.start < training.from ? training.from : row.start;
  const end = row.end.slice(0, 4) === start.slice(0, 4) ? row.end.slice(5) : row.end;
  return dateLabel(start) + ' – ' + dateLabel(end);
}

function svgNode(parent, tag, attributes, label) {
  const element = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
  if (label) element.textContent = label;
  parent.append(element);
  return element;
}

function drawChart(metric) {
  const svg = plots.querySelector('svg.' + metric);
  const width = svg.clientWidth;
  const height = svg.clientHeight;
  const top = 15;
  const bottom = height - 28;
  const pace = metric === 'pace';
  const values = rows.map(row => row[metric]);
  const maximum = Math.max(...values);
  const low = pace ? 300 : 0;
  const step = pace ? (zoom.checked ? 60 : 120) : (maximum > 90 ? 30 : 15);
  const high = pace && zoom.checked ? 600 : low + Math.max(1, Math.ceil((maximum - low) / step)) * step;
  const xAt = index => left + (width - left - right) * index / (rows.length - 1);
  const yAt = value => {
    const fraction = (Math.max(low, Math.min(value, high)) - low) / (high - low);
    return top + (bottom - top) * (pace ? fraction : 1 - fraction);
  };

  svg.replaceChildren();
  for (let value = low; value <= high; value += step) {
    const heightAt = yAt(value);
    svgNode(svg, 'line', { x1: left, x2: width - right, y1: heightAt, y2: heightAt, class: 'grid' });
    svgNode(svg, 'text', { x: left - 8, y: heightAt + 4, 'text-anchor': 'end' },
      pace ? paceLabel(value) : String(value));
  }
  let previous = -100;
  rows.forEach((row, index) => {
    const position = xAt(index);
    const month = row.start.slice(5, 7);
    const newMonth = row.start.slice(8) <= '07';
    const showYear = index === 0 || (newMonth && month === '01');
    if (!showYear && !(width >= 540 && newMonth && month === '07')) return;
    if (position - previous < 55 || position > width - 24) return;
    previous = position;
    svgNode(svg, 'line', { x1: position, x2: position, y1: top, y2: bottom, class: 'grid' });
    svgNode(svg, 'text', { x: position, y: bottom + 19, 'text-anchor': 'middle' },
      showYear ? row.start.slice(0, 4) : '7 月');
  });

  const path = values.map((value, index) => {
    if (value === null) return '';
    const command = values[index - 1] == null ? 'M' : 'L';
    return command + xAt(index) + ',' + yAt(value);
  }).join(' ');
  if (!pace) {
    svgNode(svg, 'path', {
      d: path + ' L' + xAt(rows.length - 1) + ',' + bottom + ' L' + left + ',' + bottom + 'Z',
      fill: 'currentColor', opacity: .07
    });
  }
  svgNode(svg, 'path', { d: path, class: 'trend' });
  const guide = svgNode(svg, 'line', { y1: top, y2: bottom, class: 'guide' });
  const cursor = svgNode(svg, 'circle', { r: 4, class: 'selected' });
  rows.forEach((row, index) => {
    const value = values[index];
    if (value === null) return;
    const position = xAt(index);
    const level = yAt(value);
    if (row.races.length) {
      svgNode(svg, 'path', {
        d: 'M0,-9 2.5,-3 9,-3 4,1 5.5,8 0,4 -5.5,8 -4,1 -9,-3 -2.5,-3 Z',
        transform: 'translate(' + position + ' ' + level + ')',
        class: 'marker', 'data-index': index
      });
    } else if (value > high || value < low) {
      svgNode(svg, 'path', {
        d: 'M-4,-3 4,-3 0,4 Z', class: 'point',
        transform: 'translate(' + position + ' ' + level + ') rotate(' + (value > high ? 0 : 180) + ')'
      });
    } else if (period === 'month' || (values[index - 1] == null && values[index + 1] == null)) {
      svgNode(svg, 'circle', { cx: position, cy: level, r: 2.4, class: 'point' });
    }
  });

  return index => {
    guide.setAttribute('x1', xAt(index));
    guide.setAttribute('x2', xAt(index));
    cursor.setAttribute('visibility', values[index] === null || rows[index].races.length ? 'hidden' : 'visible');
    cursor.setAttribute('cx', xAt(index));
    cursor.setAttribute('cy', yAt(values[index]));
  };
}

function select(index) {
  selected = Math.max(0, Math.min(rows.length - 1, index));
  const row = rows[selected];
  const date = rangeLabel(row);
  const distance = row.distance.toFixed(2) + ' km';
  const pace = row.pace === null ? '无记录' : paceLabel(row.pace) + ' /km';
  const racesInPeriod = row.races.map(race => '★ ' + dateLabel(race.date) + ' ' + race.name).join(' · ');
  section.querySelector('.period-label').textContent = date;
  section.querySelector('.metric.distance strong').textContent = distance;
  section.querySelector('.metric.pace strong').textContent = pace;
  section.querySelector('.race-detail').textContent = racesInPeriod;
  plots.setAttribute('aria-valuenow', selected + 1);
  plots.setAttribute('aria-valuetext', [date, distance, pace, racesInPeriod].join(' '));
  steps[0].disabled = selected === 0;
  steps[1].disabled = selected === rows.length - 1;
  for (const update of cursors) update(selected);
}

function draw() {
  cursors = ['distance', 'pace'].map(drawChart);
  select(selected);
}

function changePeriod(next) {
  if (next === period && rows.length) return;
  const current = rows[selected];
  const anchor = current?.races[0]?.date ?? current?.end ?? training.through;
  period = next;
  rows = training[period].map(([start, distance, pace], index, series) => {
    const following = series[index + 1];
    const end = following ? new Date(Date.parse(following[0]) - 86400000).toISOString().slice(0, 10) : training.through;
    return { start, end, distance, pace, races: races.filter(race => race.date >= start && race.date <= end) };
  });
  selected = rows.findIndex(row => row.end >= anchor);
  for (const button of buttons) button.setAttribute('aria-pressed', button.dataset.period === period);
  section.querySelector('.race-unit').textContent = period === 'week' ? '比赛周' : '比赛月';
  plots.setAttribute('aria-valuemax', rows.length);
  draw();
}

function inspect(event) {
  const box = plots.getBoundingClientRect();
  const fraction = (event.clientX - box.left - left) / (box.width - left - right);
  const index = event.target.dataset.index ?? Math.round(fraction * (rows.length - 1));
  if (Number(index) !== selected) select(Number(index));
}

for (const button of buttons) button.addEventListener('click', () => changePeriod(button.dataset.period));
for (const button of steps) button.addEventListener('click', () => select(selected + Number(button.dataset.step)));
plots.addEventListener('pointermove', event => {
  if (event.pointerType === 'mouse' || event.buttons) inspect(event);
});
plots.addEventListener('click', inspect);
plots.addEventListener('keydown', event => {
  const targets = {
    ArrowLeft: selected - 1, ArrowDown: selected - 1, ArrowRight: selected + 1, ArrowUp: selected + 1,
    Home: 0, End: rows.length - 1
  };
  if (Object.hasOwn(targets, event.key)) {
    event.preventDefault();
    select(targets[event.key]);
  }
});
section.querySelector('.training-summary').textContent =
  dateLabel(training.from) + ' – ' + dateLabel(training.through) + ' · ' +
  training.count + ' 次 · ' + training.distance.toLocaleString('zh-CN', { minimumFractionDigits: 2 }) + ' km';
zoom.addEventListener('change', draw);
section.hidden = false;
changePeriod(section.querySelector('[data-period][aria-pressed="true"]').dataset.period);
new ResizeObserver(draw).observe(plots);
