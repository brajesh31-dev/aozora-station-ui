(() => {
  const root = document.querySelector('#reel'),
    q = (s) => root.querySelector(s),
    stops = [
      ['Aozora', 0, 0],
      ['Pine Bay', 8, 4],
      ['Harbor', 19, 11],
      ['Cove Bridge', 31, 17],
      ['Hillside', 45, 27],
      ['Seabreeze', 60, 40]
    ];
  let time = 0;
  const nodes = stops.map((s, i) => {
    const m = document.createElement('span'),
      b = document.createElement('button'),
      name = document.createElement('span'),
      elapsed = document.createElement('small');
    m.className = 'marker';
    m.style.left = (s[1] / 60) * 100 + '%';
    q('#markers').append(m);
    b.type = 'button';
    b.setAttribute('aria-label', 'Seek to ' + s[0]);
    name.textContent = s[0];
    elapsed.textContent = s[1] + ' min';
    b.append(name, elapsed);
    b.addEventListener('click', () => set(s[1]));
    q('#stops').append(b);
    return { m, b };
  });
  function render() {
    const index = stops.findIndex(
        (s, i) => s[1] <= time && (i === stops.length - 1 || stops[i + 1][1] > time)
      ),
      current = stops[index],
      next = stops[index + 1],
      at = current[1] === time,
      ratio = next ? (time - current[1]) / (next[1] - current[1]) : 0,
      distance = next ? current[2] + (next[2] - current[2]) * ratio : current[2];
    q('#time').value = time;
    q('#time').setAttribute(
      'aria-valuetext',
      time + ' minutes, ' + (at ? 'at ' + current[0] : 'toward ' + next[0])
    );
    q('#train').style.left = (time / 60) * 100 + '%';
    q('#progress').style.width = (time / 60) * 100 + '%';
    nodes.forEach(({ m, b }, i) => {
      m.classList.toggle('passed', stops[i][1] < time);
      m.classList.toggle('current', at && index === i);
      b.setAttribute('aria-pressed', String(at && index === i));
    });
    q('#elapsed').textContent = time + ' / 60 MIN';
    q('#position').textContent = at ? 'At ' + current[0] : current[0] + ' → ' + next[0];
    q('#distance').value = Number(distance.toFixed(1)) + ' km';
    q('#eta').value = next ? next[1] - time + ' min' : 'Arrived';
    q('#status').textContent = at
      ? 'At ' +
        current[0] +
        (next
          ? ', next ' + next[0] + ' in ' + (next[1] - time) + ' minutes.'
          : ', terminal reached.')
      : 'Between ' +
        current[0] +
        ' and ' +
        next[0] +
        '. ' +
        (next[1] - time) +
        ' minutes to next stop.';
    q('#speech').textContent = next
      ? at
        ? '“We’re at ' + current[0] + '. Next, ' + next[0] + '!”'
        : '“' + next[0] + ' is ' + (next[1] - time) + ' minutes away.”'
      : '“We’ve arrived at Seabreeze!”';
    q('#prev').disabled = time === 0;
    q('#next').disabled = time === 60;
    root.dispatchEvent(
      new CustomEvent('aozora-route-change', {
        bubbles: true,
        detail: {
          elapsedMinutes: time,
          distanceKm: distance,
          currentStop: current[0],
          nextStop: next?.[0] ?? null,
          atStop: at
        }
      })
    );
  }
  function set(value) {
    time = Math.max(0, Math.min(60, Number(value)));
    render();
  }
  q('#time').addEventListener('input', (e) => set(e.target.value));
  q('#prev').addEventListener('click', () =>
    set([...stops].reverse().find((s) => s[1] < time)?.[1] ?? 0)
  );
  q('#next').addEventListener('click', () => set(stops.find((s) => s[1] > time)?.[1] ?? 60));
  q('#reset').addEventListener('click', () => set(0));
  render();
})();
