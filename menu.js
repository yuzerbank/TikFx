(() => {
const T = window.TFX; if (!T) return;
const svg = d => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
const IC = {
  menu: svg('<path d="M4 6h16M4 12h16M4 18h16"/>'), x: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
  clock: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'), shield: svg('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>'),
  list: svg('<path d="M4 6h16M4 12h16M4 18h9"/>'), dl: svg('<path d="M12 4v12m0 0l-4-4m4 4l4-4M5 20h14"/>'),
  trash: svg('<path d="M4 7h16M9 7V4h6v3m-8 0l1 13h8l1-13"/>'), app: svg('<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>'),
  help: svg('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 015 .5c0 1.7-2.5 2-2.5 3.5M12 17v.5"/>'), lock: svg('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>'),
  plan: svg('<path d="M4 5h16v14H4zM4 10h16M10 10v9"/>'), save: svg('<path d="M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6"/>'),
  sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/>'), moon: svg('<path d="M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z"/>')
};
const el = (tag, props = {}, ...kids) => { const n = document.createElement(tag); for (const k in props) { if (k === 'html') n.innerHTML = props[k]; else if (k.startsWith('on')) n[k] = props[k]; else n.setAttribute(k, props[k]); } kids.flat().forEach(c => n.append(c)); return n; };
const top = document.querySelector('.top'), clock = document.getElementById('clock');
if (!top || !clock) return;
const themeBtn = el('button', { class: 'tfx-burger', type: 'button', onclick: () => window.tfxTheme.toggle() });
window.tfxTheme.on(d => { themeBtn.innerHTML = d === 'day' ? IC.moon : IC.sun; themeBtn.setAttribute('aria-label', d === 'day' ? 'Switch to night mode' : 'Switch to day mode'); });
const burger = el('button', { class: 'tfx-burger', type: 'button', 'aria-label': 'Menu', 'aria-haspopup': 'dialog', html: IC.menu, onclick: () => open() });
top.append(el('div', { class: 'tfx-r' }, clock, themeBtn, burger));

/* centered info card */
function card(title, ...body) {
  const bg = el('div', { class: 'tfx-bg', style: 'z-index:80;align-items:center' }), close = () => bg.remove();
  bg.onclick = e => { if (e.target === bg) close(); };
  bg.append(el('div', { class: 'tfx-card', role: 'dialog', 'aria-modal': 'true' }, el('h2', {}, title), ...body, el('button', { class: 'btn primary', type: 'button', onclick: close }, 'Close')));
  document.body.append(bg); return close;
}
const P = t => el('p', { html: t });
const LI = (tag, items) => el(tag, { html: items.map(x => '<li>' + x + '</li>').join('') });

const showPlan = () => card('Trading plan',
  el('div', { class: 'tfx-chain', html: '<b>Chain A · 15m</b><p>HTF: Weekly + 4H (IRL / ERL)<br>Retracement: 4H / Daily<br>Execute on 15m: MSS, FVG, Breaker Block, FVG retracement</p>' }),
  el('div', { class: 'tfx-chain', html: '<b>Chain B · 5m</b><p>HTF: Daily (IRL / ERL)<br>Retracement: 1H + Asia sweep<br>Execute on 5m: MSS, FVG, Breaker Block, FVG retracement</p>' }),
  LI('ul', ['Keep chains separate. No mixing.', 'Asia High swept for a Sell. Asia Low swept for a Buy.', 'Mark the Breaker Block. Enter on the FVG retracement.', 'Minimum 1:2.5 R:R, target 1:3.', '<b>No-trade:</b> if W/4H and D/1H conflict, skip the trade.']));
const showHelp = () => card('How to use', LI('ol', ['<b>Today</b> shows your limits and the live session.', '<b>Check</b> runs the pre-trade gate: setup, plan, rules, verdict. You cannot log a trade until every mandatory rule is passed or a break reason is written.', '<b>Journal</b> lists your trades, then mark each as win, loss or break-even.', '<b>Rules</b> is where you edit your checklist. <b>Setup</b> holds risk limits and session hours.']));
const showPrivacy = () => { const cloud = window.FIREBASE_CONFIG && window.FIREBASE_CONFIG.apiKey !== 'PASTE_HERE';
  return card('Privacy and disclaimer', P('Your trades, rules and settings are saved on this device only. Clearing browser data or uninstalling the app removes them, so use Backup and restore.' + (cloud ? ' If you create an account, your email is stored to run sign-in and, only if you tick the box, to send you updates.' : '')), P('TickFx is a discipline tool, not financial advice. Trading carries a high risk of loss.')); };
const showAbout = () => card('About us',
  P('<b>TickFx</b> v13 is a pre-trade discipline checklist and trading journal for forex traders. No checklist, no order.'),
  LI('ul', ['<b>Today:</b> your daily trade and risk limits and the live session.', '<b>Rules:</b> build your own checklist.', '<b>Check:</b> confirm each rule before you place an order.', '<b>Journal:</b> review trades and see where rules were broken.', '<b>Setup:</b> risk limits, time zone and session hours.']),
  P('<b>Sessions:</b> times show in your device time zone unless you change it. Defaults follow ICT (New York time) and adjust for daylight saving. Change the zone or any hour in Setup.'),
  P('<b>Your data:</b> trades and settings are saved on this device. Use Backup to keep a copy.'),
  P('For educational and discipline tracking only. Not financial advice. Trading carries a high risk of loss.'));

/* install */
async function install(closeMenu) {
  const I = window.tfxInstall || {};
  if (I.ev) { const e = I.ev; I.ev = null; e.prompt(); const r = await e.userChoice; closeMenu(); if (r && r.outcome === 'accepted') T.toast('Installing TickFx'); return; }
  closeMenu();
  if (I.ios) card('Install TickFx', LI('ol', ['Tap the <b>Share</b> button in Safari.', 'Choose <b>Add to Home Screen</b>.', 'Tap <b>Add</b>.']));
  else card('Install TickFx', LI('ol', ['Open this page in <b>Chrome</b>.', 'Tap the <b>⋮</b> menu.', 'Choose <b>Install app</b> or <b>Add to Home screen</b>.']), P('If you do not see it, reload once and try again.'));
}

/* backup and restore */
function backup(closeMenu) {
  const txt = JSON.stringify(T.state()), name = 'tickfx-backup-' + new Date().toISOString().slice(0, 10) + '.json';
  try { const a = el('a', { href: URL.createObjectURL(new Blob([txt], { type: 'application/json' })), download: name }); document.body.append(a); a.click(); a.remove(); T.toast('Backup saved'); closeMenu(); }
  catch (e) { closeMenu(); const ta = el('pre'); ta.textContent = txt; card('Backup', P('Copy this text and keep it safe.'), ta); }
}
function restore(closeMenu) {
  const inp = el('input', { type: 'file', accept: '.json,application/json', style: 'display:none' });
  inp.onchange = () => { const f = inp.files[0]; if (!f) return; const r = new FileReader();
    r.onload = () => { let o; try { o = JSON.parse(r.result); } catch (e) { return T.toast('That file is not a TickFx backup'); }
      if (!o || !Array.isArray(o.tpl) || !Array.isArray(o.trades)) return T.toast('That file is not a TickFx backup');
      closeMenu();
      const close = card('Restore backup', P('This replaces your current data with <b>' + o.trades.length + ' trades</b> and <b>' + o.tpl.length + ' templates</b> from the file.'));
      const go = el('button', { class: 'btn amber', type: 'button', onclick: () => { T.restore(o); close(); T.toast('Backup restored'); } }, 'Restore now');
      document.querySelector('.tfx-card').insertBefore(go, document.querySelector('.tfx-card').lastChild);
    };
    r.readAsText(f); };
  document.body.append(inp); inp.click(); setTimeout(() => inp.remove(), 60000);
}

function open() {
  const bg = el('div', { class: 'tfx-bg' }), panel = el('div', { class: 'tfx-panel', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Menu' });
  const close = () => { bg.remove(); document.removeEventListener('keydown', esc); }, esc = e => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', esc);
  bg.onclick = e => { if (e.target === bg) close(); };
  const item = (ic, title, sub, fn, cls = '') => el('button', { class: 'tfx-item ' + cls, type: 'button', onclick: fn, html: IC[ic] + '<span style="flex:1;min-width:0"><span>' + title + '</span>' + (sub ? '<small>' + sub + '</small>' : '') + '</span>' });
  const gotoCard = (tab, eyebrow) => { close(); T.go(tab); setTimeout(() => { const c = [...document.querySelectorAll('.eyebrow')].find(x => x.textContent === eyebrow); if (c) c.scrollIntoView({ block: 'center' }); }, 60); };
  const confirm2 = (label, sub, act) => { const b = item('trash', label, sub, () => { const t = b.querySelector('span > span'); if (b.dataset.c !== '1') { b.dataset.c = '1'; t.textContent = 'Tap again to confirm'; setTimeout(() => { b.dataset.c = ''; t.textContent = label; }, 3000); return; } act(); close(); }, 'danger'); return b; };
  const clean = el('div', { class: 'tfx-sub', hidden: '' },
    item('trash', 'Clear sample trades', 'Removes demo entries only', () => { T.clearSample(); close(); }),
    confirm2('Clear all trades', 'Keeps your rules and settings', T.clearTrades),
    confirm2('Reset all data', 'Rules, settings and trades', T.resetAll));
  const lbl = t => el('div', { class: 'tfx-lbl' }, t), I = window.tfxInstall || {};
  const rows = [
    el('div', { class: 'tfx-head' }, el('b', {}, 'Menu'), el('button', { class: 'tfx-burger', type: 'button', 'aria-label': 'Close menu', html: IC.x, onclick: close })),
    lbl('Trading'),
    item('plan', 'Trading plan', 'Chain A, Chain B, no-trade rule', () => { close(); showPlan(); }),
    item('list', 'Rules checklist', 'View or edit your rules', () => { close(); T.go('rules'); }),
    item('clock', 'Sessions and time zone', 'London, New York, Asian hours', () => gotoCard('settings', 'Sessions')),
    item('shield', 'Risk limits', 'Risk, trades per day, min R:R', () => gotoCard('settings', 'Risk rule defaults')),
    lbl('Data'),
    item('save', 'Backup', 'Save all your data to a file', () => backup(close)),
    item('dl', 'Restore backup', 'Load a TickFx backup file', () => restore(close)),
    item('dl', 'Export journal', 'Trades as CSV for a spreadsheet', () => { close(); T.exportCSV(); }),
    item('trash', 'Clean up', 'Clear samples, trades or everything', () => { clean.hidden = !clean.hidden; }), clean,
    lbl('App')
  ];
  if (!I.standalone) rows.push(item('app', 'Install TickFx', 'Add the app to your home screen', () => install(close)));
  rows.push(item('help', 'How to use', 'The four steps in one minute', () => { close(); showHelp(); }), item('lock', 'Privacy and disclaimer', 'Where your data lives', () => { close(); showPrivacy(); }));
  rows.push(item('lock', 'Privacy policy', 'Full text', () => { location.href = 'privacy.html'; }));
  const A = window.tfxAuth;
  if (A && A.user()) rows.push(lbl('Account'), item('x', 'Sign out', '', () => { close(); A.signOut(); }),
    confirm2('Delete account', 'Removes your sign-in and email', () => { close(); A.remove().then(T.toast, () => T.toast('Could not delete. Try again.')); }));
  rows.push(item('help', 'About us', 'About TickFx', () => { close(); showAbout(); }));
  panel.append(...rows); bg.append(panel); document.body.append(bg);
  panel.querySelector('.tfx-burger').focus();
}
})();
