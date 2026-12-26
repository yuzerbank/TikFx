(() => {
'use strict';
const WM = 'data:image/png;base64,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';
const ICON = 'data:image/png;base64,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';
const DISCLAIMER = 'For educational and discipline tracking only. Not financial advice.';

/* ---------- tiny DOM helper ---------- */
const $ = (s, r = document) => r.querySelector(s);
function h(tag, props, ...kids) {
  const el = document.createElement(tag);
  for (const k in props || {}) {
    const v = props[k];
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'style') el.style.cssText = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'for') el.htmlFor = v;
    else if (k in el && k !== 'list') el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat(9)) {
    if (kid == null || kid === false) continue;
    el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
  }
  return el;
}
const svg = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const IC = {
  today: svg('<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>'),
  check: svg('<path d="M20 6 9 17l-5-5"/>'),
  shield: svg('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="m9 12 2 2 4-4"/>'),
  journal: svg('<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M9 8h6M9 12h6"/>'),
  rules: svg('<path d="M4 6h16M4 12h16M4 18h9"/><circle cx="18" cy="18" r="2"/>'),
  gear: svg('<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>'),
  up: svg('<path d="m6 15 6-6 6 6"/>'), down: svg('<path d="m6 9 6 6 6-6"/>'),
  trash: svg('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'),
  edit: svg('<path d="M4 20h4L19 9l-4-4L4 16z"/>'),
  plus: svg('<path d="M12 5v14M5 12h14"/>'), x: svg('<path d="M6 6l12 12M18 6 6 18"/>'),
  cam: svg('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>'),
  lock: svg('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
  flag: svg('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'),
  copy: svg('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 0 1 1-1h10"/>'),
  dl: svg('<path d="M12 4v11m-5-4 5 5 5-5M5 20h14"/>'),
  bolt: svg('<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'),
  buy: svg('<path d="m5 15 7-8 7 8"/>'), sell: svg('<path d="m5 9 7 8 7-8"/>')
};
const icon = n => { const t = document.createElement('template'); t.innerHTML = IC[n]; return t.content.firstChild; };

/* ---------- starter content ---------- */
const PSY = () => [
  { id: 'p1', label: 'Sleep 7+ hours', hint: 'Have I slept at least 7 hours?', must: true },
  { id: 'p2', label: 'Cool-off after SL', hint: 'Have 24 hours passed since my stop loss was hit (2 hours for a minor frustration)?', must: true },
  { id: 'p3', label: 'HALT check', hint: 'I am not hungry, angry, lonely or tired. My heart rate and breathing are calm.', must: true },
  { id: 'p4', label: 'No revenge or FOMO', hint: 'I am not trying to win back a loss or chasing a missed move.', must: true },
  { id: 'p5', label: 'Fit to trade', hint: 'I am not sick, I have had no alcohol, and no serious stress is taking my focus.', must: true }
];
const STARTER = () => ({ id: 'ict', name: 'ICT FX Multi-Timeframe', rules: [
  ...PSY(),
  { id: 'r1', label: 'HTF liquidity bias', hint: 'Internal Range Liquidity (IRL) to External Range Liquidity (ERL), or ERL to IRL.', must: true },
  { id: 'r2', label: 'Alignment chain', hint: 'W → 4H → 15m, or D → 1H → 5m. No mixing chains.', must: true },
  { id: 'r3', label: 'Asian session sweep', hint: 'Asia High swept for a Sell. Asia Low swept for a Buy.', must: true },
  { id: 'r4', label: 'Retracement', hint: 'Price retraces into IRL / HTF FVG or a 4H / Daily / 1H zone.', must: true },
  { id: 'r5', label: 'LTF confirmations', hint: 'MSS + FVG + Breaker Block + FVG retracement on 15m or 5m.', must: true },
  { id: 'r6', label: 'Entry model', hint: 'Mark the Breaker Block. Enter on the FVG retracement.', must: true },
  { id: 'r7', label: 'Risk to reward', hint: 'Minimum 1:2.5, target 1:3. Checked for you from entry, stop and target.', must: true, auto: 'rr' },
  { id: 'r8', label: 'No-trade rule', hint: 'W/4H and D/1H do not conflict. If they conflict, skip the trade.', must: true }
] });
const BASIC = () => ({ id: 'basic', name: 'Basic discipline', rules: [
  ...PSY(),
  { id: 'b1', label: 'Written trade plan', hint: 'Reason, entry, stop and target are written down.', must: true },
  { id: 'b2', label: 'Stop loss is placed', hint: 'The stop is on the chart before I enter.', must: true },
  { id: 'b3', label: 'No revenge or FOMO', hint: 'I am not chasing a loss or a missed move.', must: true },
  { id: 'b4', label: 'News check', hint: 'No high-impact news in the next 30 minutes.', must: false }
] });
const PAIRS = ['EURUSD', 'GBPUSD', 'USDJPY', 'XAUUSD', 'GBPJPY', 'NAS100', 'AUDUSD', 'USDCAD'];

/* ---------- sessions (UTC hours) ---------- */
const SESS = [
  { k: 'asia', n: 'Asian', s: 18, e: 3, kz: null },
  { k: 'london', n: 'London', s: 2, e: 11, kz: [2, 5] },
  { k: 'ny', n: 'New York', s: 7, e: 16, kz: [7, 10] }
];
/* Defaults are ICT hours in New York time (daylight saving handled by Intl). Each user can pick a time zone and edit every hour in Setup. */
const NY = 'America/New_York';
const TZS = [['auto', 'This device'], [NY, 'New York'], ['Europe/London', 'London'], ['Africa/Addis_Ababa', 'Addis Ababa'], ['Africa/Nairobi', 'Nairobi'], ['Africa/Cairo', 'Cairo'], ['Africa/Lagos', 'Lagos'], ['Asia/Dubai', 'Dubai'], ['Asia/Karachi', 'Karachi'], ['Asia/Kolkata', 'India'], ['Asia/Dhaka', 'Dhaka'], ['Asia/Bangkok', 'Bangkok'], ['Asia/Singapore', 'Singapore'], ['Asia/Shanghai', 'China'], ['Asia/Tokyo', 'Tokyo'], ['Australia/Sydney', 'Sydney']];
let sessTz = 'auto', sessCustom = null;
const devTz = () => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch (e) { return 'UTC'; } };
const tzId = () => (sessTz === 'auto' ? devTz() : sessTz);
const zoneParts = (d, tz) => {
  let f; try { f = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', weekday: 'short' }); } catch (e) { f = new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', weekday: 'short' }); }
  const p = {}; f.formatToParts(d).forEach(x => p[x.type] = x.value);
  const h = +p.hour % 24, m = +p.minute;
  return { h: h + m / 60, wd: p.weekday, off: (Date.UTC(+p.year, +p.month - 1, +p.day, h, m) - Math.floor(d.getTime() / 60000) * 60000) / 60000 };
};
const marketClosed = (d = new Date()) => { const n = zoneParts(d, NY); return n.wd === 'Sat' || (n.wd === 'Fri' && n.h >= 17) || (n.wd === 'Sun' && n.h < 17); };
const wrap24 = v => ((v % 24) + 24) % 24;
const effSess = (d = new Date()) => {
  const shift = (zoneParts(d, tzId()).off - zoneParts(d, NY).off) / 60;
  return SESS.map(x => {
    const c = sessCustom && sessCustom[x.k];
    if (c) return { k: x.k, n: x.n, s: c[0], e: c[1], kz: c.length > 2 ? [c[2], c[3]] : null };
    const m = v => wrap24(v + shift);
    return { k: x.k, n: x.n, s: m(x.s), e: m(x.e), kz: x.kz ? [m(x.kz[0]), m(x.kz[1])] : null };
  });
};
const inRange = (hr, s, e) => (s < e ? hr >= s && hr < e : hr >= s || hr < e);
const activeSessions = (d = new Date()) => marketClosed(d) ? [] : effSess(d).filter(x => inRange(zoneParts(d, tzId()).h, x.s, x.e));
const sessLabel = (d = new Date()) => { if (marketClosed(d)) return 'Market closed'; const a = activeSessions(d); return a.length ? a.map(x => x.n).join(' + ') : 'Off-hours'; };
const inKillzone = (d = new Date()) => !marketClosed(d) && effSess(d).some(x => x.kz && inRange(zoneParts(d, tzId()).h, x.kz[0], x.kz[1]));
const fmtH = v => { const t = Math.round(wrap24(v) * 60) % 1440; return String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0'); };
const tzName = () => (TZS.find(z => z[0] === sessTz) || [0, sessTz])[1] + (sessTz === 'auto' ? ' (' + devTz().replace(/_/g, ' ') + ')' : '');

/* ---------- formatting ---------- */
const pad = n => String(n).padStart(2, '0');
const dayKey = ts => { const d = new Date(ts); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
const fmtDay = ts => new Date(ts).toLocaleDateString([], { weekday: 'short', day: 'numeric', month: 'short' });
const fmtTime = ts => new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
const px = (v, pair) => { const n = Number(v); if (!isFinite(n)) return '-'; const dp = /JPY/.test(pair) ? 3 : /XAU|NAS|US30|BTC/.test(pair) ? 2 : 5; let s = n.toFixed(dp); if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, ''); return s; };
const pc = (n, d = 0) => (isFinite(n) ? n.toFixed(d) + '%' : '-');

/* ---------- state + storage ---------- */
const KEY = 'tickfx.v1';
let storeOK = true;
function seed() {
  const T = STARTER().rules, now = Date.now();
  const rows = [
    [13, 9, 30, 'EURUSD', 'buy', 1, 1.0412, 1.0392, 1.0472, 'win', 'London', {}, 'Swept Asian lows in the killzone, tapped a 15m order block.'],
    [12, 15, 40, 'GBPUSD', 'sell', 1, 1.2655, 1.2675, 1.2595, 'win', 'London + New York', {}, 'NY open raid on London highs, MSS on 5m.'],
    [11, 10, 5, 'XAUUSD', 'buy', 1, 2012.4, 2006.4, 2030.4, 'loss', 'London', {}, 'Valid setup, stopped out before the move. Fine.'],
    [9, 18, 20, 'GBPJPY', 'sell', 1, 188.4, 188.9, 186.9, 'loss', 'New York', { r3: 'Entered with no Asia sweep, bored', r8: 'Ignored the W/4H vs D/1H conflict' }, 'Forced it. No sweep, no plan.'],
    [8, 9, 15, 'EURUSD', 'sell', 1, 1.0488, 1.0508, 1.0428, 'win', 'London', {}, 'Clean Judas swing into premium.'],
    [6, 16, 50, 'USDJPY', 'buy', 1, 148.2, 147.9, 149.1, 'be', 'London + New York', { r6: 'Entered before the FVG retracement' }, 'Moved to break-even before the release.'],
    [5, 10, 20, 'XAUUSD', 'sell', 1, 2041, 2047, 2023, 'win', 'London', {}, 'Weekly high rejection, FVG entry.'],
    [3, 17, 45, 'NAS100', 'buy', 1.5, 16120, 16090, 16180, 'loss', 'New York', { r7: 'Only 1:2 but I wanted the trade', r8: 'Took it with W/4H and D/1H in conflict' }, 'Oversized and under-planned.'],
    [2, 9, 40, 'GBPUSD', 'buy', 1, 1.271, 1.269, 1.277, 'win', 'London', {}, 'Textbook sweep and MSS.'],
    [1, 15, 10, 'EURUSD', 'sell', 1, 1.0555, 1.0575, 1.0495, 'loss', 'London + New York', {}, 'Followed the plan, took the loss.'],
    [0, 0, 0, 'USDJPY', 'sell', 1, 147.6, 147.9, 146.7, null, sessLabel(), {}, 'Open position. Draw is the Asian low.']
  ];
  return rows.map((r, n) => {
    const [da, hh, mm, pair, dir, risk, e, s, t, res, sess, br, note] = r;
    const d = da === 0 ? new Date(now - 2 * 3600e3) : new Date(now - da * 864e5);
    if (da !== 0) d.setHours(hh, mm, 0, 0);
    const rr = Math.abs(t - e) / Math.abs(e - s);
    const checks = T.map((x, i) => br[x.id]
      ? { id: x.id, label: x.label, must: x.must, s: 'broken', reason: br[x.id] }
      : { id: x.id, label: x.label, must: x.must, s: x.must || (i + n) % 2 === 0 ? 'pass' : 'skip', reason: '' });
    return { id: 's' + n, ts: d.getTime(), pair, dir, risk, entry: e, sl: s, tp: t, rr, sess, res, note, shot: '', tpl: STARTER().name, checks, sample: true };
  });
}
const fresh = () => ({ v: 1, psy: 1, tpl: [STARTER(), BASIC()], active: 'ict', cfg: { maxRisk: 1, defRisk: 1, maxTrades: 3, maxDaily: 3, minRR: 2.5, tz: 'auto', sess: null }, plan: 'free', cloud: false, trades: [], rv: 3, draft: null, launch: {} });
let S = fresh();
const isObj = x => !!x && typeof x === 'object';
const num = x => (Number.isFinite(+x) ? +x : 0), str = x => String(x == null ? '' : x);
function clean(o) {
  const n = Object.assign(fresh(), isObj(o) ? o : {});
  n.tpl = (Array.isArray(n.tpl) ? n.tpl : []).filter(t => isObj(t) && Array.isArray(t.rules));
  if (!n.tpl.length) n.tpl = fresh().tpl;
  n.trades = (Array.isArray(n.trades) ? n.trades : []).filter(t => isObj(t) && Number.isFinite(t.ts)).map(t => Object.assign({}, t, {
    risk: num(t.risk), entry: num(t.entry), sl: num(t.sl), tp: num(t.tp), rr: num(t.rr), pair: str(t.pair), note: str(t.note), dir: str(t.dir) || 'buy', sess: str(t.sess), tpl: str(t.tpl), id: str(t.id),
    checks: (Array.isArray(t.checks) ? t.checks : []).filter(isObj),
    shot: str(t.shot).startsWith('data:image/') ? t.shot : '' }));
  if (!(isObj(o) && o.psy)) n.tpl.forEach(t => { if (!t.rules.some(r => r.id === 'p1')) t.rules = PSY().concat(t.rules); });
  n.psy = 1;
  n.tpl.forEach(t => { t.rules = t.rules.map(r => (/^p[1-5]$/.test(r.id) && /[\u1200-\u137F]/.test(r.label + r.hint) ? Object.assign(PSY()[r.id[1] - 1], { must: r.must }) : r)); });
  if (!isObj(n.launch)) n.launch = {};
  n.draft = null;
  return n;
}
try { const raw = localStorage.getItem(KEY); if (raw) { const o = JSON.parse(raw); const d = o && o.draft; S = clean(o); S.draft = d || null; S.cfg = Object.assign(fresh().cfg, o.cfg || {}); } } catch (e) { storeOK = false; }
/* one-time update to the personal ICT FX checklist */
if ((S.rv || 0) < 2) { const i = S.tpl.findIndex(t => t.id === 'ict'), st = STARTER(); if (i >= 0) S.tpl[i] = st; else S.tpl.unshift(st); S.cfg.minRR = 2.5; S.rv = 2; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
if (S.rv < 3) { S.trades = (S.trades || []).filter(t => !t.sample); S.draft = null; S.rv = 3; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
const syncSess = () => { sessTz = S.cfg.tz || 'auto'; sessCustom = S.cfg.sess || null; }; syncSess();
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { storeOK = false; if (document.body) { const n = document.createElement('div'); n.className = 'toast'; n.textContent = 'Storage is full. Make a backup and remove screenshots.'; document.body.append(n); setTimeout(() => n.remove(), 4000); } } }
const tplById = id => S.tpl.find(t => t.id === id) || S.tpl[0];
const uid = () => Math.random().toString(36).slice(2, 9);

/* ---------- domain logic ---------- */
const todayTrades = () => S.trades.filter(t => dayKey(t.ts) === dayKey(Date.now()));
const tradeBroken = t => t.checks.some(c => c.s === 'broken');
const adh = t => { const m = t.checks.filter(c => c.must); return m.length ? m.filter(c => c.s === 'pass').length / m.length : 1; };
const realizedR = t => (t.res === 'win' ? t.rr : t.res === 'loss' ? -1 : 0);
function calcPlan(d) {
  const e = parseFloat(d.entry), s = parseFloat(d.sl), t = parseFloat(d.tp), out = { errs: {}, ok: false };
  if (!d.dir) return out;
  if (isFinite(e) && isFinite(s)) { if (d.dir === 'buy' ? !(s < e) : !(s > e)) out.errs.sl = d.dir === 'buy' ? 'Buy: stop must sit below entry' : 'Sell: stop must sit above entry'; }
  if (isFinite(e) && isFinite(t)) { if (d.dir === 'buy' ? !(t > e) : !(t < e)) out.errs.tp = d.dir === 'buy' ? 'Buy: target must sit above entry' : 'Sell: target must sit below entry'; }
  if ([e, s, t].every(isFinite) && !out.errs.sl && !out.errs.tp) { out.ok = true; out.rr = Math.abs(t - e) / Math.abs(e - s); }
  return out;
}
function evalDraft(d) {
  const tpl = tplById(d.tpl), plan = calcPlan(d), cfg = S.cfg, tt = todayTrades();
  const usedRisk = tt.reduce((a, t) => a + (Number(t.risk) || 0), 0);
  const rows = tpl.rules.map(r => {
    let c = d.checks[r.id] || { s: 'pending', r: '' }, auto = false;
    if (r.auto === 'rr' && plan.ok) { auto = true; if (plan.rr >= cfg.minRR) c = { s: 'pass', r: '' }; else if (c.s !== 'broken') c = { s: 'fail', r: '' }; }
    return { r, c, auto };
  });
  const guards = [
    { id: 'g_risk', label: 'Risk per trade within limit', ok: d.risk > 0 && d.risk <= cfg.maxRisk, info: pc(d.risk, 2) + ' vs max ' + pc(cfg.maxRisk, 2) },
    { id: 'g_trades', label: 'Daily trade limit', ok: tt.length < cfg.maxTrades, info: tt.length + ' taken, max ' + cfg.maxTrades },
    { id: 'g_daily', label: 'Daily risk budget', ok: usedRisk + d.risk <= cfg.maxDaily + 1e-9, info: pc(usedRisk + d.risk, 2) + ' of ' + pc(cfg.maxDaily, 2) }
  ].map(g => {
    let c = d.checks[g.id] || { s: 'pending', r: '' };
    if (g.ok) c = { s: 'pass', r: '' }; else if (c.s !== 'broken') c = { s: 'fail', r: '' };
    return { r: { id: g.id, label: g.label, hint: g.info, must: true }, c, auto: true, sys: true };
  });
  const all = rows.concat(guards), must = all.filter(x => x.r.must);
  const open = must.filter(x => x.c.s !== 'pass' && !(x.c.s === 'broken' && x.c.r.trim().length >= 3));
  const broken = all.filter(x => x.c.s === 'broken' && x.c.r.trim().length >= 3);
  return { tpl, plan, rows, guards, all, must, open, broken, mustPassed: must.filter(x => x.c.s === 'pass').length };
}
function stats(list) {
  const n = list.length, clean = list.filter(t => !tradeBroken(t)), brk = list.filter(tradeBroken);
  const m = list.reduce((a, t) => a + t.checks.filter(c => c.must).length, 0);
  const mp = list.reduce((a, t) => a + t.checks.filter(c => c.must && c.s === 'pass').length, 0);
  const wl = f => { const w = f.filter(t => t.res === 'win').length, l = f.filter(t => t.res === 'loss').length; return w + l ? w / (w + l) * 100 : NaN; };
  const avgR = f => { const c = f.filter(t => t.res); return c.length ? c.reduce((a, t) => a + realizedR(t), 0) / c.length : NaN; };
  return { n, clean, brk, passRate: n ? clean.length / n * 100 : NaN, adherence: m ? mp / m * 100 : NaN, win: wl(list), winClean: wl(clean), winBrk: wl(brk), rClean: avgR(clean), rBrk: avgR(brk) };
}

/* ---------- shell ---------- */
let tab = 'today', openTrade = null, jFilter = 'all', DL = null;
const screenEl = $('#screen'), topEl = $('#top'), navEl = $('#nav'), layer = $('#layer');
try { window.claude && window.claude.use && window.claude.use('downloads').then(d => { DL = d; }).catch(() => {}); } catch (e) {}

function toast(msg) { const t = h('div', { class: 'toast', role: 'status' }, msg); layer.append(t); setTimeout(() => t.remove(), 2600); }
function openSheet(build) {
  const close = () => bg.remove();
  const bg = h('div', { class: 'sheet-bg', onclick: e => { if (e.target === bg) close(); } });
  bg.append(h('div', { class: 'sheet', role: 'dialog', 'aria-modal': 'true' }, build(close)));
  layer.append(bg); return close;
}
function go(t) { tab = t; window.scrollTo(0, 0); render(); }
function render(keep) {
  const y = window.scrollY;
  screenEl.replaceChildren(...[].concat(VIEWS[tab]()).flat(9).filter(Boolean));
  renderNav();
  if (keep) window.scrollTo(0, y);
}
const foot = () => h('p', { class: 'foot' }, DISCLAIMER);
function renderTop() {
  topEl.replaceChildren(h('img', { src: WM, alt: 'TickFx' }), h('div', { class: 'clock', id: 'clock' }));
  tickClock();
}
function tickClock() {
  const c = $('#clock'); if (!c) return; const d = new Date();
  c.replaceChildren(h('b', {}, fmtTime(d)), sessLabel(d) + (inKillzone(d) ? ' · killzone' : ''));
  const kb = $('#kzb'); if (kb) { kb.className = 'badge ' + (inKillzone(d) ? 'lime' : ''); kb.textContent = inKillzone(d) ? 'Killzone live' : 'Outside killzone'; }
  const act = activeSessions(d); document.querySelectorAll('.sess div[data-k]').forEach(x => x.classList.toggle('act', act.some(y => y.k === x.dataset.k)));
}
function renderNav() {
  const mk = (k, label, ic) => h('button', { class: tab === k ? 'on' : '', onclick: () => go(k), 'aria-label': label }, icon(ic), label);
  navEl.replaceChildren(h('div', { class: 'nav-in' },
    mk('today', 'Today', 'today'), mk('rules', 'Rules', 'rules'),
    h('button', { class: 'go ' + (S.draft ? '' : 'idle'), onclick: () => go('check'), 'aria-label': 'Trade check' },
      h('span', { class: 'pill' }, icon('shield')), h('b', {}, S.draft ? 'Resume' : 'Check')),
    mk('journal', 'Journal', 'journal'), mk('settings', 'Setup', 'gear')));
}
function clearSample() { S.trades = S.trades.filter(t => !t.sample); save(); toast('Sample trades cleared'); render(true); }
const sampleBanner = () => S.trades.some(t => t.sample) ? h('div', { class: 'banner' }, h('span', {}, 'These are sample trades so you can explore. Clear them when you start your own log.'), h('button', { class: 'btn sm', onclick: clearSample }, 'Clear')) : null;

function newDraft() { return { step: 0, max: 0, tpl: S.active, pair: '', dir: '', risk: S.cfg.defRisk, entry: '', sl: '', tp: '', note: '', shot: '', checks: {} }; }
function startCheck() { if (!S.draft) { S.draft = newDraft(); save(); } go('check'); }

/* ---------- Today's Gate ---------- */
function vDash() {
  const cfg = S.cfg, tt = todayTrades(), used = tt.reduce((a, t) => a + (Number(t.risk) || 0), 0);
  const locked = tt.length >= cfg.maxTrades || used >= cfg.maxDaily - 1e-9, brokenToday = tt.filter(tradeBroken).length;
  const tpl = tplById(S.active), mustN = tpl.rules.filter(r => r.must).length, now = new Date();
  const pips = h('div', { class: 'pips' }, Array.from({ length: cfg.maxTrades }, (_, i) => h('i', { class: i < tt.length ? (locked ? 'warn' : 'on') : '' })));
  const usedPct = Math.min(100, used / cfg.maxDaily * 100);
  const gate = h('section', { class: 'card ' + (locked ? 'amber' : 'lime') },
    h('div', { class: 'eyebrow' }, "Today's gate · " + fmtDay(Date.now())),
    h('div', { class: 'gate-state ' + (locked ? 'amber-t' : 'lime-t') }, locked ? 'Locked' : 'Gate open'),
    h('p', { class: 'mute-t' }, locked ? 'Daily limit reached. A new check will need a written reason for each limit you break.' : (cfg.maxTrades - tt.length) + ' of ' + cfg.maxTrades + ' trades left. Run the check before every order.'),
    h('div', { class: 'grid2' },
      h('div', { class: 'field' }, h('span', { class: 'lbl' }, 'Trades today'), pips, h('span', { class: 'mono', style: 'font-size:12px;color:var(--mute)' }, tt.length + ' / ' + cfg.maxTrades)),
      h('div', { class: 'field' }, h('span', { class: 'lbl' }, 'Risk used'), h('div', { class: 'bar' + (usedPct >= 100 ? ' amber' : '') }, h('i', { style: 'width:' + usedPct + '%' })), h('span', { class: 'mono', style: 'font-size:12px;color:var(--mute)' }, pc(used, 2) + ' of ' + pc(cfg.maxDaily, 2)))),
    h('div', { class: 'row', style: 'flex-wrap:wrap;gap:8px' },
      h('span', { class: 'badge' }, 'Max ' + pc(cfg.maxRisk, 2) + ' per trade'),
      h('span', { class: 'badge' }, 'Min 1:' + cfg.minRR),
      h('span', { class: 'badge ' + (brokenToday ? 'amber' : 'lime') }, brokenToday + ' rule break' + (brokenToday === 1 ? '' : 's'))));
  const sess = h('section', { class: 'card' }, h('div', { class: 'row between' }, h('span', { class: 'eyebrow' }, 'Session'), h('span', { id: 'kzb', class: 'badge ' + (inKillzone(now) ? 'lime' : '') }, inKillzone(now) ? 'Killzone live' : 'Outside killzone')),
    h('div', { class: 'sess' }, effSess(now).map(s => h('div', { 'data-k': s.k, class: activeSessions(now).some(a => a.k === s.k) ? 'act' : '' }, h('b', {}, s.n), h('span', {}, fmtH(s.s) + '-' + fmtH(s.e))))));
  const cta = h('div', { class: 'list' },
    h('button', { class: 'btn ' + (locked ? 'amber' : 'primary'), style: 'min-height:62px;font-size:17px', onclick: startCheck }, icon('shield'), S.draft ? 'Resume trade check' : locked ? 'Start check (limit hit)' : 'Start new trade check'),
    h('button', { class: 'chip', style: 'justify-content:space-between;width:100%;gap:10px;font-size:12px;min-height:44px', onclick: () => go('rules') }, h('span', { style: 'overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0' }, tpl.name), h('span', { style: 'color:var(--dim);white-space:nowrap' }, tpl.rules.length + ' rules · ' + mustN + ' must')));
  let streak = 0; for (const t of S.trades.slice().sort((a, b) => b.ts - a.ts)) { if (tradeBroken(t)) break; streak++; }
  const recent = S.trades.slice().sort((a, b) => b.ts - a.ts).slice(0, 3);
  return [
    h('div', {}, h('h1', { class: 'h-title' }, 'Pre-trade gate'), h('p', { class: 'h-sub' }, 'No checklist, no order.')),
    gate, cta, sess,
    h('section', { class: 'card' }, h('div', { class: 'row between' }, h('span', { class: 'eyebrow' }, 'Discipline streak'), h('span', { class: 'badge lime' }, streak + ' clean in a row')),
      h('div', { class: 'list' }, recent.length ? recent.map(t => tradeCard(t, true)) : h('p', { class: 'mute-t' }, 'No trades logged yet.')),
      recent.length ? h('button', { class: 'btn sm', style: 'align-self:flex-start', onclick: () => go('journal') }, 'Open journal') : null),
    sampleBanner()
  ];
}

/* ---------- Pre-trade gate flow ---------- */
function setStep(n) { const d = S.draft; d.step = n; d.max = Math.max(d.max || 0, n); save(); window.scrollTo(0, 0); render(); }
function gateIntro() {
  const tpl = tplById(S.active), now = new Date();
  return h('section', { class: 'card' },
    h('div', { class: 'eyebrow' }, 'New check'),
    h('p', {}, 'Four quick steps: setup, plan, rules, verdict. You cannot log an entry until every mandatory rule is passed or a break reason is written.'),
    h('div', { class: 'field' }, h('span', { class: 'lbl' }, 'Template'), h('div', { class: 'chips' }, S.tpl.map(t => h('button', { class: 'chip' + (t.id === S.active ? ' on' : ''), onclick: () => { S.active = t.id; save(); render(true); } }, t.name)))),
    h('p', { class: 'msg mute' }, tpl.rules.length + ' rules, ' + tpl.rules.filter(r => r.must).length + ' mandatory. Now: ' + sessLabel(now) + (inKillzone(now) ? ' (killzone)' : '') + '.'),
    h('button', { class: 'btn primary', style: 'min-height:58px', onclick: startCheck }, icon('shield'), 'Begin check'));
}
function vCheck() {
  const d = S.draft;
  if (!d) return [h('div', {}, h('h1', { class: 'h-title' }, 'Trade gate'), h('p', { class: 'h-sub' }, 'Prove the setup before you place the order.')), gateIntro()];
  const labels = ['Setup', 'Plan', 'Rules', 'Verdict'];
  const head = h('div', { class: 'list' },
    h('div', { class: 'row between' }, h('h1', { class: 'h-title' }, labels[d.step]), h('span', { class: 'badge' }, 'Step ' + (d.step + 1) + ' / 4')),
    h('div', { class: 'stepper-top' }, labels.map((l, i) => h('button', { class: i === d.step ? 'cur' : i < d.step ? 'done' : '', disabled: i > (d.max || 0), onclick: () => setStep(i) }, l))));
  return [head, [stepSetup, stepPlan, stepRules, stepVerdict][d.step](d)];
}

function stepSetup(d) {
  const pairIn = h('input', { class: 'input', id: 'pair', placeholder: 'Other pair, e.g. EURJPY', autocapitalize: 'characters', value: PAIRS.includes(d.pair) ? '' : d.pair, oninput: e => { d.pair = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 10); e.target.value = PAIRS.includes(d.pair) ? '' : d.pair; save(); sync(); } });
  const chips = PAIRS.map(p => h('button', { class: 'chip', 'data-p': p, onclick: () => { d.pair = p; pairIn.value = ''; save(); sync(); } }, p));
  const dirBtns = ['buy', 'sell'].map(k => h('button', { 'data-d': k, onclick: () => { d.dir = k; save(); sync(); } }, icon(k), k.toUpperCase()));
  const riskIn = h('input', { class: 'input', id: 'risk', inputMode: 'decimal', value: String(d.risk), oninput: e => { const v = parseFloat(e.target.value.replace(',', '.')); d.risk = isFinite(v) ? v : 0; save(); sync(); } });
  const bump = x => { d.risk = Math.max(0, Math.round((d.risk + x) * 100) / 100); riskIn.value = String(d.risk); save(); sync(); };
  const riskMsg = h('p', { class: 'msg' }), nextBtn = h('button', { class: 'btn primary', onclick: () => setStep(1) }, 'Next: plan'), help = h('p', { class: 'msg mute' });
  const lim = h('p', { class: 'msg warn' });
  const riskField = h('div', { class: 'field' }, h('label', { for: 'risk' }, 'Risk per trade (% of account)'), h('div', { class: 'stepper' }, h('button', { 'aria-label': 'Less risk', onclick: () => bump(-0.25) }, '-'), riskIn, h('button', { 'aria-label': 'More risk', onclick: () => bump(0.25) }, '+')), riskMsg);
  function sync() {
    chips.forEach(c => c.classList.toggle('on', c.dataset.p === d.pair));
    dirBtns.forEach(b => b.classList.toggle('on', b.dataset.d === d.dir));
    const over = d.risk > S.cfg.maxRisk, zero = !(d.risk > 0);
    riskField.className = 'field' + (zero ? ' bad' : '');
    riskMsg.className = 'msg' + (over ? ' warn' : zero ? '' : ' ok');
    riskMsg.textContent = zero ? 'Enter a risk above 0%.' : over ? pc(d.risk, 2) + ' is above your ' + pc(S.cfg.maxRisk, 2) + ' limit. You will log a reason at the rules step.' : 'Within your ' + pc(S.cfg.maxRisk, 2) + ' limit.';
    const ok = d.pair.length >= 3 && d.dir && !zero;
    nextBtn.disabled = !ok; help.textContent = ok ? '' : 'Pick a pair, a direction and a risk to continue.';
    const tt = todayTrades(); lim.textContent = tt.length >= S.cfg.maxTrades ? 'You already took ' + tt.length + ' trades today (max ' + S.cfg.maxTrades + '). This entry needs a written reason.' : '';
  }
  const n = h('div', { class: 'list' },
    h('section', { class: 'card' },
      h('div', { class: 'field' }, h('span', { class: 'lbl' }, 'Pair'), h('div', { class: 'chips' }, chips), pairIn),
      h('div', { class: 'field' }, h('span', { class: 'lbl' }, 'Direction'), h('div', { class: 'seg' }, dirBtns)),
      riskField, lim),
    h('div', { class: 'actionbar' }, help, nextBtn, h('button', { class: 'btn sm', style: 'align-self:center', onclick: discardDraft }, 'Cancel check')));
  sync(); return n;
}
let confirmDiscard = false;
function discardDraft(e) {
  if (!confirmDiscard) { confirmDiscard = true; e.target.textContent = 'Tap again to discard'; setTimeout(() => { confirmDiscard = false; }, 3000); return; }
  confirmDiscard = false; S.draft = null; save(); toast('Check discarded'); go('today');
}

function shrink(file) {
  return new Promise((res, rej) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => { const k = Math.min(1, 720 / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url); res(c.toDataURL('image/jpeg', 0.6)); };
    img.onerror = () => rej(new Error('image')); img.src = url;
  });
}
function stepPlan(d) {
  const f = {};
  const mk = (k, label, ph) => {
    const inp = h('input', { class: 'input', id: 'f-' + k, inputMode: 'decimal', placeholder: ph, style: 'padding:0 10px;font-size:16px', value: d[k], oninput: e => { d[k] = e.target.value.replace(',', '.'); save(); sync(); } });
    const msg = h('p', { class: 'msg' }); f[k] = { inp, msg, box: h('div', { class: 'field' }, h('label', { for: 'f-' + k }, label), inp) }; return f[k].box;
  };
  const rrBig = h('div', { class: 'big' }), rrSub = h('p', { class: 'msg' }), planMsg = h('p', { class: 'msg' });
  const rrCard = h('section', { class: 'card' }, h('div', { class: 'rrbox' }, h('div', {}, h('span', { class: 'lbl' }, 'Risk : Reward'), rrBig), h('span', { class: 'badge', id: 'rrbadge' }, '')), rrSub);
  const shotBox = h('div', { class: 'list' });
  const file = h('input', { type: 'file', accept: 'image/*', id: 'shot', hidden: true, onchange: async e => { const fl = e.target.files[0]; if (!fl) return; try { d.shot = await shrink(fl); save(); drawShot(); } catch (x) { toast('Could not read that image'); } } });
  function drawShot() {
    shotBox.replaceChildren(d.shot ? h('img', { class: 'shot', src: d.shot, alt: 'Chart screenshot' }) : null,
      h('div', { class: 'btns' }, h('button', { class: 'btn sm', style: 'width:100%', onclick: () => file.click() }, icon('cam'), d.shot ? 'Replace' : 'Add screenshot'), d.shot ? h('button', { class: 'btn sm', style: 'width:100%', onclick: () => { d.shot = ''; save(); drawShot(); } }, icon('x'), 'Remove') : null));
  }
  const nextBtn = h('button', { class: 'btn primary', onclick: () => setStep(2) }, 'Next: rules');
  function sync() {
    const p = calcPlan(d);
    for (const k of ['sl', 'tp']) { const bad = p.errs[k]; f[k].box.className = 'field' + (bad ? ' bad' : ''); f[k].msg.textContent = bad || ''; f[k].msg.remove(); if (bad) f[k].box.append(f[k].msg); }
    if (p.ok) { rrBig.textContent = '1 : ' + p.rr.toFixed(2); const ok = p.rr >= S.cfg.minRR; rrBig.className = 'big ' + (ok ? 'lime-t' : 'amber-t'); rrCard.className = 'card ' + (ok ? 'lime' : 'amber'); $('#rrbadge', rrCard).className = 'badge ' + (ok ? 'lime' : 'amber'); $('#rrbadge', rrCard).textContent = ok ? 'Meets 1:' + S.cfg.minRR : 'Below 1:' + S.cfg.minRR; rrSub.className = 'msg ' + (ok ? 'ok' : 'warn'); rrSub.textContent = ok ? 'R:R passes your minimum.' : 'This will fail the R:R rule. You can still continue and log a reason.'; }
    else { rrBig.textContent = '1 : -'; rrBig.className = 'big mute-t'; rrCard.className = 'card'; $('#rrbadge', rrCard).className = 'badge'; $('#rrbadge', rrCard).textContent = 'Waiting'; rrSub.className = 'msg mute'; rrSub.textContent = 'Enter entry, stop and target.'; }
    nextBtn.disabled = !p.ok;
  }
  drawShot();
  const n = h('div', { class: 'list' },
    h('section', { class: 'card' }, h('div', { class: 'row between' }, h('span', { class: 'badge lime' }, d.pair), h('span', { class: 'badge' }, d.dir.toUpperCase() + ' · ' + pc(d.risk, 2) + ' risk')),
      h('div', { class: 'grid3' }, mk('entry', 'Entry', '0.00000'), mk('sl', 'Stop loss', '0.00000'), mk('tp', 'Take profit', '0.00000'))),
    rrCard,
    h('section', { class: 'card' }, h('div', { class: 'field' }, h('label', { for: 'note' }, 'Note (optional)'), h('textarea', { class: 'input', id: 'note', placeholder: 'Thesis in one line: what swept, where is the draw?', value: d.note, oninput: e => { d.note = e.target.value; save(); } })), h('div', { class: 'field' }, h('span', { class: 'lbl' }, 'Screenshot (optional)'), file, shotBox)),
    h('div', { class: 'actionbar' }, nextBtn, h('button', { class: 'btn sm', style: 'align-self:center', onclick: () => setStep(0) }, 'Back to setup')));
  sync(); return n;
}

