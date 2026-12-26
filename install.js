(() => {
const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
if (standalone || sessionStorage.getItem('tickfx-install-x')) return;
let ev = null;
const bar = document.createElement('div');
bar.style.cssText = 'position:fixed;left:0;right:0;top:env(safe-area-inset-top,0px);z-index:60;display:none;align-items:center;gap:10px;padding:8px 12px;background:var(--panel2);border-bottom:1px solid var(--lime-line);color:var(--fg);font:600 13px var(--f-body)';
bar.innerHTML = '<img src="icons/icon-192.png" alt="" width="32" height="32" style="border-radius:8px"><span style="flex:1;min-width:0"></span><button class="btn primary sm" type="button">Install</button><button class="btn sm" type="button" aria-label="Close" style="min-width:38px;padding:0">×</button>';
const txt = bar.querySelector('span'), [go, x] = bar.querySelectorAll('button');
const show = (t, canInstall) => { txt.textContent = t; go.style.display = canInstall ? '' : 'none'; bar.style.display = 'flex'; };
x.onclick = () => { bar.style.display = 'none'; sessionStorage.setItem('tickfx-install-x', '1'); };
go.onclick = async () => { if (!ev) return; ev.prompt(); await ev.userChoice; ev = null; bar.style.display = 'none'; };
document.body.append(bar);
addEventListener('beforeinstallprompt', e => { e.preventDefault(); ev = e; show('Install TickFx as an app', true); });
addEventListener('appinstalled', () => { bar.style.display = 'none'; });
if (/iphone|ipad|ipod/i.test(navigator.userAgent)) show('To install: tap Share, then Add to Home Screen', false);
})();
