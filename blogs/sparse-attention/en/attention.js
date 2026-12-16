// Each figure has a static initial state in the HTML for readers without JS.
{
  const figure = document.querySelector('#fig-query-history');
  const controls = figure.querySelector('fieldset');
  const chart = figure.querySelector('.weights');
  const bars = [...chart.children];
  const percentages = bars.map(bar => parseInt(bar.textContent, 10));
  const positions = percentages.map((_, i) => i + 1);
  const masks = {
    all: positions,
    recent: positions.slice(-3),
    top: [...positions].sort((a, b) => percentages[b-1] - percentages[a-1])
      .slice(0, 3).sort((a, b) => a - b)
  };

  function showMask() {
    const active = masks[controls.querySelector(':checked').value];
    bars.forEach((bar, i) => bar.classList.toggle('selected', active.includes(i + 1)));
    const mass = active.reduce((sum, j) => sum + percentages[j-1], 0);
    const output = active.includes(2) ? percentages[1] / mass : 0;
    const label = active === positions ? 'All eight positions' : 'Positions ' + active.join(', ');
    chart.setAttribute('aria-label', 'Weights in percent: ' + percentages.join(', ') + '. ' + label + ' selected.');
    figure.querySelector('output').textContent =
      label + ' retain ' + mass + '% of the mass. The output is ' + output.toFixed(2) + '.';
  }

  controls.addEventListener('change', showMask);
  controls.hidden = false;
  showMask();
}

{
  const figure = document.querySelector('#fig-shared-pages');
  const overlap = figure.querySelector('#overlap');
  const chart = figure.querySelector('.head-sets');
  const heads = 4;
  const budget = 128;
  const bytesPerPage = 16 * 512;
  const groups = 8;
  const indexMiB = 8;

  function showUnion() {
    const common = Number(overlap.value);
    const distinct = common + heads * (budget - common);
    const kvMiB = distinct * groups * bytesPerPage / (1024 * 1024);
    const count = common + ' of ' + budget;
    figure.querySelector('#count').textContent = count;
    overlap.setAttribute('aria-valuetext', count + ' pages in common');
    chart.style.setProperty('--shared', (100 * common / (heads * budget)) + '%');
    chart.setAttribute('aria-label', 'All four heads share ' + common + ' pages. Each head also requests ' +
      (budget - common) + ' unique pages. Their union is ' + distinct + ' pages.');
    figure.querySelector('output').textContent = distinct + ' pages per group. All eight groups read ' +
      kvMiB + ' MiB of KV + ' + indexMiB + ' MiB of bounds = ' + (kvMiB + indexMiB) + ' MiB.';
  }

  overlap.addEventListener('input', showUnion);
  figure.querySelector('.overlap-control').hidden = false;
  showUnion();
}