function ruleRow(x, d, upd) {
  const { r, c, auto } = x, row = h('div', { class: 'rule ' + c.s });
  const tick = h('button', { class: 'tick', 'aria-label': r.label, disabled: auto, onclick: () => { const cur = d.checks[r.id]; d.checks[r.id] = cur && cur.s === 'pass' ? { s: 'pending', r: '' } : { s: 'pass', r: '' }; save(); render(true); } }, icon(c.s === 'broken' ? 'flag' : 'check'));
  const brk = r.must && c.s !== 'pass' ? h('button', { class: 'btn sm amber', onclick: () => { d.checks[r.id] = c.s === 'broken' ? { s: 'pending', r: '' } : { s: 'broken', r: (d.checks[r.id] && d.checks[r.id].r) || '' }; save(); render(true); if (c.s !== 'broken') setTimeout(() => { const i = $('#why-' + r.id); if (i) i.focus(); }, 30); } }, c.s === 'broken' ? 'Undo' : 'Break') : null;
  row.append(tick, h('div', { class: 'grow' }, h('h3', {}, r.label), h('p', {}, r.hint)),
    h('div', { style: 'display:flex;flex-direction:column;align-items:flex-end;gap:6px' }, h('span', { class: 'badge ' + (r.must ? '' : 'lime') }, r.must ? 'Must' : 'Optional'), brk));
  if (c.s === 'broken') {
    const msg = h('p', { class: 'msg' });
    const set = () => { const ok = (d.checks[r.id].r || '').trim().length >= 3; msg.className = 'msg ' + (ok ? 'warn' : ''); msg.textContent = ok ? 'Logged as a rule break on this trade.' : 'A reason is required (3+ characters) to unlock this trade.'; };
    row.append(h('div', { class: 'why' }, h('input', { class: 'input', id: 'why-' + r.id, style: 'font:400 14px var(--f-body);min-height:46px', placeholder: 'Why are you breaking this rule?', value: c.r, oninput: e => { d.checks[r.id] = { s: 'broken', r: e.target.value }; save(); set(); upd(); } }), msg));
    set();
  }
  return row;
}
function stepRules(d) {
  const ev = evalDraft(d), sum = h('span', {});
  const nextBtn = h('button', { class: 'btn primary', onclick: () => setStep(3) }, 'See verdict');
  function upd() { const e = evalDraft(d); sum.textContent = e.mustPassed + ' of ' + e.must.length + ' mandatory passed' + (e.broken.length ? ' · ' + e.broken.length + ' broken' : ''); sum.style.color = e.open.length ? 'var(--mute)' : 'var(--lime)'; }
  const rows = ev.rows.map(x => { if (x.r.auto === 'rr' && ev.plan.ok) x = Object.assign({}, x, { r: Object.assign({}, x.r, { hint: 'Planned 1:' + ev.plan.rr.toFixed(2) + ', minimum 1:' + S.cfg.minRR + '.' }) }); return ruleRow(x, d, upd); });
  const guards = ev.guards.map(x => ruleRow(x, d, upd));
  const n = h('div', { class: 'list' },
    h('p', { class: 'msg mute' }, 'Tap the box when the rule is truly met. Cannot meet a mandatory rule? Tap Break and write why.'),
    h('div', { class: 'list' }, rows),
    h('div', { class: 'eyebrow', style: 'margin-top:6px' }, 'Risk guardrails (automatic)'),
    h('div', { class: 'list' }, guards),
    h('div', { class: 'actionbar' }, h('div', { class: 'sumline' }, sum, h('span', {}, ev.tpl.name)), nextBtn, h('button', { class: 'btn sm', style: 'align-self:center', onclick: () => setStep(1) }, 'Back to plan')));
  upd(); return n;
}

