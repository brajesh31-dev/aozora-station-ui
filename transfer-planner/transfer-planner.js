(() => {
  const root = document.querySelector('#junction'),
    q = (s) => root.querySelector(s),
    first = [
      ['07:10', '07:38'],
      ['08:05', '08:30'],
      ['09:20', '09:48'],
      ['10:50', '11:18']
    ],
    second = [
      ['07:44', '08:18'],
      ['08:00', '08:32'],
      ['08:45', '09:20'],
      ['09:00', '09:37'],
      ['10:05', '10:40'],
      ['11:00', '11:35'],
      ['11:45', '12:20']
    ];
  let selected = null;
  const min = (t) => {
    const [h, m] = t.split(':').map(Number);
    return h * 60 + m;
  };
  function render() {
    let leg = first[Number(q('#first').value)],
      field = q('#minimum'),
      valid = field.value !== '' && field.validity.valid,
      wait = valid ? Number(field.value) : null,
      eligible = valid
        ? second
            .map((x, i) => ({ i, dep: x[0], arr: x[1], gap: min(x[0]) - min(leg[1]) }))
            .filter((x) => x.gap >= wait)
        : [];
    if (!eligible.some((x) => x.i === selected)) selected = null;
    q('#options').replaceChildren();
    eligible.forEach((x) => {
      const b = document.createElement('button'),
        span = document.createElement('span'),
        note = document.createElement('small');
      b.type = 'button';
      b.className = 'option';
      b.setAttribute('aria-pressed', String(x.i === selected));
      b.setAttribute('aria-label', 'Choose ' + x.dep + ' connection');
      span.textContent = x.dep + ' → ' + x.arr;
      note.textContent = x.gap + ' min transfer';
      b.append(span, note);
      b.addEventListener('click', () => {
        selected = x.i === selected ? null : x.i;
        render();
        q('#options').querySelectorAll('button')[eligible.findIndex((v) => v.i === x.i)].focus();
      });
      q('#options').append(b);
    });
    const chosen = eligible.find((x) => x.i === selected);
    q('#first-text').textContent = leg.join(' → ');
    q('#second-text').textContent = chosen
      ? chosen.dep + ' → ' + chosen.arr
      : 'Choose an onward train';
    q('#second-ticket').dataset.filled = String(!!chosen);
    q('#state').textContent = chosen ? 'PLAN SELECTED' : 'PLAN INCOMPLETE';
    q('#wait').value = chosen ? chosen.gap + ' min' : '—';
    q('#total').value = chosen ? min(chosen.arr) - min(leg[0]) + ' min' : '—';
    q('#status').textContent = !valid
      ? 'Enter whole transfer minutes from 0 to 120.'
      : eligible.length
        ? eligible.length + ' eligible connections. Minimum ' + wait + ' min.'
        : 'No fictional connection meets the selected arrival and transfer interval.';
    q('#speech').textContent = chosen
      ? '“' + chosen.gap + ' minutes between these trains.”'
      : eligible.length
        ? '“' + eligible.length + ' connections meet your transfer interval.”'
        : '“No onward ticket matches yet.”';
    root.dispatchEvent(
      new CustomEvent('aozora-transfer-change', {
        bubbles: true,
        detail: {
          first: { departure: leg[0], arrival: leg[1] },
          minimumTransfer: wait,
          eligible: eligible.map((x) => ({ ...x })),
          selected: chosen ? { ...chosen } : null,
          totalMinutes: chosen ? min(chosen.arr) - min(leg[0]) : null
        }
      })
    );
  }
  q('#first').addEventListener('change', render);
  q('#minimum').addEventListener('input', render);
  q('#reset').addEventListener('click', () => {
    q('#first').value = '0';
    q('#minimum').value = 15;
    selected = null;
    render();
  });
  render();
})();
