(() => {
  const root = document.querySelector('#timetable'),
    q = (s) => root.querySelector(s),
    services = [
      ['07:10', 'Harbor', 'Local', 1],
      ['07:40', 'Hillside', 'Local', 2],
      ['08:00', 'Seabreeze', 'Express', 3],
      ['08:35', 'Harbor', 'Express', 1],
      ['09:15', 'Seabreeze', 'Local', 2],
      ['10:00', 'Hillside', 'Express', 3],
      ['11:20', 'Harbor', 'Local', 1],
      ['13:45', 'Seabreeze', 'Express', 3],
      ['16:10', 'Hillside', 'Local', 2],
      ['18:30', 'Harbor', 'Express', 1]
    ];
  const minutes = (t) => {
    const [h, m] = t.split(':').map(Number);
    return h * 60 + m;
  };
  function render() {
    const dest = q('#destination').value,
      type = q('#type').value,
      after = q('#after').value,
      min = after ? minutes(after) : 0;
    const rows = services
      .filter(
        (x) =>
          (dest === 'All' || x[1] === dest) &&
          (type === 'All' || x[2] === type) &&
          minutes(x[0]) >= min
      )
      .sort((a, b) => minutes(a[0]) - minutes(b[0]));
    q('#services').replaceChildren();
    for (const x of rows) {
      const row = document.createElement('div'),
        time = document.createElement('time'),
        desc = document.createElement('span'),
        name = document.createElement('b'),
        small = document.createElement('small'),
        platform = document.createElement('span');
      row.className = 'service';
      row.dataset.type = x[2];
      row.setAttribute('role', 'listitem');
      time.dateTime = x[0];
      time.textContent = x[0];
      name.textContent = x[1];
      small.textContent = x[2].toUpperCase();
      desc.append(name, small);
      platform.className = 'pf';
      platform.setAttribute('aria-label', 'Platform ' + x[3]);
      platform.textContent = x[3];
      row.append(time, desc, platform);
      q('#services').append(row);
    }
    q('#status').textContent = rows.length
      ? rows.length +
        ' matching fictional ' +
        (rows.length === 1 ? 'departure' : 'departures') +
        '. First: ' +
        rows[0][0] +
        ' to ' +
        rows[0][1] +
        '.'
      : 'No departures match these filters.';
    q('#speech').textContent = rows.length
      ? '“' +
        rows.length +
        ' matching ' +
        (rows.length === 1 ? 'train' : 'trains') +
        '. The first leaves at ' +
        rows[0][0] +
        '.”'
      : '“No match. Try an earlier departure or another destination.”';
    root.dispatchEvent(
      new CustomEvent('aozora-timetable-change', {
        bubbles: true,
        detail: {
          destination: dest,
          serviceType: type,
          after: after || null,
          matches: rows.map((x) => ({
            departure: x[0],
            destination: x[1],
            type: x[2],
            platform: x[3]
          }))
        }
      })
    );
  }
  ['#destination', '#type', '#after'].forEach((sel) =>
    q(sel).addEventListener(sel === '#after' ? 'input' : 'change', render)
  );
  q('#reset').addEventListener('click', () => {
    q('#destination').value = 'All';
    q('#type').value = 'All';
    q('#after').value = '07:00';
    render();
  });
  render();
})();