function stepVerdict(d) {
  const ev = evalDraft(d), p = ev.plan, blocked = ev.open.length > 0, broke = ev.broken.length > 0;
  const kind = blocked ? 'red' : broke ? 'amber' : 'lime';
  const title = blocked ? 'Blocked' : broke ? 'Rule break' : 'Trade approved';
  const sub = blocked ? ev.open.length + ' mandatory rule' + (ev.open.length === 1 ? ' is' : 's are') + ' still open. Pass them or log a reason.' : broke ? 'Allowed, but this trade will be flagged as rule-broken in your journal.' : 'Every mandatory rule passed. Execute the plan, nothing more.';
  const px2 = v => px(v, d.pair);
  const status = h('section', { class: 'card ' + kind },
    h('div', { class: 'eyebrow' }, 'Verdict'),
    h('div', { class: 'gate-state ' + (blocked ? 'red-t' : broke ? 'amber-t' : 'lime-t') }, title),
    h('p', { class: 'mute-t' }, sub),
    blocked ? h('div', { class: 'snap' }, ev.open.map(x => h('div', {}, icon('x'), h('span', {}, x.r.label)))) : null,
    broke ? h('div', { class: 'snap' }, ev.broken.map(x => h('div', {}, icon('flag'), h('span', {}, x.r.label, h('div', { class: 'reason' }, x.c.r.trim()))))) : null);
  const sumCard = h('section', { class: 'card' },
    h('div', { class: 'row between' }, h('div', { class: 'row' }, h('b', { class: 'mono', style: 'font-size:17px' }, d.pair), h('span', { class: 'badge ' + (d.dir === 'buy' ? 'lime' : '') }, d.dir.toUpperCase())), h('span', { class: 'badge' }, sessLabel())),
    h('div', { class: 'kv' }, [['Entry', px2(d.entry)], ['Stop', px2(d.sl)], ['Target', px2(d.tp)], ['R:R', p.ok ? '1:' + p.rr.toFixed(2) : '-']].map(([a, b]) => h('div', {}, h('span', {}, a), h('b', {}, b)))),
    h('div', { class: 'row between' }, h('span', { class: 'mono mute-t', style: 'font-size:12px' }, 'Risk ' + pc(d.risk, 2)), h('span', { class: 'mono mute-t', style: 'font-size:12px' }, ev.mustPassed + '/' + ev.must.length + ' mandatory passed')),
    d.note ? h('p', { class: 'mute-t' }, d.note) : null, d.shot ? h('img', { class: 'shot', src: d.shot, alt: 'Chart screenshot' }) : null);
  const log = h('button', { class: 'btn ' + (broke ? 'amber' : 'primary'), style: 'min-height:60px;font-size:16px', disabled: blocked, onclick: logEntry }, icon(blocked ? 'lock' : 'check'), blocked ? 'Locked: finish the rules' : broke ? 'Log entry with rule break' : 'Log entry');
  return h('div', { class: 'list' }, status, sumCard,
    h('div', { class: 'actionbar' }, log, blocked ? h('button', { class: 'btn', onclick: () => setStep(2) }, 'Back to rules') : null, h('button', { class: 'btn sm', style: 'align-self:center', onclick: discardDraft }, 'Cancel check')));
}
function logEntry() {
  const d = S.draft, ev = evalDraft(d); if (ev.open.length) return;
  const t = { id: uid(), ts: Date.now(), pair: d.pair, dir: d.dir, risk: d.risk, entry: parseFloat(d.entry), sl: parseFloat(d.sl), tp: parseFloat(d.tp), rr: ev.plan.rr, sess: sessLabel(), res: null, note: d.note.trim(), shot: d.shot, tpl: ev.tpl.name,
    checks: ev.all.map(x => { const brk = x.c.s === 'broken' && x.c.r.trim().length >= 3; return { id: x.r.id, label: x.r.label, must: x.r.must, s: x.c.s === 'pass' ? 'pass' : brk ? 'broken' : 'skip', reason: brk ? x.c.r.trim() : '' }; }) };
  S.trades.push(t); S.draft = null; save(); openTrade = t.id; jFilter = 'all';
  toast(tradeBroken(t) ? 'Logged. Flagged as rule-broken.' : 'Entry logged. Clean trade.'); go('journal');
}

