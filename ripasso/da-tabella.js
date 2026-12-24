/* Collega un percorso alla tabella di lavoro. Agisce solo se la pagina è aperta dalla tabella:
   #t=giorno.attività  &g=giorno del percorso | &v=1 schema a voce | &c=schede da mostrare */
(() => {
  const q = new URLSearchParams(location.hash.slice(1)), t = q.get('t');
  if (!/^\d+\.\d+$/.test(t || '')) return;
  const casa = 'tabella-di-lavoro.html', vai = fatto => { location.href = casa + (fatto ? '#fatto=' + t : '#giorno=' + t.split('.')[0]); };
  const FINE = 'Ho finito: torna alla tabella';

  if (q.has('c')) {                     // pagina a schede (esercizi)
    const scelte = q.get('c').split(',').map(k => cards[+k]).filter(Boolean);
    if (!scelte.length) return;
    cards.forEach(c => c.classList.remove('on'));
    cards.splice(0, cards.length, ...scelte); i = 0;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'sec'; b.textContent = '‹ Tabella'; b.onclick = () => vai(false);
    document.querySelector('.top').prepend(b);
    const mostraScheda = () => { show(); if (i === cards.length - 1) next.textContent = FINE; };
    prev.onclick = () => { if (i > 0) { i--; mostraScheda(); } };
    next.onclick = () => { if (i === cards.length - 1) vai(true); else { i++; mostraScheda(); } };
    mostraScheda();
    return;
  }

  const base = mostra;                  // percorso a passi
  mostra = function () {
    base();
    const m = document.querySelector('[data-menu]'); if (m) m.textContent = '‹ Tabella';
    if (sc[i].fine) document.querySelector('.go').textContent = FINE;
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if ('menu' in b.dataset) { e.stopImmediatePropagation(); vai(false); }
    else if ('av' in b.dataset && sc[i].fine) { e.stopImmediatePropagation(); S.done[g] = 1; S.pos[g] = 0; save(); vai(true); }
  }, true);
  if (q.has('v')) {
    g = 'v'; i = 0;
    sc = [{ ...prima(R.map((_, k) => k)), h: prima(R.map((_, k) => k)).h.replace('lo schema dell’altra volta', 'tutto lo schema') }, fine('Hai ridetto lo schema a voce.')];
    mostra();
  } else apri(Math.min(G.length - 1, Math.max(0, +q.get('g') || 0)));
})();
