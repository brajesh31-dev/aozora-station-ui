(() => {
  const root = document.querySelector('#fare'),
    q = (s) => root.querySelector(s),
    start = q('#start'),
    end = q('#end'),
    passengers = q('#passengers');
  for (let i = 1; i <= 5; i++) {
    start.append(new Option('Zone ' + i, i));
    end.append(new Option('Zone ' + i, i));
    const z = document.createElement('span');
    z.textContent = 'ZONE ' + i;
    q('#zones').append(z);
  }
  for (let i = 1; i <= 6; i++) passengers.append(new Option(String(i), i));
  const punch = Array.from({ length: 4 }, () => {
    const el = document.createElement('span');
    el.className = 'punch';
    q('#punches').append(el);
    return el;
  });
  function render() {
    const a = Number(start.value),
      b = Number(end.value),
      cross = Math.abs(a - b),
      base = 12,
      zone = cross * 6,
      premium = q('#service').value === 'express' ? 8 : 0,
      count = Number(passengers.value),
      legs = q('#return').checked ? 2 : 1,
      total = (base + zone + premium) * count * legs;
    q('#from').textContent = a;
    q('#to').textContent = b;
    q('#trip').textContent = legs === 2 ? 'RETURN' : 'ONE WAY';
    q('#base').value = base;
    q('#crossing').value = zone;
    q('#premium').value = premium;
    q('#multiple').value = count + ' × ' + legs;
    q('#total').value = total;
    punch.forEach((el, i) => el.classList.toggle('done', i < cross));
    q('#zones')
      .querySelectorAll('span')
      .forEach((el, i) => {
        el.classList.toggle('active', i + 1 >= Math.min(a, b) && i + 1 <= Math.max(a, b));
        el.classList.toggle('endpoint', i + 1 === a || i + 1 === b);
      });
    q('#status').textContent =
      cross +
      ' zone ' +
      (cross === 1 ? 'crossing' : 'crossings') +
      '; ' +
      count +
      ' ' +
      (count === 1 ? 'passenger' : 'passengers') +
      '; ' +
      legs +
      ' ' +
      (legs === 1 ? 'direction' : 'directions') +
      '. ' +
      total +
      ' fictional tokens.';
    q('#speech').textContent = '“' + total + ' imaginary tokens for this little journey.”';
    root.dispatchEvent(
      new CustomEvent('aozora-fare-change', {
        bubbles: true,
        detail: {
          startZone: a,
          endZone: b,
          zonesCrossed: cross,
          base,
          zoneCharge: zone,
          premium,
          passengers: count,
          directions: legs,
          totalTokens: total
        }
      })
    );
  }
  function reset() {
    start.value = '1';
    end.value = '3';
    q('#service').value = 'local';
    passengers.value = '1';
    q('#return').checked = false;
    render();
  }
  q('#form').addEventListener('submit', (e) => e.preventDefault());
  ['#start', '#end', '#service', '#passengers', '#return'].forEach((x) =>
    q(x).addEventListener('change', render)
  );
  q('#reset').addEventListener('click', reset);
  reset();
})();
