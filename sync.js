// Sign-in and cross-device progress sync (Supabase).
// Flow: check config -> sign in (or reuse a saved sign-in) -> pull the server copy
// and merge it with this device -> start app.js. Every save in app.js then pushes
// the progress to the server a few seconds later. localStorage stays the working
// copy, so the app keeps working offline and syncs again when it can.
(function () {
  "use strict";

  var LS = {
    results: "toefl_itp_swe_10pkt_v1",
    session: "toefl_itp_swe_session_v1",
    missed: "toefl_itp_swe_missed_v1",
    prefs: "toefl_itp_swe_prefs_v1",
    stats: "toefl_itp_swe_stats_v1",     // per-question answer history (weak topic monitor)
    meta: "toefl_itp_swe_sync_meta_v1"   // { userId, changedAt, syncedAt }
  };
  var FIELDS = ["results", "missed", "session", "prefs", "stats"];
  var TABLE = "progress";
  var PUSH_DELAY = 3000;      // after a finished test, a setting or a review change
  var SESSION_DELAY = 20000;  // quiz autosave (every few seconds while answering)

  var cfg = window.SUPABASE_CONFIG || {};
  var client = null;
  var user = null;
  var pushTimer = null;
  var pushing = false;
  var pushAgain = false;
  var syncState = "local";   // local | synced | pending | offline | error
  var appStarted = false;

  // ---------- local storage helpers ----------
  function readLS(key) {
    try { var v = JSON.parse(localStorage.getItem(key)); return v == null ? null : v; } catch (e) { return null; }
  }
  function writeLS(key, value) {
    try {
      if (value == null) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(value));
    } catch (e) { /* storage full or blocked */ }
  }
  function localData() {
    var d = {};
    FIELDS.forEach(function (f) { d[f] = readLS(LS[f]); });
    return d;
  }
  function hasLocalProgress(d) {
    return !!((d.results && Object.keys(d.results).length) ||
              (d.missed && Object.keys(d.missed).length) || d.session);
  }
  function meta() { return readLS(LS.meta) || {}; }
  function setMeta(patch) {
    var m = meta();
    for (var k in patch) m[k] = patch[k];
    writeLS(LS.meta, m);
  }

  // Results: keep every test from both sides; when both have the same test,
  // keep the more recent attempt (ties keep the first argument).
  function mergeResults(a, b) {
    var out = {};
    var k;
    a = a || {}; b = b || {};
    for (k in b) out[k] = b[k];
    for (k in a) {
      if (!out[k] || String(a[k].date || "") >= String(out[k].date || "")) out[k] = a[k];
    }
    return out;
  }
  // Answer history: per question keep the copy with more answers (ties: the later one).
  function mergeStats(a, b) {
    var out = {}, k;
    a = a || {}; b = b || {};
    for (k in b) out[k] = b[k];
    for (k in a) {
      var x = a[k], y = out[k];
      if (!y || (x[0] + x[1]) > (y[0] + y[1]) || ((x[0] + x[1]) === (y[0] + y[1]) && x[2] >= y[2])) out[k] = x;
    }
    return Object.keys(out).length ? out : null;
  }
  function mergeMissed(a, b) {
    var out = {}, k;
    for (k in (b || {})) out[k] = true;
    for (k in (a || {})) out[k] = true;
    return out;
  }

  // ---------- UI: sign-in screen ----------
  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    for (var k in (attrs || {})) e.setAttribute(k, attrs[k]);
    if (html != null) e.innerHTML = html;
    return e;
  }

  var authBox = null;
  var mode = "signin";   // signin | signup | forgot | newpass

  function buildAuthScreen() {
    if (authBox) return;
    authBox = el("div", { id: "auth-screen", class: "auth-screen" });
    authBox.innerHTML =
      '<form id="auth-form" class="auth-card" novalidate>' +
        '<div class="auth-brand"><span class="badge">TOEFL ITP®</span><span class="auth-app">Practice Tests</span></div>' +
        '<h1 id="auth-title" class="auth-title">Sign in</h1>' +
        '<p id="auth-sub" class="auth-sub">Sign in to keep your progress on all your devices.</p>' +
        '<label class="auth-field" id="auth-email-wrap"><span>Email</span>' +
          '<input id="auth-email" type="email" autocomplete="username" inputmode="email" required /></label>' +
        '<label class="auth-field" id="auth-pass-wrap"><span id="auth-pass-label">Password</span>' +
          '<span class="auth-pass-row"><input id="auth-pass" type="password" autocomplete="current-password" minlength="6" required />' +
          '<button type="button" id="auth-show" class="auth-show" aria-label="Show password">Show</button></span></label>' +
        '<p id="auth-msg" class="auth-msg" role="alert" hidden></p>' +
        '<button type="submit" id="auth-submit" class="btn btn-primary auth-submit">Sign in</button>' +
        '<div class="auth-links">' +
          '<button type="button" id="auth-forgot" class="auth-link">Forgot password?</button>' +
          '<button type="button" id="auth-switch" class="auth-link">Create an account</button>' +
        '</div>' +
        '<button type="button" id="auth-resend" class="auth-link auth-resend" hidden>Resend confirmation email</button>' +
      '</form>';
    document.body.appendChild(authBox);

    document.getElementById("auth-form").addEventListener("submit", onSubmit);
    document.getElementById("auth-switch").addEventListener("click", function () {
      setMode(mode === "signin" ? "signup" : "signin");
    });
    document.getElementById("auth-forgot").addEventListener("click", function () {
      setMode(mode === "forgot" ? "signin" : "forgot");
    });
    document.getElementById("auth-resend").addEventListener("click", resendConfirm);
    document.getElementById("auth-show").addEventListener("click", function () {
      var p = document.getElementById("auth-pass");
      var show = p.type === "password";
      p.type = show ? "text" : "password";
      this.textContent = show ? "Hide" : "Show";
      this.setAttribute("aria-label", show ? "Hide password" : "Show password");
    });
  }

  function setMode(m) {
    mode = m;
    var t = { signin: "Sign in", signup: "Create an account", forgot: "Reset your password", newpass: "Set a new password" };
    var sub = {
      signin: "Sign in to keep your progress on all your devices.",
      signup: "Use your email and a password of at least 6 characters.",
      forgot: "We'll email you a link to set a new password.",
      newpass: "Choose a new password of at least 6 characters."
    };
    var btn = { signin: "Sign in", signup: "Create account", forgot: "Send reset link", newpass: "Save password" };
    document.getElementById("auth-title").textContent = t[m];
    document.getElementById("auth-sub").textContent = sub[m];
    document.getElementById("auth-submit").textContent = btn[m];
    document.getElementById("auth-email-wrap").hidden = m === "newpass";
    document.getElementById("auth-pass-wrap").hidden = m === "forgot";
    document.getElementById("auth-pass-label").textContent = m === "newpass" ? "New password" : "Password";
    document.getElementById("auth-pass").setAttribute("autocomplete", m === "signin" ? "current-password" : "new-password");
    document.getElementById("auth-switch").textContent = m === "signin" ? "Create an account" : "Back to sign in";
    document.getElementById("auth-switch").hidden = m === "newpass";
    document.getElementById("auth-forgot").hidden = m !== "signin";
    document.getElementById("auth-resend").hidden = true;
    msg("");
  }

  function msg(text, ok) {
    var m = document.getElementById("auth-msg");
    if (!m) return;
    m.textContent = text || "";
    m.hidden = !text;
    m.className = "auth-msg" + (ok ? " ok" : "");
  }

  function busy(on) {
    var b = document.getElementById("auth-submit");
    if (b) { b.disabled = on; b.classList.toggle("loading", on); }
  }

  function friendly(err) {
    var t = (err && (err.message || err.error_description)) || String(err || "");
    if (/invalid login credentials/i.test(t)) return "Wrong email or password.";
    if (/email not confirmed/i.test(t)) return "Please confirm your email first. Tap the link in the email we sent, or resend it below.";
    if (/already registered|already exists/i.test(t)) return "This email already has an account. Sign in instead.";
    if (/password should be at least|weak password/i.test(t)) return "Use a password of at least 6 characters.";
    if (/rate limit|too many/i.test(t)) return "Too many tries. Please wait a minute and try again.";
    if (/fetch|network|failed to fetch/i.test(t)) return "Can't reach the server. Check your connection and try again.";
    return t || "Something went wrong. Please try again.";
  }

  async function resendConfirm() {
    var email = (document.getElementById("auth-email").value || "").trim();
    if (!/^\S+@\S+\.\S+$/.test(email)) { msg("Enter your email first, then tap Resend."); return; }
    try {
      var r = await client.auth.resend({ type: "signup", email: email, options: { emailRedirectTo: location.origin + location.pathname } });
      if (r.error) throw r.error;
      msg("A new confirmation link is on its way. Open the newest email and tap its link.", true);
    } catch (err) { msg(friendly(err)); }
  }

  async function onSubmit(e) {
    e.preventDefault();
    var email = (document.getElementById("auth-email").value || "").trim();
    var pass = document.getElementById("auth-pass").value || "";
    if (mode !== "newpass" && !/^\S+@\S+\.\S+$/.test(email)) { msg("Enter a valid email."); return; }
    if (mode !== "forgot" && pass.length < 6) { msg("Use a password of at least 6 characters."); return; }
    msg(""); busy(true);
    try {
      var redirect = location.origin + location.pathname;
      if (mode === "signin") {
        var r = await client.auth.signInWithPassword({ email: email, password: pass });
        if (r.error) throw r.error;
        await afterSignIn(r.data.user);
      } else if (mode === "signup") {
        var s = await client.auth.signUp({ email: email, password: pass, options: { emailRedirectTo: redirect } });
        if (s.error) throw s.error;
        if (s.data.session) await afterSignIn(s.data.user);
        else {
          setMode("signin");
          document.getElementById("auth-email").value = email;
          msg("Account created. Check your inbox and tap the link to confirm, then sign in here.", true);
        }
      } else if (mode === "forgot") {
        var f = await client.auth.resetPasswordForEmail(email, { redirectTo: redirect });
        if (f.error) throw f.error;
        msg("If that email has an account, a reset link is on its way.", true);
      } else if (mode === "newpass") {
        var u = await client.auth.updateUser({ password: pass });
        if (u.error) throw u.error;
        document.getElementById("auth-pass").value = "";
        await afterSignIn(u.data.user);
      }
    } catch (err) {
      msg(friendly(err));
      if (/email not confirmed/i.test((err && err.message) || "")) document.getElementById("auth-resend").hidden = false;
    } finally {
      busy(false);
      if (mode !== "newpass") document.getElementById("auth-pass").value = "";
    }
  }

  function hideAuth() { if (authBox) authBox.hidden = true; document.body.classList.remove("auth-open"); }
  function showAuth(m) {
    buildAuthScreen();
    setMode(m || "signin");
    authBox.hidden = false;
    document.body.classList.add("auth-open");
    var first = document.getElementById(m === "newpass" ? "auth-pass" : "auth-email");
    if (first && first.focus) setTimeout(function () { first.focus(); }, 50);
  }

  // ---------- UI: account button in the header ----------
  function addAccountButton() {
    var tools = document.querySelector(".header-tools");
    if (!tools || document.getElementById("account-btn")) return;
    var b = el("button", { type: "button", id: "account-btn", class: "icon-btn account-btn", "aria-label": "Account", title: "Account" },
      '<span aria-hidden="true">👤</span><span id="sync-dot" class="sync-dot" aria-hidden="true"></span>');
    tools.appendChild(b);
    b.addEventListener("click", openAccount);
    paintSync();
  }

  function syncText() {
    return {
      synced: "Your progress is saved to your account and syncs across devices.",
      pending: "Saving your latest progress to your account…",
      offline: "You're offline. Progress is saved on this device and will sync when you're back online.",
      error: "Couldn't save to your account just now. Progress is safe on this device; I'll try again.",
      local: "Progress is saved on this device."
    }[syncState];
  }

  function paintSync() {
    var d = document.getElementById("sync-dot");
    if (d) d.setAttribute("data-state", syncState);
    var b = document.getElementById("account-btn");
    if (b) b.title = "Account · " + ({ synced: "Synced", pending: "Saving…", offline: "Offline", error: "Not synced", local: "This device" }[syncState]);
  }

  async function openAccount() {
    if (typeof window.ask !== "function") return;
    var ok = await window.ask({
      title: user && user.email ? "Signed in as " + user.email : "Account",
      body: syncText(),
      ok: "Sign out", cancel: "Close"
    });
    if (ok) signOut();
  }

  async function signOut() {
    try { await flushPush(); } catch (e) {}
    try { await client.auth.signOut(); } catch (e) {}
    // Clear this account's progress from the device; display settings stay.
    writeLS(LS.results, null); writeLS(LS.missed, null); writeLS(LS.session, null); writeLS(LS.stats, null); writeLS(LS.meta, null);
    location.reload();
  }

  // ---------- sync ----------
  function setSync(s) { syncState = s; paintSync(); }

  async function fetchRow() {
    var r = await client.from(TABLE).select("data, updated_at").eq("user_id", user.id).maybeSingle();
    if (r.error) throw r.error;
    return r.data;   // null when this account has nothing saved yet
  }

  async function writeRow(data) {
    var now = new Date().toISOString();
    var r = await client.from(TABLE).upsert({ user_id: user.id, data: data, updated_at: now }, { onConflict: "user_id" });
    if (r.error) throw r.error;
    return now;
  }

  // Bring the server copy and this device together before the app starts.
  async function pull() {
    var m = meta();
    var local = localData();
    var mine = m.userId === user.id;              // local data already belongs to this account
    var firstOnDevice = !m.userId;                // progress made before sign-in existed: move it over
    var useLocal = mine || firstOnDevice;
    var row = await fetchRow();
    var server = (row && row.data) || null;
    var merged;

    if (!server) {
      merged = useLocal ? local : { results: null, missed: null, session: null, prefs: local.prefs, stats: null };
    } else if (mine) {
      // Same account on this device: newer side wins, results are always merged.
      var localNewer = m.changedAt && (!row.updated_at || m.changedAt > row.updated_at) && m.changedAt !== m.syncedAt;
      var base = localNewer ? local : server;
      merged = {
        results: mergeResults(localNewer ? local.results : server.results, localNewer ? server.results : local.results),
        missed: base.missed || null,
        session: base.session || null,
        prefs: base.prefs || local.prefs || null,
        stats: mergeStats(local.stats, server.stats)
      };
    } else if (firstOnDevice && hasLocalProgress(local)) {
      // First sign-in on a device that already had progress: combine both.
      merged = {
        results: mergeResults(server.results, local.results),
        missed: mergeMissed(server.missed, local.missed),
        session: server.session || local.session || null,
        prefs: server.prefs || local.prefs || null,
        stats: mergeStats(local.stats, server.stats)
      };
    } else {
      // Another account used this device before, or nothing local: take the server copy.
      merged = { results: server.results || null, missed: server.missed || null, session: server.session || null, prefs: server.prefs || local.prefs || null, stats: server.stats || null };
    }

    FIELDS.forEach(function (f) { writeLS(LS[f], merged[f] == null ? null : merged[f]); });
    var needPush = !server || JSON.stringify(server) !== JSON.stringify(merged);
    if (needPush) {
      var at = await writeRow(merged);
      setMeta({ userId: user.id, changedAt: at, syncedAt: at });
    } else {
      setMeta({ userId: user.id, changedAt: row.updated_at, syncedAt: row.updated_at });
    }
    setSync("synced");
  }

  async function push() {
    if (!user || !client) return;
    if (pushing) { pushAgain = true; return; }
    pushing = true;
    try {
      if (navigator.onLine === false) { setSync("offline"); return; }
      setSync("pending");
      var local = localData();
      var row = await fetchRow();
      // Another device may have finished a test meanwhile: keep its scores too.
      if (row && row.data && row.data.results) local.results = mergeResults(local.results, row.data.results);
      if (row && row.data && row.data.stats) local.stats = mergeStats(local.stats, row.data.stats);
      var at = await writeRow(local);
      setMeta({ userId: user.id, syncedAt: at, changedAt: at });
      setSync("synced");
    } catch (e) {
      setSync(navigator.onLine === false ? "offline" : "error");
      console.warn("Progress sync failed:", e);
      schedulePush(30000);
    } finally {
      pushing = false;
      if (pushAgain) { pushAgain = false; schedulePush(PUSH_DELAY); }
    }
  }

  // Push a few seconds after a change. The quiz autosaves every few seconds, so
  // session-only saves wait longer, and a pending push is never pushed back.
  var pushDue = 0;
  function schedulePush(delay) {
    delay = delay || PUSH_DELAY;
    var due = Date.now() + delay;
    if (pushTimer && pushDue <= due) return;
    clearTimeout(pushTimer);
    pushDue = due;
    pushTimer = setTimeout(function () { pushTimer = null; push(); }, delay);
  }
  async function flushPush() {
    if (!pushTimer && syncState === "synced") return;
    clearTimeout(pushTimer); pushTimer = null; pushDue = 0;
    await push();
  }

  // Called by app.js save() whenever progress changes on this device.
  window.ProgressSync = {
    changed: function (key) {
      if (!user) return;
      if (key === LS.meta) return;
      setMeta({ changedAt: new Date().toISOString() });
      if (syncState === "synced") setSync("pending");
      schedulePush(key === LS.session ? SESSION_DELAY : PUSH_DELAY);
    },
    flush: flushPush,
    status: function () { return syncState; }
  };

  window.addEventListener("online", function () { if (user && syncState !== "synced") push(); });
  window.addEventListener("offline", function () { if (user) setSync("offline"); });
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden" && user && pushTimer) { clearTimeout(pushTimer); pushTimer = null; pushDue = 0; push(); }
  });

  // ---------- start ----------
  function startApp() {
    if (appStarted) return;
    appStarted = true;
    hideAuth();
    var s = document.createElement("script");
    s.src = "app.js";
    s.onload = function () { if (user) addAccountButton(); };
    document.body.appendChild(s);
  }

  async function afterSignIn(u) {
    user = u;
    try {
      await pull();
    } catch (e) {
      console.warn("Couldn't load progress from the server:", e);
      setSync(navigator.onLine === false ? "offline" : "error");
      var bad = e && (e.code === "42P01" || e.code === "PGRST205" || /relation|schema cache/i.test(e.message || ""));
      if (bad) console.warn("The progress table is missing in Supabase. Run supabase-setup.sql in the SQL Editor.");
      // A different account than the one whose progress is on this device: don't mix them.
      var m = meta();
      if (m.userId && m.userId !== user.id) {
        writeLS(LS.results, null); writeLS(LS.missed, null); writeLS(LS.session, null); writeLS(LS.stats, null);
        setMeta({ userId: user.id, changedAt: null, syncedAt: null });
      }
    }
    startApp();
  }

  async function boot() {
    if (!cfg.url || !cfg.anonKey || !window.supabase || !window.supabase.createClient) {
      startApp();   // no server set up: the app works on this device only
      return;
    }
    client = window.supabase.createClient(cfg.url, cfg.anonKey, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: "toefl_itp_swe_auth_v1" }
    });
    var linkError = null;
    var hp = new URLSearchParams((location.hash || "").replace(/^#/, "") + "&" + (location.search || "").replace(/^\?/, ""));
    if (hp.get("error") || hp.get("error_code")) {
      var code = hp.get("error_code") || "";
      linkError = code === "otp_expired"
        ? "That email link has expired or was already used. Sign in to get a new one, or tap Forgot password?"
        : (hp.get("error_description") || "That email link didn't work.").replace(/\+/g, " ");
      try { history.replaceState(null, "", location.pathname); } catch (e) {}
    }
    var recovering = /type=recovery/.test(location.hash + location.search);
    client.auth.onAuthStateChange(function (event) {
      if (event === "PASSWORD_RECOVERY") { recovering = true; showAuth("newpass"); }
    });
    var res = await client.auth.getSession();
    var session = res && res.data && res.data.session;
    if (recovering && session) { showAuth("newpass"); return; }
    if (session && session.user) {
      await afterSignIn(session.user);
    } else {
      showAuth("signin");
      if (linkError) msg(linkError);
    }
  }

  boot().catch(function (e) {
    console.error(e);
    // If something unexpected breaks sign-in, still show the sign-in screen.
    showAuth("signin");
  });
})();
