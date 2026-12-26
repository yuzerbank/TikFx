(() => {
  let m = null; try { m = localStorage.getItem('tickfx.theme'); } catch (e) {}
  const mq = matchMedia('(prefers-color-scheme: light)'), subs = [];
  const eff = () => (m === 'day' || m === 'night' ? m : (mq.matches ? 'day' : 'night'));
  const apply = () => {
    const d = eff(); document.documentElement.dataset.theme = d;
    const t = document.querySelector('meta[name=theme-color]'); if (t) t.content = d === 'day' ? '#f4f5f1' : '#050505';
    subs.forEach(f => f(d));
  };
  window.tfxTheme = { get: eff, on: f => { subs.push(f); f(eff()); },
    toggle: () => { m = eff() === 'day' ? 'night' : 'day'; try { localStorage.setItem('tickfx.theme', m); } catch (e) {} apply(); } };
  apply(); mq.addEventListener('change', () => { if (m !== 'day' && m !== 'night') apply(); });
})();
