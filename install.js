(() => {
const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
window.tfxInstall = { standalone: !!standalone, ev: null, ios: /iphone|ipad|ipod/i.test(navigator.userAgent) };
addEventListener('beforeinstallprompt', e => { e.preventDefault(); window.tfxInstall.ev = e; if (bar && !dismissed) show('Install TickFx as an app', true); });
addEventListener('appinstalled', () => { window.tfxInstall.ev = null; if (bar) bar.style.display = 'none'; });
const dismissed = !!sessionStorage.getItem('tickfx-install-x');
let bar = null, txt, go;
if (standalone || dismissed) return;
bar = document.createElement('div');
bar.style.cssText = 'position:fixed;left:0;right:0;top:env(safe-area-inset-top,0px);z-index:60;display:none;align-items:center;gap:10px;padding:8px 12px;background:var(--panel2);border-bottom:1px solid var(--lime-line);color:var(--fg);font:600 13px var(--f-body)';
bar.innerHTML = '<img src="icons/icon-192.png" alt="" width="32" height="32" style="border-radius:8px"><span style="flex:1;min-width:0"></span><button class="btn primary sm" type="button">Install</button><button class="btn sm" type="button" aria-label="Close" style="min-width:38px;padding:0">×</button>';
txt = bar.querySelector('span'); const [b1, x] = bar.querySelectorAll('button'); go = b1;
const show = (t, can) => { txt.textContent = t; go.style.display = can ? '' : 'none'; bar.style.display = 'flex'; };
x.onclick = () => { bar.style.display = 'none'; sessionStorage.setItem('tickfx-install-x', '1'); };
go.onclick = async () => { const e = window.tfxInstall.ev; if (!e) return; e.prompt(); await e.userChoice; window.tfxInstall.ev = null; bar.style.display = 'none'; };
document.body.append(bar);
if (window.tfxInstall.ev) show('Install TickFx as an app', true);
else if (window.tfxInstall.ios) show('To install: tap Share, then Add to Home Screen', false);
})();
