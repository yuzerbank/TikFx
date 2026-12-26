(() => {
  let m = 'night'; try { m = localStorage.getItem('tickfx.theme') || 'night'; } catch (e) {}
  const apply = () => {
    const day = m === 'day' || (m === 'auto' && matchMedia('(prefers-color-scheme: light)').matches);
    document.documentElement.dataset.theme = day ? 'day' : 'night';
    const t = document.querySelector('meta[name=theme-color]'); if (t) t.content = day ? '#f4f5f1' : '#050505';
  };
  window.tfxTheme = { get: () => m, set: v => { m = v; try { localStorage.setItem('tickfx.theme', v); } catch (e) {} apply(); } };
  apply(); matchMedia('(prefers-color-scheme: light)').addEventListener('change', apply);
})();
