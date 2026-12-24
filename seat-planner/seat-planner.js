(() => {
  const root = document.querySelector('#seats'),
    q = (s) => root.querySelector(s),
    blocked = new Set(['1A', '2D', '4B', '5C']),
    chosen = new Set(),
    party = q('#party'),
    buttons = [];
  let limit = Number(party.value);
  for (let row = 1; row <= 6; row++) {
    const line = document.createElement('div');
    line.className = 'row';
    for (const [i, col] of ['A', 'B', 'C', 'D'].entries()) {
      if (i === 2) {
        const aisle = document.createElement('span');
        aisle.className = 'aisle';
        aisle.textContent = row;
        aisle.setAttribute('aria-hidden', 'true');
        line.append(aisle);
      }
      const id = row + col,
        b = document.createElement('button');
      b.type = 'button';
      b.className = 'seat';
      b.textContent = id;
      b.setAttribute('aria-label', 'Seat ' + id + (blocked.has(id) ? ' unavailable' : ''));
      b.disabled = blocked.has(id);
      b.addEventListener('click', () => {
        if (chosen.has(id)) chosen.delete(id);
        else if (chosen.size >= Number(party.value)) {
          q('#status').textContent = 'Party size reached. Remove a seat or choose a larger party.';
          return;
        } else chosen.add(id);
        render();
      });
      line.append(b);
      buttons.push({ id, b });
    }
    q('#seat-list').append(line);
  }
  function render(message) {
    const max = Number(party.value),
      ids = [...chosen].sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
    buttons.forEach(({ id, b }) => b.setAttribute('aria-pressed', String(chosen.has(id))));
    q('#chosen').value = ids.length ? ids.join(', ') : 'None selected';
    q('#selection-count').textContent = ids.length + ' / ' + max + ' SELECTED';
    q('#status').textContent =
      message || 'Choose up to ' + max + ' seats. ' + ids.length + ' selected.';
    q('#speech').textContent =
      ids.length === max
        ? '“All ' + max + ' places are planned. Enjoy the view!”'
        : ids.length
          ? '“' + ids.length + ' places chosen. ' + (max - ids.length) + ' still to plan.”'
          : '“Where would you like to sit?”';
    q('#clear').disabled = !ids.length;
    root.dispatchEvent(
      new CustomEvent('aozora-seats-change', {
        bubbles: true,
        detail: { partySize: max, selected: ids, unavailable: [...blocked] }
      })
    );
  }
  party.addEventListener('change', () => {
    if (chosen.size > Number(party.value)) {
      party.value = String(limit);
      render('Remove selected seats before lowering the party size below ' + chosen.size + '.');
    } else {
      limit = Number(party.value);
      render();
    }
  });
  q('#clear').addEventListener('click', () => {
    chosen.clear();
    render();
  });
  render();
})();
