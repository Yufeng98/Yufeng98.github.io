(() => {
  const zh = document.documentElement.lang === 'zh-CN';
  const byId = id => document.getElementById(id);
  const requests = byId('requests');
  const hits = byId('hits');
  const deadline = byId('deadline');

  function updateBudget() {
    const blocks = requests.valueAsNumber * 300;
    const cached = blocks * hits.valueAsNumber / 100;
    const misses = blocks - cached;
    const bytes = misses * 4096;
    const micros = deadline.valueAsNumber;

    byId('requests-label').value = requests.value;
    byId('hits-label').value = hits.value + '%';
    byId('deadline-label').value = micros + ' μs';
    hits.setAttribute('aria-valuetext', hits.value + (zh ? '%' : ' percent'));
    deadline.setAttribute('aria-valuetext', micros + (zh ? ' 微秒' : ' microseconds'));
    byId('cached').textContent = cached.toLocaleString(document.documentElement.lang);
    byId('missing').textContent = misses.toLocaleString(document.documentElement.lang);
    byId('cached-bar').style.width = hits.value + '%';
    byId('payload').textContent = (bytes / 2 ** 20).toFixed(2) + ' MiB';
    byId('bandwidth').textContent = (bytes / micros / 1000).toFixed(2) + ' GB/s';
    const millionIOPS = misses / micros;
    byId('iops').textContent = millionIOPS < 0.1
      ? Math.round(millionIOPS * 1e6).toLocaleString(document.documentElement.lang) + ' IOPS'
      : millionIOPS.toFixed(2) + ' M IOPS';
  }

  for (const control of [requests, hits, deadline]) {
    control.addEventListener('input', updateBudget);
  }
  updateBudget();
  document.querySelectorAll('.kv-post .control').forEach(el => el.hidden = false);
})();
