(() => {
  const root = document.querySelector('#postcard'),
    q = (s) => root.querySelector(s),
    art = q('#art'),
    canvas = q('#preview'),
    ctx = canvas.getContext('2d'),
    themes = {
      azure: { paper: '#fff1d1', ink: '#21455e', accent: '#5d8fa6' },
      peach: { paper: '#fce1c5', ink: '#65382e', accent: '#be7051' },
      sage: { paper: '#e4ecda', ink: '#36574d', accent: '#789c82' }
    };
  let ready = false;
  const defaults = [
    'Along the blue coast',
    'The train rolled past sunlit water and little seaside stations. A quiet afternoon I want to remember.',
    'azure'
  ];
  function wrap(text, width) {
    const lines = [];
    for (const para of text.split('\n')) {
      let line = '';
      for (const word of para.split(/\s+/)) {
        const candidate = line ? line + ' ' + word : word;
        if (ctx.measureText(candidate).width <= width) {
          line = candidate;
          continue;
        }
        if (line) {
          lines.push(line);
          line = '';
        }
        for (const ch of word) {
          if (ctx.measureText(line + ch).width > width && line) {
            lines.push(line);
            line = '';
          }
          line += ch;
        }
      }
      lines.push(line);
    }
    return lines;
  }
  function render() {
    const title = q('#title').value.trim() || 'A railway memory',
      note = q('#note').value,
      theme = themes[q('#theme').value];
    q('#length').textContent = note.length + ' / 150 characters';
    q('#speech').textContent = '“' + title + '. A little memory to take home.”';
    canvas.setAttribute('aria-label', 'Postcard titled ' + title + '. ' + note);
    ctx.fillStyle = theme.paper;
    ctx.fillRect(0, 0, 1200, 800);
    ctx.strokeStyle = theme.ink;
    ctx.lineWidth = 8;
    ctx.strokeRect(15, 15, 1170, 770);
    if (ready) {
      const dw = 1120,
        dh = 475,
        scale = Math.max(dw / art.naturalWidth, dh / art.naturalHeight),
        sw = dw / scale,
        sh = dh / scale;
      ctx.drawImage(
        art,
        (art.naturalWidth - sw) / 2,
        (art.naturalHeight - sh) / 2,
        sw,
        sh,
        40,
        40,
        dw,
        dh
      );
      ctx.strokeRect(40, 40, dw, dh);
    }
    ctx.fillStyle = theme.accent;
    ctx.fillRect(40, 535, 1120, 3);
    ctx.fillStyle = theme.ink;
    let titleSize = 52;
    do {
      ctx.font = 'bold ' + titleSize + 'px Georgia';
      if (ctx.measureText(title).width <= 1100) break;
      titleSize -= 2;
    } while (titleSize > 20);
    ctx.fillText(title, 45, 595);
    let size = 32,
      lines;
    do {
      ctx.font = size + 'px Georgia';
      lines = wrap(note, 1100);
      if (lines.length * (size + 9) <= 139) break;
      size -= 2;
    } while (size > 15);
    const fit = lines.length * (size + 9) <= 139;
    for (let i = 0; i < Math.min(lines.length, Math.floor(139 / (size + 9))); i++)
      ctx.fillText(lines[i], 45, 637 + i * (size + 9));
    ctx.font = 'bold 17px monospace';
    ctx.fillStyle = theme.accent;
    ctx.fillText('AOZORA STATION / A FICTIONAL RAILWAY MEMORY', 45, 763);
    q('#download').disabled = !ready || !fit;
    q('#status').textContent = !ready
      ? 'Loading original artwork.'
      : fit
        ? 'Postcard proof ready.'
        : 'Too many line breaks to fit; shorten the note.';
    root.dispatchEvent(
      new CustomEvent('aozora-postcard-change', {
        bubbles: true,
        detail: {
          title,
          note,
          theme: q('#theme').value,
          width: 1200,
          height: 800,
          ready: ready && fit
        }
      })
    );
  }
  art.addEventListener('load', () => {
    ready = true;
    render();
  });
  art.addEventListener('error', () => {
    ready = false;
    render();
    q('#status').textContent = 'Original artwork could not load.';
  });
  if (art.complete && art.naturalWidth > 0) ready = true;
  ['#title', '#note'].forEach((x) => q(x).addEventListener('input', render));
  q('#theme').addEventListener('change', render);
  q('#form').addEventListener('submit', (e) => e.preventDefault());
  q('#reset').addEventListener('click', () => {
    q('#title').value = defaults[0];
    q('#note').value = defaults[1];
    q('#theme').value = defaults[2];
    render();
  });
  q('#download').addEventListener('click', () => {
    if (q('#download').disabled) return;
    try {
      canvas.toBlob((blob) => {
        if (!blob) {
          q('#status').textContent = 'Unable to render PNG.';
          return;
        }
        const url = URL.createObjectURL(blob),
          a = document.createElement('a');
        a.href = url;
        a.download = 'aozora-postcard.png';
        document.body.append(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        q('#status').textContent = 'Postcard PNG downloaded.';
      }, 'image/png');
    } catch {
      q('#status').textContent =
        'Open this component using a local static server to export the artwork.';
    }
  });
  render();
})();