/* ---------- Journal ---------- */
let confirmDel = null;
function tradeCard(t, compact) {
  const br = tradeBroken(t), a = adh(t), isOpen = !compact && openTrade === t.id;
  const resB = t.res ? h('span', { class: 'badge ' + (t.res === 'win' ? 'lime' : t.res === 'loss' ? 'red' : '') }, t.res === 'be' ? 'BE' : t.res.toUpperCase()) : h('span', { class: 'badge' }, 'Open');
  const head = h('button', { class: 'head', 'aria-expanded': String(isOpen), onclick: () => { if (compact) { openTrade = t.id; go('journal'); return; } openTrade = isOpen ? null : t.id; render(true); } },
    h('div', { class: 'grow' },
      h('div', { class: 'row', style: 'flex-wrap:wrap;gap:6px' }, h('b', { class: 'mono', style: 'font-size:15px' }, t.pair), h('span', { class: 'badge ' + (t.dir === 'buy' ? 'lime' : '') }, t.dir.toUpperCase()), br ? h('span', { class: 'badge amber' }, icon('flag'), 'Rule broken') : null),
      h('div', { class: 'mono', style: 'font-size:11.5px;color:var(--dim);margin-top:4px' }, fmtDay(t.ts) + ' ' + fmtTime(t.ts) + ' · ' + t.sess + ' · 1:' + t.rr.toFixed(1))),
    h('div', { style: 'display:flex;flex-direction:column;align-items:flex-end;gap:6px;min-width:56px' }, resB, h('span', { class: 'mono', style: 'font-size:12px;color:' + (a >= 1 ? 'var(--lime)' : 'var(--amber)') }, Math.round(a * 100) + '%')));
  const card = h('article', { class: 'trade ' + (br ? 'broken' : 'clean') }, head);
  if (isOpen) {
    const pxx = v => px(v, t.pair);
    card.append(h('div', { class: 'body' },
      h('div', { class: 'kv' }, [['Entry', pxx(t.entry)], ['Stop', pxx(t.sl)], ['Target', pxx(t.tp)], ['Risk', pc(t.risk, 2)]].map(([k, v]) => h('div', {}, h('span', {}, k), h('b', {}, v)))),
      h('div', { class: 'field' }, h('div', { class: 'row between' }, h('span', { class: 'lbl' }, 'Rule adherence · ' + t.tpl), h('span', { class: 'mono', style: 'font-size:12px' }, Math.round(a * 100) + '%')), h('div', { class: 'bar' + (a < 1 ? ' amber' : '') }, h('i', { style: 'width:' + a * 100 + '%' }))),
      h('div', { class: 'snap' }, t.checks.map(c => h('div', {}, icon(c.s === 'pass' ? 'check' : c.s === 'broken' ? 'flag' : 'x'),
        h('span', { style: 'color:' + (c.s === 'pass' ? 'var(--fg)' : c.s === 'broken' ? 'var(--amber)' : 'var(--dim)') }, c.label + (c.must ? '' : ' (optional)') + (c.s === 'skip' && c.must ? ' (not met)' : ''), c.reason ? h('div', { class: 'reason' }, '"' + c.reason + '"') : null)))),
      t.note ? h('p', { class: 'mute-t' }, t.note) : null,
      t.shot ? h('img', { class: 'shot', src: t.shot, alt: 'Chart screenshot' }) : null,
      h('div', { class: 'field' }, h('span', { class: 'lbl' }, 'Result'), h('div', { class: 'grid2', style: 'grid-template-columns:repeat(4,1fr)' }, [['win', 'Win'], ['loss', 'Loss'], ['be', 'BE'], [null, 'Open']].map(([k, l]) => h('button', { class: 'chip wrap' + (t.res === k ? ' on' : ''), style: 'justify-content:center', onclick: () => { t.res = k; save(); render(true); } }, l)))),
      h('button', { class: 'btn sm danger', style: 'align-self:flex-start', onclick: e => { if (confirmDel !== t.id) { confirmDel = t.id; e.target.textContent = 'Tap again to delete'; setTimeout(() => { confirmDel = null; }, 3000); return; } S.trades = S.trades.filter(x => x.id !== t.id); confirmDel = null; save(); openTrade = null; toast('Trade deleted'); render(true); } }, icon('trash'), 'Delete')));
  }
  return card;
}
function spark(vals) {
  const w = 300, hgt = 70, n = vals.length; if (n < 2) return null;
  const mn = Math.min(0, ...vals), mx = Math.max(0.5, ...vals), X = i => 4 + i * (w - 8) / (n - 1), Y = v => 6 + (mx - v) / (mx - mn) * (hgt - 12);
  const pts = vals.map((v, i) => X(i).toFixed(1) + ',' + Y(v).toFixed(1)).join(' ');
  const t = document.createElement('template');
  t.innerHTML = `<svg viewBox="0 0 ${w} ${hgt}" width="100%" role="img" aria-label="Cumulative R curve" style="display:block"><line x1="0" x2="${w}" y1="${Y(0)}" y2="${Y(0)}" style="stroke:var(--line2)" stroke-dasharray="3 4"/><polygon points="${X(0)},${Y(0)} ${pts} ${X(n - 1)},${Y(0)}" style="fill:var(--lime-soft);stroke:none"/><polyline points="${pts}" fill="none" style="stroke:var(--lime-text,var(--lime))" stroke-width="2" stroke-linejoin="round"/><circle cx="${X(n - 1)}" cy="${Y(vals[n - 1])}" r="3.5" style="fill:var(--lime)"/></svg>`;
  return t.content.firstChild;
}
function vJournal() {
  const all = S.trades.slice().sort((a, b) => b.ts - a.ts), st = stats(all);
  const F = { all: ['All', () => true], clean: ['Clean', t => !tradeBroken(t)], broken: ['Rule-broken', tradeBroken], open: ['Open', t => !t.res], win: ['Wins', t => t.res === 'win'], loss: ['Losses', t => t.res === 'loss'] };
  const list = all.filter(F[jFilter][1]);
  const stat = (l, v, sub, cls) => h('div', { class: 'stat' }, h('span', { class: 'lbl' }, l), h('div', { class: 'v ' + (cls || '') }, v), h('p', { class: 'msg mute' }, sub));
  const R = x => (isFinite(x) ? (x > 0 ? '+' : '') + x.toFixed(2) + 'R' : '-');
  const closed = all.filter(t => t.res).slice().reverse(); let cum = 0; const curve = [0].concat(closed.map(t => (cum += realizedR(t))));
  const sp = spark(curve);
  const cmp = h('section', { class: 'card' }, h('span', { class: 'eyebrow' }, 'Clean vs rule-broken'),
    h('div', { class: 'grid2' },
      h('div', { class: 'stat', style: 'border-color:var(--lime-line)' }, h('span', { class: 'badge lime' }, 'Clean · ' + st.clean.length), h('div', { class: 'v mono', style: 'font-size:20px' }, pc(st.winClean)), h('p', { class: 'msg mute' }, 'win rate · avg ' + R(st.rClean))),
      h('div', { class: 'stat', style: 'border-color:var(--amber-line)' }, h('span', { class: 'badge amber' }, 'Broken · ' + st.brk.length), h('div', { class: 'v mono', style: 'font-size:20px' }, pc(st.winBrk)), h('p', { class: 'msg mute' }, 'win rate · avg ' + R(st.rBrk)))),
    sp ? h('div', {}, h('div', { class: 'row between' }, h('span', { class: 'lbl' }, 'Cumulative R (closed trades)'), h('span', { class: 'mono ' + (cum >= 0 ? 'lime-t' : 'amber-t'), style: 'font-size:12px' }, R(cum))), sp) : null);
  const groups = jFilter === 'all'
    ? [[list.filter(tradeBroken), 'Rule-broken trades', 'amber-t'], [list.filter(t => !tradeBroken(t)), 'Clean trades', 'lime-t']]
    : [[list, F[jFilter][0], 'mute-t']];
  return [
    h('div', {}, h('h1', { class: 'h-title' }, 'Compliance log'), h('p', { class: 'h-sub' }, 'Where the emotional entries show up.')),
    h('div', { class: 'grid2' }, stat('Pass rate', pc(st.passRate), 'trades with no rule break', 'lime-t'), stat('Rule adherence', pc(st.adherence), 'mandatory rules passed'), stat('Win rate', pc(st.win), 'closed wins vs losses'), stat('Trades', String(st.n), st.brk.length + ' rule-broken', st.brk.length ? 'amber-t' : '')),
    cmp, sampleBanner(),
    h('div', { class: 'chips' }, Object.keys(F).map(k => h('button', { class: 'chip' + (jFilter === k ? ' on' : ''), onclick: () => { jFilter = k; render(true); } }, F[k][0]))),
    list.length ? groups.filter(g => g[0].length).map(g => h('section', { class: 'list' }, h('div', { class: 'row between' }, h('span', { class: 'eyebrow ' + g[2] }, g[1] + ' · ' + g[0].length)), g[0].map(t => tradeCard(t)))) : h('div', { class: 'card' }, h('p', { class: 'mute-t' }, S.trades.length ? 'No trades match this filter.' : 'Nothing logged yet. Run a trade check and approved entries appear here.'), h('button', { class: 'btn primary', onclick: startCheck }, 'Start trade check'))
  ];
}

