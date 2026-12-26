(() => {
const T = window.TFX; if (!T) return;
const svg = d => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
const IC = {
  menu: svg('<path d="M4 6h16M4 12h16M4 18h16"/>'), x: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
  clock: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'), shield: svg('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>'),
  list: svg('<path d="M4 6h16M4 12h16M4 18h9"/>'), dl: svg('<path d="M12 4v12m0 0l-4-4m4 4l4-4M5 20h14"/>'),
  trash: svg('<path d="M4 7h16M9 7V4h6v3m-8 0l1 13h8l1-13"/>'), app: svg('<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>'),
  info: svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>'), sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/>')
};
const el = (tag, props = {}, ...kids) => { const n = document.createElement(tag); for (const k in props) { if (k === 'html') n.innerHTML = props[k]; else if (k.startsWith('on')) n[k] = props[k]; else n.setAttribute(k, props[k]); } kids.flat().forEach(c => n.append(c)); return n; };
const top = document.querySelector('.top'), clock = document.getElementById('clock');
if (!top || !clock) return;
const burger = el('button', { class: 'tfx-burger', type: 'button', 'aria-label': 'Menu', 'aria-haspopup': 'dialog', html: IC.menu, onclick: () => open() });
top.append(el('div', { class: 'tfx-r' }, clock, burger));

function open() {
  const bg = el('div', { class: 'tfx-bg' }), panel = el('div', { class: 'tfx-panel', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Menu' });
  const close = () => { bg.remove(); document.removeEventListener('keydown', esc); }, esc = e => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', esc);
  bg.onclick = e => { if (e.target === bg) close(); };
  const item = (ic, title, sub, fn, cls = '') => el('button', { class: 'tfx-item ' + cls, type: 'button', onclick: fn, html: IC[ic] + '<span style="flex:1;min-width:0">' + title + (sub ? '<small>' + sub + '</small>' : '') + '</span>' });
  const gotoCard = (tab, eyebrow) => { close(); T.go(tab); setTimeout(() => { const c = [...document.querySelectorAll('.eyebrow')].find(x => x.textContent === eyebrow); if (c) c.scrollIntoView({ block: 'start' }); }, 60); };
  const confirm2 = (ic, label, sub, act) => { const b = item(ic, label, sub, () => { if (b.dataset.c !== '1') { b.dataset.c = '1'; b.querySelector('span').firstChild.textContent = 'Tap again to confirm'; setTimeout(() => { b.dataset.c = ''; b.querySelector('span').firstChild.textContent = label; }, 3000); return; } act(); close(); }, 'danger'); return b; };

  const seg = el('div', { class: 'tfx-seg' }), cur = () => window.tfxTheme.get();
  const draw = () => { seg.replaceChildren(...[['night', 'Night'], ['day', 'Day'], ['auto', 'Auto']].map(([k, l]) => el('button', { class: 'chip' + (cur() === k ? ' on' : ''), type: 'button', style: 'justify-content:center', onclick: () => { window.tfxTheme.set(k); draw(); } }, l))); };
  draw();

  const clean = el('div', { class: 'tfx-sub', hidden: '' },
    item('trash', 'Clear sample trades', 'Removes demo entries only', () => { T.clearSample(); close(); }),
    confirm2('trash', 'Clear all trades', 'Keeps your rules and settings', T.clearTrades),
    confirm2('trash', 'Reset all data', 'Rules, settings and trades', T.resetAll));
  const I = window.tfxInstall || {};
  const rows = [
    el('div', { class: 'tfx-head' }, el('b', {}, 'Menu'), el('button', { class: 'tfx-burger', type: 'button', 'aria-label': 'Close menu', html: IC.x, onclick: close })),
    el('div', { class: 'tfx-lbl' }, 'Appearance'), seg,
    el('div', { class: 'tfx-lbl' }, 'Trading'),
    item('clock', 'Sessions and time zone', 'London, New York, Asian hours', () => gotoCard('settings', 'Sessions')),
    item('shield', 'Risk limits', 'Risk, trades per day, min R:R', () => gotoCard('settings', 'Risk rule defaults')),
    item('list', 'Rules checklist', 'View or edit your rules', () => { close(); T.go('rules'); }),
    el('div', { class: 'tfx-lbl' }, 'Data'),
    item('dl', 'Export journal', 'Download or copy as CSV', () => { close(); T.exportCSV(); }),
    item('trash', 'Clean up', 'Clear samples, trades or everything', () => { clean.hidden = !clean.hidden; }),
    clean
  ];
  if (!I.standalone) rows.push(el('div', { class: 'tfx-lbl' }, 'App'), item('app', 'Install TickFx', I.ev ? 'Add to your home screen' : (I.ios ? 'Tap Share, then Add to Home Screen' : 'Use your browser menu: Install app'), async () => { if (I.ev) { I.ev.prompt(); await I.ev.userChoice; I.ev = null; close(); } }));
  rows.push(el('div', { class: 'tfx-lbl' }, 'About'), item('info', 'TickFx v7', 'Your data stays on this device', () => { close(); T.go('settings'); }));
  panel.append(...rows); bg.append(panel); document.body.append(bg);
  panel.querySelector('.tfx-burger').focus();
}
})();
