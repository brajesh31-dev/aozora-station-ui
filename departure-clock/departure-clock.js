(() => {
  const root = document.querySelector('#dispatch'),
    q = (s) => root.querySelector(s),
    schedule = [
      [7, 'Harbor', 1],
      [18, 'Pine Bay', 2],
      [27, 'Seabreeze', 3],
      [40, 'Harbor', 1],
      [55, 'Hillside', 2],
      [70, 'Seabreeze', 3]
    ];
  let t = 0,
    handle = null;
  const fmt = (n) =>
    String(Math.floor((420 + n) / 60)).padStart(2, '0') +
    ':' +
    String((420 + n) % 60).padStart(2, '0');
  for (let i = 0; i < 12; i++) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    Object.entries({
      x1: 90,
      x2: 90,
      y1: 16,
      y2: 26,
      stroke: '#254460',
      'stroke-width': 2,
      transform: 'rotate(' + i * 30 + ' 90 90)'
    }).forEach(([k, v]) => el.setAttribute(k, v));
    q('#ticks').append(el);
  }
  const rows = schedule.map((s) => {
    const row = document.createElement('div'),
      time = document.createElement('time'),
      copy = document.createElement('span'),
      name = document.createElement('b'),
      pf = document.createElement('small'),
      badge = document.createElement('span');
    row.className = 'departure';
    row.setAttribute('role', 'listitem');
    time.textContent = fmt(s[0]);
    time.dateTime = fmt(s[0]);
    name.textContent = s[1];
    pf.textContent = 'PLATFORM ' + s[2];
    badge.className = 'badge';
    copy.append(name, pf);
    row.append(time, copy, badge);
    q('#departures').append(row);
    return { row, badge, s };
  });
  function stop() {
    if (handle !== null) {
      clearInterval(handle);
      handle = null;
    }
  }
  function render() {
    q('#time').value = t;
    q('#time').setAttribute('aria-valuetext', fmt(t) + ' simulated time');
    q('#clock').value = fmt(t);
    q('#hour').style.transform = 'rotate(' + (((420 + t) / 60) % 12) * 30 + 'deg)';
    q('#minute').style.transform = 'rotate(' + ((420 + t) % 60) * 6 + 'deg)';
    const ready = [];
    let upcoming = 0;
    const statuses = rows.map(({ row, badge, s }) => {
      let gap = s[0] - t,
        state = gap < 0 ? 'departed' : gap === 0 ? 'departing' : gap <= 5 ? 'boarding' : 'upcoming';
      row.dataset.state = state;
      badge.textContent = state.toUpperCase();
      if (state === 'boarding' || state === 'departing') ready.push({ name: s[1], state });
      if (gap >= 0) upcoming++;
      return { departure: fmt(s[0]), destination: s[1], platform: s[2], state };
    });
    const next = schedule.find((s) => s[0] >= t);
    q('#next').textContent = next ? 'NEXT ' + fmt(next[0]) : 'SHIFT END';
    q('#status').textContent = fmt(t) + ' simulated time. ' + upcoming + ' departures remain.';
    q('#speech').textContent = ready.length
      ? '“' + ready[0].name + ': ' + ready[0].state + ' now.”'
      : next
        ? '“Next departure at ' + fmt(next[0]) + '.”'
        : '“All sample trains have departed.”';
    q('#play').textContent = handle !== null ? 'Pause demo' : 'Play demo';
    q('#play').disabled = t === 75 && handle === null;
    q('#back').disabled = t === 0;
    q('#forward').disabled = t === 75;
    root.dispatchEvent(
      new CustomEvent('aozora-clock-change', {
        bubbles: true,
        detail: { simulatedTime: fmt(t), elapsedMinutes: t, playing: handle !== null, statuses }
      })
    );
  }
  function set(value) {
    t = Math.max(0, Math.min(75, Math.round(Number(value))));
    if (t === 75) stop();
    render();
  }
  q('#time').addEventListener('input', (e) => {
    stop();
    set(e.target.value);
  });
  q('#back').addEventListener('click', () => {
    stop();
    set(t - 5);
  });
  q('#forward').addEventListener('click', () => {
    stop();
    set(t + 5);
  });
  q('#reset').addEventListener('click', () => {
    stop();
    set(0);
  });
  q('#play').addEventListener('click', () => {
    if (handle !== null) stop();
    else if (t < 75) handle = setInterval(() => set(t + 1), 1000);
    render();
  });
  render();
})();