/* ---------- Checklist builder ---------- */
let editRule = null, confirmTpl = null;
function mkSwitch(on, label, fn) { return h('button', { class: 'switch' + (on ? ' on' : ''), role: 'switch', 'aria-checked': String(on), 'aria-label': label, onclick: fn }); }
function vRules() {
  const tpl = tplById(S.active), mustN = tpl.rules.filter(r => r.must).length;
  const chips = h('div', { class: 'chips' }, S.tpl.map(t => h('button', { class: 'chip' + (t.id === S.active ? ' on' : ''), onclick: () => { S.active = t.id; editRule = null; save(); render(true); } }, t.name)),
    h('button', { class: 'chip', onclick: () => { const t = { id: uid(), name: 'New template', rules: [] }; S.tpl.push(t); S.active = t.id; save(); render(true); } }, icon('plus'), 'New'));
  const move = (i, dir) => { const a = tpl.rules, j = i + dir; if (j < 0 || j >= a.length) return; [a[i], a[j]] = [a[j], a[i]]; save(); render(true); };
  const ruleCard = (r, i) => {
    const editing = editRule === r.id;
    const body = editing
      ? h('div', { class: 'list' }, h('input', { class: 'input', style: 'font:500 15px var(--f-body);min-height:46px', value: r.label, 'aria-label': 'Rule name', oninput: e => { r.label = e.target.value; save(); } }),
        h('input', { class: 'input', style: 'font:400 14px var(--f-body);min-height:46px', value: r.hint, placeholder: 'What does "passed" mean?', 'aria-label': 'Rule hint', oninput: e => { r.hint = e.target.value; save(); } }))
      : h('div', {}, h('h3', { style: 'font:600 15px/1.3 var(--f-body)' }, r.label || 'Untitled rule'), h('p', { class: 'msg mute', style: 'font-size:12.5px' }, r.hint), r.auto ? h('span', { class: 'badge lime', style: 'margin-top:6px' }, 'Auto R:R check') : null);
    return h('div', { class: 'card', style: 'gap:10px;padding:12px' }, body,
      h('div', { class: 'row between' },
        h('div', { class: 'row', style: 'gap:6px' }, h('button', { class: 'mini', disabled: i === 0, 'aria-label': 'Move up', onclick: () => move(i, -1) }, icon('up')), h('button', { class: 'mini', disabled: i === tpl.rules.length - 1, 'aria-label': 'Move down', onclick: () => move(i, 1) }, icon('down'))),
        h('div', { class: 'row', style: 'gap:8px' }, h('span', { class: 'mono', style: 'font-size:11px;color:' + (r.must ? 'var(--lime)' : 'var(--dim)') }, r.must ? 'MANDATORY' : 'OPTIONAL'), mkSwitch(r.must, 'Mandatory', () => { r.must = !r.must; save(); render(true); })),
        h('div', { class: 'row', style: 'gap:6px' }, h('button', { class: 'mini', 'aria-label': editing ? 'Done editing' : 'Edit rule', onclick: () => { editRule = editing ? null : r.id; render(true); } }, icon(editing ? 'check' : 'edit')),
          h('button', { class: 'mini', 'aria-label': 'Delete rule', onclick: () => { tpl.rules.splice(i, 1); save(); render(true); } }, icon('trash')))));
  };
  const nl = h('input', { class: 'input', id: 'newrule', style: 'font:500 15px var(--f-body);min-height:46px', placeholder: 'New rule, e.g. Previous day high swept' });
  const nh = h('input', { class: 'input', id: 'newhint', style: 'font:400 14px var(--f-body);min-height:46px', placeholder: 'What does passed mean? (optional)' });
  let nm = true; const nsw = mkSwitch(true, 'New rule is mandatory', () => { nm = !nm; nsw.classList.toggle('on', nm); nsw.setAttribute('aria-checked', String(nm)); });
  const addRule = () => { const t = nl.value.trim(); if (!t) { nl.focus(); return; } tpl.rules.push({ id: uid(), label: t, hint: nh.value.trim(), must: nm }); save(); render(true); };
  const delTpl = e => { if (S.tpl.length < 2) { toast('Keep at least one template'); return; } if (confirmTpl !== tpl.id) { confirmTpl = tpl.id; e.target.textContent = 'Tap again to delete'; setTimeout(() => { confirmTpl = null; }, 3000); return; } S.tpl = S.tpl.filter(t => t.id !== tpl.id); S.active = S.tpl[0].id; confirmTpl = null; save(); render(true); };
  return [
    h('div', {}, h('h1', { class: 'h-title' }, 'Checklist builder'), h('p', { class: 'h-sub' }, 'The selected template runs on every new trade check.')),
    chips,
    h('section', { class: 'card' },
      h('div', { class: 'field' }, h('label', { for: 'tplname' }, 'Template name'), h('input', { class: 'input', id: 'tplname', style: 'font:600 16px var(--f-body)', value: tpl.name, oninput: e => { tpl.name = e.target.value; save(); } })),
      h('div', { class: 'row', style: 'flex-wrap:wrap' }, h('span', { class: 'badge' }, tpl.rules.length + ' rules'), h('span', { class: 'badge lime' }, mustN + ' mandatory'), h('span', { class: 'badge' }, (tpl.rules.length - mustN) + ' optional')),
      h('div', { class: 'btns' }, h('button', { class: 'btn sm', style: 'width:100%', onclick: () => { const c = { id: uid(), name: tpl.name + ' copy', rules: tpl.rules.map(r => Object.assign({}, r, { id: uid() })) }; S.tpl.push(c); S.active = c.id; save(); render(true); toast('Template duplicated'); } }, icon('copy'), 'Duplicate'),
        h('button', { class: 'btn sm danger', style: 'width:100%', onclick: delTpl }, icon('trash'), 'Delete'))),
    h('div', { class: 'list' }, tpl.rules.length ? tpl.rules.map(ruleCard) : h('div', { class: 'card' }, h('p', { class: 'mute-t' }, 'No rules yet. Add your first one below.'))),
    h('section', { class: 'card' }, h('span', { class: 'eyebrow' }, 'Add a rule'), nl, nh,
      h('div', { class: 'row between' }, h('div', { class: 'row' }, nsw, h('span', { class: 'mono', style: 'font-size:12px;color:var(--mute)' }, 'Mandatory')), h('button', { class: 'btn sm primary', onclick: addRule }, icon('plus'), 'Add rule'))),
    h('button', { class: 'btn sm', style: 'align-self:flex-start', onclick: e => { if (e.target.dataset.c !== '1') { e.target.dataset.c = '1'; e.target.textContent = 'Tap again to restore'; setTimeout(() => { e.target.dataset.c = ''; e.target.textContent = 'Restore ICT FX checklist'; }, 3000); return; } const s = STARTER(), i = S.tpl.findIndex(t => t.id === 'ict'); if (i >= 0) S.tpl[i] = s; else S.tpl.unshift(s); S.active = 'ict'; save(); render(true); toast('Starter template restored'); } }, 'Restore ICT FX checklist')
  ];
}

