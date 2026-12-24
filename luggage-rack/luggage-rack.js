(() => {
  const root = document.querySelector('#luggage'),
    q = (s) => root.querySelector(s),
    capacity = { A: 6, B: 5 },
    cases = [
      { id: 'L', name: 'Large case', size: 3, color: 'tan' },
      { id: 'M', name: 'Medium case', size: 2, color: 'blue' },
      { id: 'S', name: 'Small case', size: 1, color: 'coral' },
      { id: 'T', name: 'Travel trunk', size: 3, color: 'coral' },
      { id: 'B', name: 'Blue satchel', size: 2, color: 'blue' },
      { id: 'P', name: 'Paper parcel', size: 1, color: 'tan' }
    ],
    assign = new Map();
  const selectors = cases.map((c) => {
    const row = document.createElement('div'),
      label = document.createElement('span'),
      b = document.createElement('b'),
      s = document.createElement('small'),
      select = document.createElement('select');
    row.className = 'case';
    b.textContent = c.name;
    s.textContent = c.id + ' · ' + c.size + ' ' + (c.size === 1 ? 'slot' : 'slots');
    label.append(b, s);
    select.setAttribute('aria-label', 'Assign ' + c.name);
    select.append(
      new Option('Unassigned', ''),
      new Option('Rack A', 'A'),
      new Option('Rack B', 'B')
    );
    select.addEventListener('change', () => allocate(c, select.value));
    row.append(label, select);
    q('#cases').append(row);
    return select;
  });
  const occupancy = (rack, skip = null) => {
    let slots = Array(capacity[rack]).fill(null);
    for (const [id, pos] of assign) {
      if (pos.rack === rack && id !== skip) {
        const c = cases.find((x) => x.id === id);
        for (let n = 0; n < c.size; n++) slots[pos.start + n] = id;
      }
    }
    return slots;
  };
  function find(slots, size) {
    for (let i = 0; i + size <= slots.length; i++)
      if (slots.slice(i, i + size).every((x) => x === null)) return i;
    return -1;
  }
  function allocate(c, rack) {
    const old = assign.get(c.id);
    if (!rack) {
      assign.delete(c.id);
      render(c.name + ' released.');
      return;
    }
    if (old?.rack === rack) {
      render();
      return;
    }
    const slots = occupancy(rack, c.id),
      start = find(slots, c.size);
    if (start < 0) {
      render(
        'No ' + c.size + ' contiguous slots in Rack ' + rack + '. Existing placement retained.'
      );
      return;
    }
    assign.set(c.id, { rack, start });
    render(c.name + ' assigned to Rack ' + rack + '.');
  }
  function render(message) {
    let count = 0;
    for (const rack of ['A', 'B']) {
      const slots = occupancy(rack),
        container = q('#rack-' + rack.toLowerCase());
      container.style.setProperty('--capacity', capacity[rack]);
      container.replaceChildren();
      slots.forEach((id, i) => {
        const el = document.createElement('span');
        el.className = 'slot';
        if (id) {
          const c = cases.find((x) => x.id === id);
          el.classList.add('filled');
          el.dataset.color = c.color;
          if (i > 0 && slots[i - 1] === id) {
            el.classList.add('continuation');
            el.textContent = '';
          } else el.textContent = id;
          count++;
        } else el.textContent = '·';
        container.append(el);
      });
      const free = slots.filter((x) => x === null).length;
      q('#' + rack.toLowerCase() + '-free').value = free + ' / ' + capacity[rack] + ' free';
      container.setAttribute(
        'aria-label',
        'Rack ' + rack + ': ' + slots.map((x) => x ?? 'empty').join(', ')
      );
    }
    selectors.forEach((s, i) => (s.value = assign.get(cases[i].id)?.rack ?? ''));
    q('#total').textContent = count + ' / 11 OCCUPIED';
    q('#status').textContent = message || assign.size + ' of ' + cases.length + ' cases assigned.';
    q('#speech').textContent = '“' + (11 - count) + ' free slots remain across both racks.”';
    root.dispatchEvent(
      new CustomEvent('aozora-luggage-change', {
        bubbles: true,
        detail: {
          racks: { A: occupancy('A'), B: occupancy('B') },
          assignments: [...assign].map(([id, p]) => ({ id, ...p })),
          occupied: count
        }
      })
    );
  }
  q('#reset').addEventListener('click', reset);
  function reset() {
    assign.clear();
    assign.set('L', { rack: 'A', start: 0 });
    assign.set('M', { rack: 'B', start: 0 });
    render();
  }
  reset();
})();
