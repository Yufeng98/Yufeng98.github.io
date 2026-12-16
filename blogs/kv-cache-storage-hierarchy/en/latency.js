(() => {
  const rate = document.getElementById('kv-rate');
  const slots = 4;
  const setupMs = 10;
  const computeMs = 100 / slots;
  const coldMs = 600;
  const gibPerGroup = 4 / slots;

  function showTime(name, ms) {
    document.getElementById(name).textContent = Math.round(ms) + ' ms';
    document.getElementById(name + '-bar').style.setProperty('--ms', ms);
  }

  function update() {
    const bandwidth = Number(rate.value);
    const fetchMs = 1000 * gibPerGroup / bandwidth;
    const bulk = setupMs + slots * (fetchMs + computeMs);
    const pipeline = setupMs + fetchMs + computeMs +
      (slots - 1) * Math.max(fetchMs, computeMs);
    const delta = Math.round(coldMs - pipeline);
    const value = bandwidth + ' GiB/s';
    document.getElementById('kv-rate-value').value = value;
    rate.setAttribute('aria-valuetext', value);
    showTime('kv-bulk', bulk);
    showTime('kv-pipe', pipeline);
    document.getElementById('kv-verdict').textContent = delta >= 0
      ? 'Pipelining saves ' + delta + ' ms over recomputing the prefix.'
      : 'Recomputing the prefix saves ' + -delta + ' ms over pipelining.';
  }

  rate.addEventListener('input', update);
  rate.hidden = false;
  update();
})();
