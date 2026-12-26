(() => {
const cfg = window.FIREBASE_CONFIG;
if (!cfg || cfg.apiKey === 'PASTE_HERE') return;
const gate = document.createElement('div');
gate.style.cssText = 'position:fixed;inset:0;z-index:100;background:var(--bg);overflow:auto;display:flex;padding:24px';
document.body.append(gate);
if (!window.firebase) { gate.textContent = 'Connect to the internet and reopen TickFx.'; return; }
firebase.initializeApp(cfg);
const auth = firebase.auth(), db = firebase.firestore();
gate.innerHTML = `<form style="margin:auto;width:100%;max-width:360px;display:flex;flex-direction:column;gap:14px">
  <img src="icons/icon-192.png" alt="TickFx" width="72" height="72" style="align-self:center">
  <div class="field"><label for="au-e">Email</label><input class="input" id="au-e" name="email" type="email" autocomplete="username" required></div>
  <div class="field"><label for="au-p">Password</label><input class="input" id="au-p" name="password" type="password" autocomplete="current-password" minlength="6" required></div>
  <label style="display:flex;gap:8px;color:var(--mute)"><input type="checkbox" id="au-m"> Email me TickFx news and offers (optional)</label>
  <button class="btn primary" data-a="in">Sign in</button>
  <button class="btn" type="button" data-a="up">Create account</button>
  <button class="btn" type="button" data-a="google">Continue with Google</button>
  <button class="btn" type="button" data-a="check">I verified my email</button>
  <button class="btn sm" type="button" data-a="reset" style="align-self:center">Forgot password</button>
  <p id="au-msg" role="status" style="text-align:center;color:var(--amber);margin:0"></p>
</form>`;
const q = s => gate.querySelector(s), say = t => q('#au-msg').textContent = t;
const remember = () => { if (q('#au-m').checked) localStorage.setItem('tickfx-optin', '1'); };
async function enter(user) {
  if (!user || !user.emailVerified) { gate.style.display = 'flex'; return; }
  gate.style.display = 'none';
  try {
    await user.getIdToken(true);
    const ref = db.collection('users').doc(user.uid), snap = await ref.get();
    const yes = localStorage.getItem('tickfx-optin') === '1';
    if (!snap.exists) await ref.set({ email: user.email, marketingOptIn: yes, createdAt: firebase.firestore.FieldValue.serverTimestamp() });
    else if (yes) await ref.update({ marketingOptIn: true });
    localStorage.removeItem('tickfx-optin');
  } catch (e) { console.warn(e); }
}
auth.onAuthStateChanged(enter);
window.tfxAuth = {
  user: () => auth.currentUser,
  signOut: () => auth.signOut(),
  async remove() {
    const u = auth.currentUser; if (!u) return 'Sign in first.';
    if (Date.now() - Date.parse(u.metadata.lastSignInTime) > 240000) { await auth.signOut(); return 'For safety, sign in again, then delete.'; }
    await db.collection('users').doc(u.uid).delete(); await u.delete(); return 'Account deleted';
  }
};
async function run(a) {
  const email = q('#au-e').value.trim(), pass = q('#au-p').value;
  say('');
  try {
    if (a === 'google') { remember(); await auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()); }
    else if (a === 'check') {
      if (!auth.currentUser) return say('Sign in first.');
      await auth.currentUser.reload();
      if (auth.currentUser.emailVerified) enter(auth.currentUser); else say('Not verified yet. Check your inbox and spam.');
    }
    else if (a === 'reset') { if (!email) return say('Enter your email first.'); await auth.sendPasswordResetEmail(email); say('Reset link sent.'); }
    else {
      if (!q('form').reportValidity()) return;
      if (a === 'up') {
        remember();
        const c = await auth.createUserWithEmailAndPassword(email, pass);
        await c.user.sendEmailVerification(); say('Verification link sent. Open it, then tap “I verified my email”.');
      } else {
        const c = await auth.signInWithEmailAndPassword(email, pass);
        if (!c.user.emailVerified) { await c.user.sendEmailVerification(); say('Verify your email. A new link was sent.'); }
      }
    }
  } catch (e) { say(e.message.replace('Firebase: ', '')); }
}
q('form').addEventListener('submit', e => { e.preventDefault(); run('in'); });
gate.addEventListener('click', e => { const a = e.target.dataset.a; if (a && a !== 'in') run(a); });
})();