/* ---------- Settings, export, plans ---------- */
function numRow(label, hint, key, step, min, max, fmt) {
  const val = h('b', { class: 'mono', style: 'min-width:62px;text-align:center' }, fmt(S.cfg[key]));
  const set = v => { v = Math.min(max, Math.max(min, Math.round(v / step) * step)); v = Math.round(v * 100) / 100; S.cfg[key] = v; save(); val.textContent = fmt(v); };
  return h('div', { class: 'row between' }, h('div', { class: 'grow' }, h('b', {}, label), h('p', { class: 'msg mute' }, hint)),
    h('div', { class: 'row', style: 'gap:6px' }, h('button', { class: 'mini', 'aria-label': 'Decrease ' + label, onclick: () => set(S.cfg[key] - step) }, '-'), val, h('button', { class: 'mini', 'aria-label': 'Increase ' + label, onclick: () => set(S.cfg[key] + step) }, '+')));
}
function buildCSV() {
  const q = v => { let s = String(v == null ? '' : v); if (typeof v === 'string' && /^[=+\-@\t\r]/.test(s)) s = "'" + s; return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
  const txt = s => (/^[=+\-@\t\r]/.test(s) ? "'" + s : s);
  const head = ['id', 'date', 'time', 'pair', 'direction', 'risk_pct', 'entry', 'stop_loss', 'take_profit', 'rr', 'session', 'template', 'status', 'mandatory_passed', 'mandatory_total', 'adherence_pct', 'broken_rules', 'break_reasons', 'result', 'note'];
  const rows = S.trades.slice().sort((a, b) => a.ts - b.ts).map(t => { const m = t.checks.filter(c => c.must), bk = t.checks.filter(c => c.s === 'broken');
    return [t.id, dayKey(t.ts), fmtTime(t.ts), t.pair, t.dir, t.risk, t.entry, t.sl, t.tp, t.rr.toFixed(2), t.sess, txt(t.tpl), bk.length ? 'rule_broken' : 'clean', m.filter(c => c.s === 'pass').length, m.length, Math.round(adh(t) * 100), txt(bk.map(c => c.label).join('; ')), txt(bk.map(c => c.reason).join('; ')), t.res || 'open', txt(t.note || '')].map(q).join(','); });
  return [head.join(',')].concat(rows).join('\n');
}
async function exportCSV() {
  const csv = buildCSV(), name = 'tickfx-journal-' + dayKey(Date.now()) + '.csv';
  if (DL) { try { await DL.save({ filename: name, data: csv }); toast('Export ready'); return; } catch (e) { if (e && e.code === 'declined') return; } }
  csvSheet(csv);
}
function csvSheet(csv) {
  openSheet(close => { const ta = h('textarea', { class: 'input', readOnly: true, style: 'min-height:200px;font:12px/1.4 var(--f-mono)', value: csv });
    return [h('h2', { class: 'h-title', style: 'font-size:20px' }, 'Journal CSV'), h('p', { class: 'mute-t' }, 'Copy this into a file named journal.csv, or paste it into a spreadsheet.'), ta,
      h('div', { class: 'btns' }, h('button', { class: 'btn primary', onclick: () => { try { navigator.clipboard.writeText(csv).then(() => toast('CSV copied'), () => { ta.select(); toast('Press and hold to copy'); }); } catch (e) { ta.select(); } } }, icon('copy'), 'Copy'), h('button', { class: 'btn', onclick: close }, 'Close'))]; });
}
function setTz(v) {
  const now = new Date(), shift = (zoneParts(now, v === 'auto' ? devTz() : v).off - zoneParts(now, tzId()).off) / 60;
  if (S.cfg.sess) Object.keys(S.cfg.sess).forEach(k => { S.cfg.sess[k] = S.cfg.sess[k].map(x => wrap24(x + shift)); });
  S.cfg.tz = v; save(); syncSess(); render(true);
}
function sessRow(k, label, i) {
  const cur = () => { const x = effSess().find(y => y.k === k); return [x.s, x.e].concat(x.kz || [])[i]; };
  const val = h('b', { class: 'mono', style: 'min-width:62px;text-align:center' }, fmtH(cur()));
  const bump = dv => {
    if (!S.cfg.sess) { S.cfg.sess = {}; effSess().forEach(x => { S.cfg.sess[x.k] = [x.s, x.e].concat(x.kz || (x.k === 'asia' ? [] : [])); }); }
    const arr = S.cfg.sess[k]; if (arr.length < 4 && i > 1) arr.push(arr[0], arr[1]);
    arr[i] = wrap24(Math.round((arr[i] + dv) * 2) / 2); save(); syncSess(); val.textContent = fmtH(arr[i]);
  };
  return h('div', { class: 'row between' }, h('div', { class: 'grow' }, h('b', {}, label)),
    h('div', { class: 'row', style: 'gap:6px' }, h('button', { class: 'mini', 'aria-label': 'Earlier ' + label, onclick: () => bump(-0.5) }, '-'), val, h('button', { class: 'mini', 'aria-label': 'Later ' + label, onclick: () => bump(0.5) }, '+')));
}
function vSettings() {
  const kinds = (t, k) => h('div', { class: 'row between' }, h('span', {}, t), k);
  return [
    h('div', {}, h('h1', { class: 'h-title' }, 'Setup'), h('p', { class: 'h-sub' }, 'Risk rules and data.')),
    h('section', { class: 'card' }, h('span', { class: 'eyebrow' }, 'Risk rule defaults'),
      numRow('Max risk per trade', 'Above this needs a reason.', 'maxRisk', 0.25, 0.25, 5, v => v + '%'),
      numRow('Default risk', 'Pre-filled in each check.', 'defRisk', 0.25, 0.25, 5, v => v + '%'),
      numRow('Max trades per day', 'Gate locks after this.', 'maxTrades', 1, 1, 10, v => String(v)),
      numRow('Max daily risk', 'Total risk across the day.', 'maxDaily', 0.5, 0.5, 10, v => v + '%'),
      numRow('Minimum R:R', 'Used by the auto R:R rule.', 'minRR', 0.5, 1, 10, v => '1:' + v)),
    h('section', { class: 'card' }, h('span', { class: 'eyebrow' }, 'Sessions'),
      h('div', { class: 'row between' }, h('div', { class: 'grow' }, h('b', {}, 'Time zone'), h('p', { class: 'msg mute' }, 'Session hours are set and shown in this zone.')),
        h('select', { class: 'input', style: 'width:auto;max-width:170px;min-height:44px;font:500 14px var(--f-body)', 'aria-label': 'Session time zone', onchange: e => setTz(e.target.value) }, TZS.map(z => h('option', { value: z[0], selected: z[0] === sessTz }, z[1])))),
      [['asia', 'Asian', 0, 'start'], ['asia', 'Asian', 1, 'end'], ['london', 'London', 0, 'start'], ['london', 'London', 1, 'end'], ['london', 'London killzone', 2, 'start'], ['london', 'London killzone', 3, 'end'], ['ny', 'New York', 0, 'start'], ['ny', 'New York', 1, 'end'], ['ny', 'New York killzone', 2, 'start'], ['ny', 'New York killzone', 3, 'end']].map(r => sessRow(r[0], r[1] + ' ' + r[3], r[2])),
      h('button', { class: 'btn sm', style: 'align-self:flex-start', onclick: () => { S.cfg.sess = null; save(); syncSess(); render(true); toast('Session hours reset'); } }, 'Reset to ICT defaults')),
    h('section', { class: 'card' }, h('span', { class: 'eyebrow' }, 'Data and export'),
      h('p', { class: 'msg ' + (storeOK ? 'ok' : 'warn') }, storeOK ? 'Saved on this device in your browser storage. ' + S.trades.length + ' trades.' : 'Browser storage is blocked here. Your data lasts until you close this page.'),
      h('button', { class: 'btn primary', onclick: exportCSV }, icon('dl'), 'Export journal CSV'),
      h('div', { class: 'btns' }, h('button', { class: 'btn sm', style: 'width:100%', onclick: () => csvSheet(buildCSV()) }, icon('copy'), 'View / copy CSV'), h('button', { class: 'btn sm', style: 'width:100%', onclick: clearSample }, 'Clear samples')),
      h('button', { class: 'btn sm danger', style: 'align-self:flex-start', onclick: e => { if (e.target.dataset.c !== '1') { e.target.dataset.c = '1'; e.target.textContent = 'Tap again to erase everything'; setTimeout(() => { e.target.dataset.c = ''; e.target.textContent = 'Reset all data'; }, 3000); return; } S = fresh(); S.trades = []; save(); toast('All data reset'); go('today'); } }, 'Reset all data'))
  ];
}

const VIEWS = { today: vDash, rules: vRules, check: vCheck, journal: vJournal, settings: vSettings };
/* Deep analysis and loss cool-off. Uses existing styles only. */
(() => {
const isPsy = c => /^p[1-5]$/.test(c.id);
const bad = t => t.checks.filter(c => c.must && c.s !== 'pass');
const sum = a => a.reduce((x, t) => x + realizedR(t), 0);
const rs = v => (v > 0 ? '+' : '') + v.toFixed(2) + 'R';
const stat = a => {
  const w = a.filter(t => t.res === 'win').length, l = a.filter(t => t.res === 'loss').length;
  const gain = sum(a.filter(t => t.res === 'win'));
  return { n: a.length, win: w + l ? Math.round(w / (w + l) * 100) + '%' : '-', tot: sum(a), avg: a.length ? sum(a) / a.length : 0, pf: l ? (gain / l).toFixed(2) : '-' };
};
const line = (name, a) => { const s = stat(a); return h('div', { class: 'row between' }, h('span', { class: 'grow' }, name),
  h('span', { class: 'mono mute-t', style: 'font-size:12px' }, a.length ? s.n + ' · ' + s.win + ' win · ' + rs(s.tot) : 'no trades')); };
const card = (title, ...kids) => h('section', { class: 'card' }, h('span', { class: 'eyebrow' }, title), ...kids);
const groups = (a, key) => { const m = new Map(); a.forEach(t => { const k = key(t) || '-'; m.set(k, (m.get(k) || []).concat(t)); }); return [...m].sort((x, y) => sum(y[1]) - sum(x[1])); };

function analysis() {
  const done = S.trades.filter(t => t.res);
  if (!done.length) return [card('Deep analysis', h('p', { class: 'mute-t' }, 'Set a result (Win, Loss or BE) on your trades to see the analysis.'))];
  const clean = done.filter(t => !bad(t).length), broke = done.filter(t => bad(t).length);
  const psy = done.filter(t => bad(t).some(isPsy)), tech = done.filter(t => bad(t).some(c => !isPsy(c)));
  const ready = done.filter(t => t.checks.some(isPsy) && !bad(t).some(isPsy));
  const rules = new Map();
  done.forEach(t => bad(t).forEach(c => rules.set(c.id, { label: c.label, list: (rules.get(c.id) || { list: [] }).list.concat(t) })));
  const worst = [...rules.values()].sort((a, b) => sum(a.list) - sum(b.list));
  const tips = [];
  if (done.length < 20) tips.push('Only ' + done.length + ' closed trades. Treat these numbers as early signs, not proof.');
  if (clean.length && broke.length) tips.push('Clean trades average ' + rs(stat(clean).avg) + '. Rule-broken trades average ' + rs(stat(broke).avg) + '.');
  if (worst[0] && sum(worst[0].list) < 0) tips.push('Most costly break: ' + worst[0].label + ' (' + rs(sum(worst[0].list)) + ').');
  const recent = done.slice().sort((a, b) => b.ts - a.ts).slice(0, 20);
  const score = Math.round(recent.filter(t => !bad(t).length).length / recent.length * 100);
  return [
    card('Deep analysis', h('p', {}, h('b', {}, 'Discipline score: ' + score + '%'), ' (last ' + recent.length + ' closed trades)'),
      ...tips.map(x => h('p', { class: 'msg mute' }, x))),
    card('Rules kept vs broken', line('All rules kept', clean), line('Any rule broken', broke), line('Psychology ready', ready), line('Psychology broken', psy), line('Strategy rule broken', tech),
      h('p', { class: 'msg mute' }, 'Profit factor: kept ' + stat(clean).pf + ', broken ' + stat(broke).pf + '.')),
    card('Cost of each broken rule', ...(worst.length ? worst.map(r => line(r.label, r.list)) : [h('p', { class: 'mute-t' }, 'No broken rules yet.')])),
    card('By session', ...groups(done, t => t.sess).map(g => line(...g))),
    card('By day', ...groups(done, t => new Date(t.ts).toLocaleDateString('en', { weekday: 'long' })).map(g => line(...g))),
    card('By pair', ...groups(done, t => t.pair).map(g => line(...g))),
    card('By direction', ...groups(done, t => t.dir.toUpperCase()).map(g => line(...g)))
  ];
}
function cooloff() {
  const last = Math.max(0, ...S.trades.filter(t => t.res === 'loss').map(t => t.ts));
  const left = last + 864e5 - Date.now();
  if (!last || left <= 0) return null;
  return card('Cool-off after a loss', h('p', { class: 'amber-t' }, Math.ceil(left / 36e5) + ' hours left of your 24-hour break.'),
    h('p', { class: 'msg mute' }, 'Counted from the time the losing trade was logged.'));
}
const j = VIEWS.journal, d = VIEWS.today, c = VIEWS.check;
VIEWS.journal = () => [].concat(j(), analysis());
VIEWS.today = () => { const v = [].concat(d()); v.splice(1, 0, cooloff()); return v; };
VIEWS.check = () => [cooloff()].concat(c());
})();
window.TFX = { state: () => S, save, render, go, toast, exportCSV, clearSample, tab: () => tab,
  clearTrades: () => { S.trades = []; S.draft = null; save(); go('today'); },
  restore: o => { S = clean(o); S.cfg = Object.assign(fresh().cfg, o.cfg || {}); S.rv = 3; save(); syncSess(); go('today'); },
  resetAll: () => { S = fresh(); S.trades = []; save(); go('today'); } };
renderTop(); render(); setInterval(tickClock, 30000);
window.addEventListener('pagehide', save);
})();
