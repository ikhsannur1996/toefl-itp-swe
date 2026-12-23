// TOEFL ITP Section 2 (Structure & Written Expression) practice app.
// Everything runs in the browser; progress is kept in localStorage and, when signed in, synced by sync.js.

// Section 2 score conversion, ITP Level 1 scale 31–68. Each official ETS form differs slightly,
// so this is an estimate. The table rises steadily (no two raw scores share a score above the floor).
const itpScoreTable = {
  40: 68, 39: 67, 38: 65, 37: 63, 36: 61, 35: 60, 34: 58, 33: 57, 32: 56, 31: 55,
  30: 54, 29: 53, 28: 52, 27: 51, 26: 50, 25: 49, 24: 48, 23: 47, 22: 46, 21: 45,
  20: 44, 19: 43, 18: 42, 17: 41, 16: 40, 15: 39, 14: 38, 13: 37, 12: 36, 11: 35,
  10: 34, 9: 33, 8: 32, 7: 31, 6: 31, 5: 31, 4: 31, 3: 31, 2: 31, 1: 31, 0: 31
};
// Section 1 (Listening, 50 questions, 31–68) and Section 3 (Reading, 50 questions, 31–67): estimates too.
const listeningScoreTable = [31,31,31,31,31,31,31,31,32,32,33,35,37,37,38,41,41,42,43,44,45,45,46,47,47,48,48,49,49,50,51,51,52,52,53,54,54,55,56,57,57,58,59,60,61,62,63,65,66,67,68];
const readingScoreTable = [31,31,31,31,31,31,31,31,31,31,31,31,31,32,34,35,36,37,38,39,40,41,42,43,43,44,45,46,46,47,48,48,49,50,51,52,52,53,54,54,55,56,57,58,59,60,61,63,65,66,67];
const LETTERS = ["A", "B", "C", "D"];
const PART_A = "Part A: Structure";
const KEYS = {
  results: "toefl_itp_swe_10pkt_v1",   // kept from earlier versions so past scores stay
  session: "toefl_itp_swe_session_v1",
  missed: "toefl_itp_swe_missed_v1",
  prefs: "toefl_itp_swe_prefs_v1",
  stats: "toefl_itp_swe_stats_v1"      // { [questionId]: [right, wrong, lastTime, lastOk] }
};
const FONT_NAMES = ["Normal", "Large", "Larger"];

const $ = id => document.getElementById(id);
const pad2 = n => String(n).padStart(2, "0");
const fmtTime = s => `${pad2(Math.floor(Math.max(0, s) / 60))}:${pad2(Math.max(0, s) % 60)}`;
const pkgTitle = pkg => String(pkg.name).replace(/^(Test|Tenses|Listening|Reading)\s+\d+\s*[—–-]\s*/, "");
const pkgLabel = pkg => pkg.label || `Test ${pad2(pkg.id)}`;
const isStructure = q => q.part === PART_A;
const isListening = q => q.section === "listening";
const isReading = q => q.section === "reading";
const isLR = q => !!q.section;
const stripTopic = t => String(t).replace(/^(Tenses|Listening|Reading): /, "");

function load(key, fallback) {
  try { const v = JSON.parse(localStorage.getItem(key)); return v == null ? fallback : v; } catch (e) { return fallback; }
}
function save(key, value) {
  try { if (value == null) localStorage.removeItem(key); else localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage full or blocked */ }
  if (window.ProgressSync) window.ProgressSync.changed(key);   // sync.js pushes it to the account
}

const LR_Q = typeof lrQuestions !== "undefined" ? lrQuestions : [];
const LR_GROUPS = typeof lrGroups !== "undefined" ? lrGroups : {};
const LR_PASSAGES = typeof lrPassages !== "undefined" ? lrPassages : {};
const ALL_Q = masterQuestions.concat(LR_Q);
const questionMap = new Map(ALL_Q.map(q => [q.id, q]));
const Q_ORDER = new Map(ALL_Q.map((q, i) => [q.id, i]));
const TENSE_PKGS = typeof tensesPackages !== "undefined" ? tensesPackages : [];
const LIS_PKGS = typeof listeningPackages !== "undefined" ? listeningPackages : [];
const READ_PKGS = typeof readingPackages !== "undefined" ? readingPackages : [];
const GROUPS = { general: testPackages, tenses: TENSE_PKGS, listening: LIS_PKGS, reading: READ_PKGS };
const ALL_PKGS = testPackages.concat(TENSE_PKGS, LIS_PKGS, READ_PKGS);
const PKG_TOTAL = ALL_PKGS.length;
const groupOf = id => Object.values(GROUPS).find(g => g.some(p => p.id === id)) || testPackages;
const UNIQUE_TOTAL = ALL_Q.length;

let results = load(KEYS.results, {});     // { [testId]: { scaled, correctCount, total, s, w, date } }
let missed = load(KEYS.missed, {});       // { [questionId]: true } questions answered wrong last time
let stats = load(KEYS.stats, null);      // per-question history, used by the weak topic monitor
if (!stats) {
  // First run with this version: start from the review list (each missed question = 1 wrong answer).
  stats = {};
  Object.keys(missed).forEach(id => { stats[id] = [0, 1, 0, 0]; });
  if (Object.keys(stats).length) save(KEYS.stats, stats);
}
let prefs = Object.assign({ theme: null, font: 0, mode: "practice", shuffle: false, group: "general", rate: 1 }, load(KEYS.prefs, {}));

// ---- Current session ----
let S = null;              // { kind, packageId, label, ids, answers, flags, index, mode, remaining, elapsed }
let activeQuestions = [];
let tickTimer = null;
let ticks = 0;
let reviewFilter = "all";
let lastResult = null;

// ===================== Preferences: theme, text size =====================
function applyPrefs() {
  const root = document.documentElement;
  const dark = prefs.theme ? prefs.theme === "dark"
    : !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  root.setAttribute("data-theme", dark ? "dark" : "light");
  root.setAttribute("data-font", String(prefs.font || 0));
  const tb = $("theme-btn");
  tb.innerHTML = `<span aria-hidden="true">${dark ? "☀️" : "🌙"}</span>`;
  tb.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  tb.title = dark ? "Light mode" : "Dark mode";
  const fb = $("font-btn");
  fb.setAttribute("aria-label", `Text size: ${FONT_NAMES[prefs.font || 0]}`);
  fb.title = `Text size: ${FONT_NAMES[prefs.font || 0]}`;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", dark ? "#0b1220" : "#1e40af");
}
function savePrefs() { save(KEYS.prefs, prefs); }

$("theme-btn").addEventListener("click", () => {
  const dark = document.documentElement.getAttribute("data-theme") === "dark";
  prefs.theme = dark ? "light" : "dark";
  savePrefs(); applyPrefs();
});
$("font-btn").addEventListener("click", () => {
  prefs.font = ((prefs.font || 0) + 1) % FONT_NAMES.length;
  savePrefs(); applyPrefs();
  toast(`Text size: ${FONT_NAMES[prefs.font]}`);
});

// ===================== Small UI helpers =====================
let toastTimer = null;
function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, 2600);
}

let modalResolve = null;
function ask({ title, body, ok = "OK", cancel = "Cancel", danger = false, hideCancel = false }) {
  return new Promise(resolve => {
    if (modalResolve) modalResolve(false);
    modalResolve = resolve;
    $("modal-title").textContent = title;
    $("modal-body").textContent = body || "";
    const okBtn = $("modal-ok"), cancelBtn = $("modal-cancel");
    okBtn.textContent = ok;
    okBtn.className = `btn ${danger ? "btn-danger" : "btn-primary"}`;
    cancelBtn.textContent = cancel;
    cancelBtn.hidden = hideCancel;
    $("modal").hidden = false;
    if (typeof okBtn.focus === "function") okBtn.focus();
  });
}
function closeModal(answer) {
  $("modal").hidden = true;
  const r = modalResolve; modalResolve = null;
  if (r) r(answer);
}
$("modal-ok").addEventListener("click", () => closeModal(true));
$("modal-cancel").addEventListener("click", () => closeModal(false));
$("modal").addEventListener("click", e => { if (e.target === $("modal")) closeModal(false); });

function show(screen) {
  $("home-screen").hidden = screen !== "home";
  $("quiz-screen").hidden = screen !== "quiz";
  $("result-screen").hidden = screen !== "result";
  $("weak-screen").hidden = screen !== "weak";
  document.body.setAttribute("data-screen", screen);
  if (typeof window.scrollTo === "function") window.scrollTo(0, 0);
}

// ===================== Home =====================
let testFilter = "all";

function sessionAnswered(sess) { return sess ? Object.keys(sess.answers || {}).length : 0; }

function testStatus(pkg) {
  const saved = load(KEYS.session, null);
  if (saved && saved.kind === "test" && saved.packageId === pkg.id) return { state: "progress", saved };
  if (results[pkg.id]) return { state: "done", rec: results[pkg.id] };
  return { state: "new" };
}

function renderHome() {
  const saved = load(KEYS.session, null);

  // Continue card
  const cc = $("continue-card");
  if (saved && Array.isArray(saved.ids) && saved.ids.length) {
    cc.hidden = false;
    $("continue-title").textContent = saved.title ? `${saved.label} · ${saved.title}` : saved.label;
    const n = saved.ids.length, answered = sessionAnswered(saved);
    $("continue-meta").textContent = `Question ${saved.index + 1} of ${n} · ${answered} answered${saved.mode === "exam" ? ` · ${fmtTime(saved.remaining)} left` : ""}`;
    $("continue-bar-fill").style.width = `${Math.round((answered / n) * 100)}%`;
  } else {
    cc.hidden = true;
  }

  // Stats
  const done = ALL_PKGS.filter(p => results[p.id]);
  $("stat-done").textContent = `${done.length} / ${PKG_TOTAL}`;
  $("stat-avg").textContent = done.length ? Math.round(done.reduce((s, p) => s + results[p.id].scaled, 0) / done.length) : "–";
  const missedIds = Object.keys(missed).filter(id => questionMap.has(id));
  $("stat-review").textContent = missedIds.length;

  // Mode
  document.querySelectorAll(".mode-btn").forEach(b => b.setAttribute("aria-checked", String(b.dataset.mode === prefs.mode)));
  $("shuffle-toggle").checked = !!prefs.shuffle;

  renderTestGrid();
  renderWeakTopics(missedIds);
}

function makeTestCard(pkg, st) {
  const card = document.createElement("button");
  card.type = "button";
  card.className = `test-card is-${st.state}`;
  let badge;
  if (st.state === "done") badge = `<span class="t-badge good" title="Latest score">${st.rec.scaled}</span>`;
  else if (st.state === "progress") badge = `<span class="t-badge warn" title="Answered so far">${sessionAnswered(st.saved)}/${st.saved.ids.length}</span>`;
  else badge = `<span class="t-badge">New</span>`;
  card.innerHTML = `<span class="t-top"><span class="t-num">${pkgLabel(pkg)}</span>${badge}</span><span class="t-name">${pkgTitle(pkg)}</span>`;
  card.setAttribute("aria-label", `${pkgLabel(pkg)}, ${pkgTitle(pkg)}, ${st.state === "done" ? `latest score ${st.rec.scaled}` : st.state === "progress" ? "in progress" : "not started"}`);
  card.addEventListener("click", () => openTest(pkg.id));
  return card;
}

const currentGroup = () => (GROUPS[prefs.group] && GROUPS[prefs.group].length ? prefs.group : "general");
const groupPkgs = () => GROUPS[currentGroup()];
const GROUP_NOTES = {
  tenses: "Every question in these sets tests a verb tense, in both Structure and Written Expression.",
  listening: "Section 1: 50 questions in Part A (short conversations), Part B (longer conversations) and Part C (talks). Use headphones.",
  reading: "Section 3: 5 passages with 10 questions each."
};
const MODE_NOTES = {
  general: "25 minutes, score on the 31–68 scale", tenses: "25 minutes, score on the 31–68 scale",
  listening: "Each recording plays once, score on the 31–68 scale", reading: "55 minutes, score on the 31–67 scale"
};

function renderTestGrid() {
  const grid = $("test-grid");
  grid.innerHTML = "";
  const group = currentGroup();
  document.querySelectorAll(".seg-btn[data-group]").forEach(b => {
    const on = b.dataset.group === group;
    b.classList.toggle("active", on); b.setAttribute("aria-pressed", String(on));
  });
  document.querySelectorAll(".seg-btn[data-group]").forEach(b => { b.hidden = !(GROUPS[b.dataset.group] || []).length; });
  const seg = document.querySelector(".seg");
  if (seg) seg.hidden = ALL_PKGS.length === testPackages.length;
  $("group-note").hidden = !GROUP_NOTES[group];
  $("group-note").textContent = GROUP_NOTES[group] || "";
  const examNote = document.querySelector('.mode-btn[data-mode="exam"] span');
  if (examNote) examNote.textContent = MODE_NOTES[group] || MODE_NOTES.general;
  const tb = $("tenses-all-btn");
  tb.hidden = group !== "tenses";
  tb.textContent = `Practice all tenses questions (${TENSE_PKGS.reduce((s, p) => s + p.questionIds.length, 0)})`;
  let shown = 0;
  groupPkgs().forEach(pkg => {
    const st = testStatus(pkg);
    if (testFilter !== "all" && st.state !== testFilter) return;
    shown++;
    grid.appendChild(makeTestCard(pkg, st));
  });
  $("test-empty").hidden = shown > 0;
  const showAll = $("show-all-btn");
  showAll.hidden = !(group === "general" && testFilter === "all" && shown > 8);
  showAll.textContent = grid.classList.contains("collapsed") ? "Show all tests" : "Show fewer tests";
}

function renderWeakTopics(missedIds) {
  const top = topicStats().filter(t => t.wrong > 0).sort(byWeakness).slice(0, 3);
  const list = $("weak-list");
  list.innerHTML = "";
  if (!top.length) {
    list.innerHTML = `<p class="empty-note">Finish a test and the topics you miss most will show up here.</p>`;
  } else {
    top.forEach(t => {
      const row = document.createElement("button");
      row.type = "button";
      row.className = "weak-row";
      row.innerHTML = `<span>${escHtml(t.topic.replace(/^(Tenses|Listening|Reading): /, "$1 · "))}</span><span class="weak-count">${t.acc}% · ${t.wrong} wrong</span>`;
      row.title = `Practise ${t.topic}`;
      row.addEventListener("click", () => startWeakPractice(t.topic));
      list.appendChild(row);
    });
  }
  const mb = $("missed-btn");
  mb.hidden = missedIds.length === 0;
  mb.textContent = `Practice my missed questions (${missedIds.length})`;
}

// ===================== Weak topic monitor =====================
const TENSE_PREFIX_W = "Tenses: ";
let TOPIC_INFO = null;   // topic -> { ids, parts:Set }
function topicInfo() {
  if (TOPIC_INFO) return TOPIC_INFO;
  TOPIC_INFO = {};
  ALL_Q.forEach(q => {
    const t = TOPIC_INFO[q.topic] || (TOPIC_INFO[q.topic] = { ids: [], s: 0, w: 0, l: 0, r: 0 });
    t.ids.push(q.id);
    if (isListening(q)) t.l++; else if (isReading(q)) t.r++; else if (isStructure(q)) t.s++; else t.w++;
  });
  return TOPIC_INFO;
}
function topicStats() {
  const info = topicInfo();
  return Object.keys(info).map(topic => {
    const ids = info[topic].ids;
    let right = 0, wrong = 0, tried = 0, last = 0;
    const recent = [];
    ids.forEach(id => {
      const st = stats[id];
      if (!st) return;
      right += st[0]; wrong += st[1]; tried++;
      if (st[2] > last) last = st[2];
      recent.push([st[2], st[3]]);
    });
    const attempts = right + wrong;
    const acc = attempts ? Math.round((right / attempts) * 100) : 0;
    let status = "new";
    if (attempts) status = attempts < 3 ? "few" : acc < 60 ? "weak" : acc < 80 ? "improving" : "strong";
    recent.sort((a, b) => a[0] - b[0]);
    return {
      topic, ids, right, wrong, attempts, tried, acc, status, last,
      recent: recent.slice(-5).map(r => r[1]),
      tense: topic.startsWith(TENSE_PREFIX_W), s: info[topic].s > 0, w: info[topic].w > 0, l: info[topic].l > 0, r: info[topic].r > 0,
      score: (wrong + 1) / (attempts + 2)   // smoothed error rate: a topic needs more than one miss to look weak
    };
  });
}
const byWeakness = (a, b) => b.score - a.score || b.wrong - a.wrong || a.topic.localeCompare(b.topic);

// Practice a topic: last-wrong questions first, then ones never tried, then the rest (oldest first).
function startWeakPractice(topic, n = 10) {
  const ids = (topicInfo()[topic] || { ids: [] }).ids;
  const rank = id => { const st = stats[id]; return !st ? 1 : st[3] === 0 ? 0 : 2; };
  const sorted = ids.slice().sort((a, b) => rank(a) - rank(b) || ((stats[a] || [])[2] || 0) - ((stats[b] || [])[2] || 0));
  const pick = sorted.slice(0, n);
  pick.sort((a, b) => Q_ORDER.get(a) - Q_ORDER.get(b));   // Structure before WE; recordings and passages in test order
  if (pick.length) startSession({ kind: "topic", label: `Weak topic: ${topic.replace(/^(Tenses|Listening|Reading): /, "$1 · ")}`, ids: pick, forceMode: "practice" });
}

let weakFilter = "all", weakSort = "weak", weakShowNew = false;
const STATUS_LABEL = { weak: "Weak", improving: "Improving", strong: "Strong", few: "Few answers", new: "Not tried" };
function openWeak() {
  renderWeak();
  show("weak");
}
function renderWeak() {
  const all = topicStats();
  const tried = all.filter(t => t.attempts);
  const totalR = tried.reduce((s, t) => s + t.right, 0), totalA = tried.reduce((s, t) => s + t.attempts, 0);
  $("wk-tried").textContent = `${tried.length} / ${all.length}`;
  $("wk-weak").textContent = tried.filter(t => t.status === "weak").length;
  $("wk-acc").textContent = totalA ? `${Math.round((totalR / totalA) * 100)}%` : "–";

  document.querySelectorAll("[data-wk-filter]").forEach(b => {
    const on = b.dataset.wkFilter === weakFilter;
    b.classList.toggle("active", on); b.setAttribute("aria-pressed", String(on));
  });
  $("wk-sort").value = weakSort;
  const pass = t => weakFilter === "all" ? true
    : weakFilter === "tenses" ? t.tense
    : weakFilter === "listening" ? t.l
    : weakFilter === "reading" ? t.r
    : weakFilter === "structure" ? !t.tense && t.s
    : !t.tense && t.w;
  let rows = all.filter(pass);
  const untried = rows.filter(t => !t.attempts);
  if (!weakShowNew) rows = rows.filter(t => t.attempts);
  const sorters = {
    weak: (a, b) => (!!b.attempts - !!a.attempts) || byWeakness(a, b),
    wrong: (a, b) => b.wrong - a.wrong || byWeakness(a, b),
    least: (a, b) => a.attempts - b.attempts || a.topic.localeCompare(b.topic),
    az: (a, b) => a.topic.localeCompare(b.topic)
  };
  rows.sort(sorters[weakSort] || sorters.weak);
  const nb = $("wk-new-btn");
  nb.textContent = weakShowNew ? "Hide topics not tried yet" : `Show topics not tried yet (${untried.length})`;
  nb.hidden = untried.length === 0;

  const list = $("wk-list");
  list.innerHTML = "";
  $("wk-empty").hidden = rows.length > 0;
  rows.forEach(t => {
    const el = document.createElement("article");
    el.className = `wk-row st-${t.status}`;
    const parts = t.tense ? ["Tenses"] : t.l ? ["Listening"] : t.r ? ["Reading"] : [t.s ? "Structure" : "", t.w ? "Written Expression" : ""].filter(Boolean);
    const recent = t.recent.length ? `<span class="wk-recent" aria-label="Last answers">${t.recent.map(r => `<i class="${r ? "r1" : "r0"}">${r ? "✓" : "✗"}</i>`).join("")}</span>` : "";
    el.innerHTML = `
      <div class="wk-head"><h3 class="wk-name">${escHtml(stripTopic(t.topic))}</h3><span class="wk-pill">${STATUS_LABEL[t.status]}</span></div>
      <div class="wk-tags">${parts.map(p => `<span>${p}</span>`).join("")}</div>
      <div class="wk-bar" aria-hidden="true"><div style="width:${t.attempts ? t.acc : 0}%"></div></div>
      <div class="wk-facts"><span><b>${t.attempts ? t.acc + "%" : "–"}</b> correct</span><span>${t.right}/${t.attempts} answers</span><span>${t.wrong} wrong</span><span>${t.tried} of ${t.ids.length} questions tried</span>${recent}</div>
      <div class="wk-actions"><button type="button" class="btn btn-primary btn-sm" data-wk-practice>Practise ${Math.min(10, t.ids.length)}</button><button type="button" class="btn btn-secondary btn-sm" data-rule-topic="${escHtml(t.topic)}">📇 Rule card</button></div>`;
    el.querySelector("[data-wk-practice]").addEventListener("click", () => startWeakPractice(t.topic));
    list.appendChild(el);
  });
}
document.querySelectorAll("[data-wk-filter]").forEach(b => b.addEventListener("click", () => { weakFilter = b.dataset.wkFilter; renderWeak(); }));
$("wk-sort").addEventListener("change", () => { weakSort = $("wk-sort").value; renderWeak(); });
$("wk-new-btn").addEventListener("click", () => { weakShowNew = !weakShowNew; renderWeak(); });
$("wk-home-btn").addEventListener("click", () => { renderHome(); show("home"); });
$("weak-open-btn").addEventListener("click", openWeak);
$("weak-btn").addEventListener("click", () => { if (!$("quiz-screen").hidden) leaveQuiz(); openWeak(); });
$("result-weak-btn").addEventListener("click", openWeak);

function initTopicDropdown() {
  const counts = {};
  ALL_Q.forEach(q => { counts[q.topic] = (counts[q.topic] || 0) + 1; });
  $("all-option").textContent = `All questions (${UNIQUE_TOTAL})`;
  const TENSE_PREFIX = "Tenses: ";
  const topics = Object.keys(counts).sort();
  const addOpt = (parent, t, text) => {
    const opt = document.createElement("option");
    opt.value = t;
    opt.textContent = `${text} (${counts[t]})`;
    parent.appendChild(opt);
  };
  const PREFIXES = [TENSE_PREFIX, "Listening: ", "Reading: "];
  topics.filter(t => !PREFIXES.some(p => t.startsWith(p))).forEach(t => addOpt($("topic-filter"), t, t));
  PREFIXES.forEach(prefix => {
    const list = topics.filter(t => t.startsWith(prefix));
    if (!list.length) return;
    const group = document.createElement("optgroup");
    group.label = prefix.replace(": ", "");
    list.forEach(t => addOpt(group, t, t.slice(prefix.length)));
    $("topic-filter").appendChild(group);
  });
}

document.querySelectorAll(".mode-btn").forEach(btn => btn.addEventListener("click", () => {
  prefs.mode = btn.dataset.mode; savePrefs(); renderHome();
}));
$("shuffle-toggle").addEventListener("change", () => { prefs.shuffle = $("shuffle-toggle").checked; savePrefs(); });
document.querySelectorAll(".chip[data-filter]").forEach(chip => chip.addEventListener("click", () => {
  testFilter = chip.dataset.filter;
  document.querySelectorAll(".chip[data-filter]").forEach(c => {
    c.classList.toggle("active", c === chip); c.setAttribute("aria-pressed", String(c === chip));
  });
  renderTestGrid();
}));
document.querySelectorAll(".seg-btn[data-group]").forEach(btn => btn.addEventListener("click", () => {
  prefs.group = btn.dataset.group; savePrefs(); renderTestGrid();
}));
$("show-all-btn").addEventListener("click", () => {
  $("test-grid").classList.toggle("collapsed");
  renderTestGrid();
});
$("random-pkg-btn").addEventListener("click", () => {
  const pool = groupPkgs().filter(p => !results[p.id]);
  const list = pool.length ? pool : groupPkgs();
  openTest(list[Math.floor(Math.random() * list.length)].id);
});
$("topic-start-btn").addEventListener("click", () => {
  const v = $("topic-filter").value;
  if (v === "all") startSession({ kind: "topic", label: "All questions", ids: ALL_Q.map(q => q.id) });
  else startTopic(v);
});
$("tenses-all-btn").addEventListener("click", () => {
  const ids = TENSE_PKGS.flatMap(p => p.questionIds);
  if (ids.length) startSession({ kind: "topic", label: "All tenses questions", ids });
});
$("missed-btn").addEventListener("click", () => {
  const ids = ALL_Q.filter(q => missed[q.id]).map(q => q.id);
  if (ids.length) startSession({ kind: "retry", label: "Missed questions", ids, forceMode: "practice" });
});
$("continue-btn").addEventListener("click", resumeSession);
$("discard-btn").addEventListener("click", async () => {
  const ok = await ask({ title: "Discard this test?", body: "Your answers so far will be deleted.", ok: "Discard", cancel: "Keep it", danger: true });
  if (ok) { save(KEYS.session, null); renderHome(); toast("Discarded"); }
});

function startTopic(topic) {
  startSession({ kind: "topic", label: topic.replace(/^(Tenses|Listening|Reading): /, "$1 · "), ids: ALL_Q.filter(q => q.topic === topic).map(q => q.id) });
}

async function openTest(pkgId) {
  const saved = load(KEYS.session, null);
  if (saved && saved.kind === "test" && saved.packageId === pkgId) { resumeSession(); return; }
  const pkg = ALL_PKGS.find(p => p.id === pkgId) || testPackages[0];
  startSession({ kind: "test", packageId: pkg.id, label: pkgLabel(pkg), title: pkgTitle(pkg), ids: pkg.questionIds.slice() });
}

// ===================== Sessions =====================
async function startSession(opts) {
  const saved = load(KEYS.session, null);
  if (saved && saved.ids && saved.ids.length && sessionAnswered(saved) > 0) {
    const ok = await ask({
      title: `Start ${opts.label}?`,
      body: `You have an unfinished session (${saved.label}, ${sessionAnswered(saved)} answered). Starting a new one deletes it.`,
      ok: "Start new", cancel: "Cancel"
    });
    if (!ok) return;
  }
  let ids = opts.ids.filter(id => questionMap.has(id));
  if (!ids.length) return;
  if (prefs.shuffle && !ids.some(id => isLR(questionMap.get(id)))) {   // recordings and passages keep their order
    // Fisher–Yates within each part, so Structure stays before Written Expression.
    const shuffle = arr => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const k = Math.floor(Math.random() * (i + 1)); [a[i], a[k]] = [a[k], a[i]]; } return a; };
    const a = ids.filter(id => isStructure(questionMap.get(id)));
    const b = ids.filter(id => !isStructure(questionMap.get(id)));
    ids = [...shuffle(a), ...shuffle(b)];
  }
  const mode = opts.forceMode || prefs.mode;
  S = {
    kind: opts.kind, packageId: opts.packageId ?? null, label: opts.label, title: opts.title || "",
    ids, answers: {}, flags: {}, played: {}, index: 0, mode,
    remaining: Math.max(60, Math.round(ids.reduce((s, id) => s + secondsFor(questionMap.get(id)), 0))), elapsed: 0
  };
  enterQuiz();
}

// Time allowed per question in a timed test: Section 2 = 25 min / 40, Listening = 40 min / 50, Reading = 55 min / 50
function secondsFor(q) { return isListening(q) ? 48 : isReading(q) ? 66 : 37.5; }

function resumeSession() {
  const saved = load(KEYS.session, null);
  if (!saved || !saved.ids) return;
  S = Object.assign({ answers: {}, flags: {}, played: {}, index: 0, elapsed: 0, remaining: 1500 }, saved);
  S.ids = S.ids.filter(id => questionMap.has(id));
  S.index = Math.min(Math.max(0, S.index), S.ids.length - 1);
  enterQuiz();
}

function persist() { if (S) save(KEYS.session, S); }

function enterQuiz() {
  activeQuestions = S.ids.map(id => questionMap.get(id));
  $("q-pkg-badge").textContent = S.title ? `${S.label} · ${S.title}` : S.label;
  $("timer-box").hidden = S.mode !== "exam";
  updateTimerDisplay();
  buildNavigator();
  show("quiz");
  closeSheet();
  renderQuestion();
  persist();
  clearInterval(tickTimer);
  ticks = 0;
  tickTimer = setInterval(tick, 1000);
}

function tick() {
  if (!S || $("quiz-screen").hidden) return;
  S.elapsed++;
  if (S.mode === "exam") {
    S.remaining--;
    updateTimerDisplay();
    if (S.remaining <= 0) { submitQuiz(true); return; }
  }
  if (++ticks % 5 === 0) persist();
}

function updateTimerDisplay() {
  if (!S) return;
  $("timer-display").textContent = fmtTime(S.remaining);
  $("timer-box").classList.toggle("warn", S.mode === "exam" && S.remaining <= 300);
}

function leaveQuiz() {
  stopAudio();
  clearInterval(tickTimer);
  persist();
  $("timer-box").hidden = true;
  closeSheet();
  S = null;
  renderHome();
  show("home");
  toast("Progress saved. Continue any time from Home.");
}
$("quit-btn").addEventListener("click", leaveQuiz);
$("brand-btn").addEventListener("click", () => {
  if (!$("quiz-screen").hidden) leaveQuiz();
  else { renderHome(); show("home"); }
});

// ===================== Question screen =====================
function buildNavigator() {
  const grid = $("navigator-grid");
  grid.innerHTML = "";
  activeQuestions.forEach((q, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "nav-item";
    btn.textContent = idx + 1;
    btn.addEventListener("click", () => { goTo(idx); closeSheet(); });
    grid.appendChild(btn);
  });
  const practice = S.mode === "practice";
  $("legend").innerHTML = [
    ["current", "Current"],
    practice ? ["correct", "Correct"] : ["answered", "Answered"],
    practice ? ["incorrect", "Wrong"] : null,
    ["flagged", "Flagged"],
    ["empty", "Not answered"]
  ].filter(Boolean).map(([c, t]) => `<span><i class="dot dot-${c}"></i>${t}</span>`).join("");
}

function updateNavigator() {
  const items = $("navigator-grid").querySelectorAll(".nav-item");
  let answered = 0, flagged = 0;
  items.forEach((item, idx) => {
    const a = S.answers[idx];
    const has = a !== undefined;
    if (has) answered++;
    if (S.flags[idx]) flagged++;
    item.classList.toggle("current", idx === S.index);
    item.classList.toggle("answered", has);
    item.classList.toggle("flagged", !!S.flags[idx]);
    if (S.mode === "practice") {
      item.classList.toggle("correct", has && a === activeQuestions[idx].answer);
      item.classList.toggle("incorrect", has && a !== activeQuestions[idx].answer);
    }
    item.setAttribute("aria-label", `Question ${idx + 1}${has ? ", answered" : ""}${S.flags[idx] ? ", flagged" : ""}`);
  });
  const left = activeQuestions.length - answered;
  $("nav-counts").textContent = `${answered} answered · ${flagged} flagged · ${left} left`;
}

function goTo(idx) {
  if (!S) return;
  S.index = Math.min(Math.max(0, idx), activeQuestions.length - 1);
  renderQuestion();
  persist();
  const main = document.querySelector(".quiz-main");
  if (main && typeof main.getBoundingClientRect === "function" && typeof window.scrollTo === "function") {
    const header = document.querySelector(".app-header");
    const offset = (header && header.offsetHeight ? header.offsetHeight : 0) + 12;
    const top = main.getBoundingClientRect().top;
    if (top < offset) window.scrollTo(0, Math.max(0, top + window.scrollY - offset));
  }
}

function choose(idx) {
  if (!S) return;
  const q = activeQuestions[S.index];
  if (S.mode === "practice" && S.answers[S.index] !== undefined) return; // answer is locked once shown
  if (idx < 0 || idx >= q.options.length) return;
  S.answers[S.index] = idx;
  renderQuestion();
  persist();
  if (S.mode === "practice") {
    // Bring the start of the explanation into view if it opened below the fold
    const fb = $("feedback-box");
    if (fb && typeof fb.getBoundingClientRect === "function" && typeof window.scrollTo === "function" && window.innerHeight) {
      const top = fb.getBoundingClientRect().top;
      if (top > window.innerHeight * 0.6) {
        const header = document.querySelector(".app-header");
        const offset = (header && header.offsetHeight ? header.offsetHeight : 0) + 16;
        window.scrollTo({ top: Math.max(0, top + window.scrollY - offset - 120), behavior: "smooth" });
      }
    }
  }
}

function toggleFlag() {
  if (!S) return;
  if (S.flags[S.index]) delete S.flags[S.index]; else S.flags[S.index] = true;
  renderQuestion();
  persist();
}
$("flag-btn").addEventListener("click", toggleFlag);
$("flag-btn-2").addEventListener("click", toggleFlag);

function renderQuestion() {
  const q = activeQuestions[S.index];
  const total = activeQuestions.length;
  const selected = S.answers[S.index];
  const practice = S.mode === "practice";

  $("q-part-badge").textContent = isListening(q) ? `Listening · ${q.part}` : q.part;
  $("q-topic-badge").textContent = stripTopic(q.topic);
  $("q-topic-badge").hidden = !practice;   // the topic would give the answer away in a timed test
  $("q-progress-text").textContent = `${S.index + 1} / ${total}`;
  $("progress-bar-fill").style.width = `${((S.index + 1) / total) * 100}%`;

  const flagged = !!S.flags[S.index];
  ["flag-btn", "flag-btn-2"].forEach(id => {
    $(id).classList.toggle("on", flagged);
    $(id).setAttribute("aria-pressed", String(flagged));
  });
  document.querySelector("#flag-btn .flag-text").textContent = flagged ? "Flagged" : "Flag";

  const media = $("q-media");
  document.querySelector(".quiz-main").classList.toggle("is-reading", isReading(q));
  document.querySelector(".quiz-main").classList.toggle("is-listening", isListening(q));
  media.hidden = !isLR(q);
  if (!isLR(q)) { media.innerHTML = ""; stopAudio(); }
  $("q-prompt").classList.toggle("lr-prompt", isLR(q));
  if (isListening(q)) {
    renderListeningMedia(q, practice, selected);
    $("q-instruction").textContent = q.group
      ? "Listen to the recording, then to the question, and choose the best answer."
      : "Listen to the short conversation and the question, then choose the best answer.";
    $("q-prompt").innerHTML = practice
      ? `<span class="lr-q-label">Question</span>${escHtml(q.question)}`
      : `<span class="lr-q-label">Question</span><span class="lr-hidden">${q.group ? "Play the question above. In the real test the questions are spoken, not printed." : "The question is at the end of the recording. In the real test it is spoken, not printed."}</span>`;
  } else if (isReading(q)) {
    renderPassage(q, practice && selected !== undefined);
    $("q-instruction").textContent = "Read the passage, then choose the best answer.";
    $("q-prompt").innerHTML = `<span class="lr-q-label">Question</span>${escHtml(q.question)}`;
  } else if (isStructure(q)) {
    $("q-instruction").textContent = "Choose the one word or phrase that best completes the sentence.";
    $("q-prompt").textContent = q.question;
  } else {
    $("q-instruction").textContent = "Choose the one underlined part that must be changed for the sentence to be correct.";
    $("q-prompt").innerHTML = q.sentenceParts.map(seg => seg.underline
      ? `<span class="we-segment">${seg.text}<span class="we-label">${seg.label}</span></span>`
      : `<span>${seg.text}</span>`).join("");
  }

  const box = $("options-container");
  box.innerHTML = "";
  q.options.forEach((text, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    if (selected !== undefined) {
      if (practice) {
        btn.disabled = true;
        if (idx === q.answer) btn.classList.add("correct");
        else if (idx === selected) btn.classList.add("incorrect");
      } else if (idx === selected) btn.classList.add("selected");
    }
    btn.setAttribute("aria-pressed", String(idx === selected));
    btn.innerHTML = `<span class="option-letter">${LETTERS[idx]}</span><span>${isLR(q) ? escHtml(text) : text}</span>`;
    btn.addEventListener("click", () => choose(idx));
    box.appendChild(btn);
  });

  const fb = $("feedback-box");
  if (practice && selected !== undefined) {
    const ok = selected === q.answer;
    fb.hidden = false;
    fb.className = `feedback-box ${ok ? "is-correct" : "is-incorrect"}`;
    $("feedback-header").textContent = ok ? "✓ Correct" : `✕ Not quite. The answer is (${LETTERS[q.answer]}) ${q.options[q.answer]}`;
    $("feedback-correction").hidden = !q.correction || !!q.ex;
    $("feedback-correction").textContent = q.correction ? `Correction: ${q.correction}` : "";
    $("feedback-explanation").innerHTML = renderExplain(q, selected);
  } else {
    fb.hidden = true;
  }

  $("prev-btn").disabled = S.index === 0;
  const last = S.index === total - 1;
  $("next-btn").hidden = last;
  $("finish-btn").hidden = !last;
  updateNavigator();
}

$("prev-btn").addEventListener("click", () => goTo(S.index - 1));
$("next-btn").addEventListener("click", () => goTo(S.index + 1));
$("finish-btn").addEventListener("click", confirmAndSubmit);
$("sidebar-submit-btn").addEventListener("click", () => { closeSheet(); confirmAndSubmit(); });

// Phone and tablet: the question map opens as a sheet
function openSheet() {
  $("quiz-sidebar").classList.add("open");
  $("sheet-backdrop").hidden = false;
  $("map-btn").setAttribute("aria-expanded", "true");
}
function closeSheet() {
  $("quiz-sidebar").classList.remove("open");
  $("sheet-backdrop").hidden = true;
  $("map-btn").setAttribute("aria-expanded", "false");
}
$("map-btn").addEventListener("click", openSheet);
$("sheet-close").addEventListener("click", closeSheet);
$("sheet-backdrop").addEventListener("click", closeSheet);

// Keyboard shortcuts on the question screen
document.addEventListener("keydown", e => {
  if (!$("modal").hidden) {
    if (e.key === "Escape") closeModal(false);
    return;
  }
  if (!S || $("quiz-screen").hidden) return;
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const tag = (e.target && e.target.tagName) || "";
  if (/^(INPUT|SELECT|TEXTAREA)$/.test(tag)) return;
  const k = String(e.key || "").toLowerCase();
  const pick = { a: 0, b: 1, c: 2, d: 3, "1": 0, "2": 1, "3": 2, "4": 3 }[k];
  if (pick !== undefined) { e.preventDefault(); choose(pick); }
  else if (k === "arrowright") { e.preventDefault(); goTo(S.index + 1); }
  else if (k === "arrowleft") { e.preventDefault(); goTo(S.index - 1); }
  else if (k === "f") { e.preventDefault(); toggleFlag(); }
  else if (k === "p" || k === " ") {
    const b = document.querySelector("#q-media [data-ap-play]:not([disabled])");
    if (b) { e.preventDefault(); b.click(); }
  }
  else if (k === "escape") closeSheet();
});

async function confirmAndSubmit() {
  if (!S) return;
  const total = activeQuestions.length;
  const answered = Object.keys(S.answers).length;
  const flagged = Object.keys(S.flags).length;
  const parts = [];
  if (answered < total) parts.push(`${total - answered} not answered`);
  if (flagged) parts.push(`${flagged} flagged`);
  const ok = await ask({
    title: "Submit this test?",
    body: parts.length ? `You answered ${answered} of ${total} questions (${parts.join(", ")}).` : `All ${total} questions are answered.`,
    ok: "Submit", cancel: "Keep working"
  });
  if (ok) submitQuiz(false);
}

// ===================== Results =====================
function submitQuiz(timeUp) {
  if (!S) return;
  stopAudio();
  clearInterval(tickTimer);
  closeSheet();
  $("timer-box").hidden = true;
  if (!$("modal").hidden) closeModal(false);

  const qs = activeQuestions;
  const total = qs.length;
  let correct = 0, sCorrect = 0, sTotal = 0, wCorrect = 0, wTotal = 0;
  const partStats = new Map();   // part name -> [correct, total], in test order
  const wrongIdx = [];
  qs.forEach((q, i) => {
    const a = S.answers[i];
    const ok = a === q.answer;
    if (ok) correct++;
    if (isStructure(q)) { sTotal++; if (ok) sCorrect++; } else if (!isLR(q)) { wTotal++; if (ok) wCorrect++; }
    const ps = partStats.get(q.part) || [0, 0]; ps[1]++; if (ok) ps[0]++; partStats.set(q.part, ps);
    if (!ok) wrongIdx.push(i);
    // Questions answered wrong go on the review list; answering one right later takes it off.
    if (ok) delete missed[q.id];
    else if (a !== undefined) missed[q.id] = true;
    if (a !== undefined) {
      const st = stats[q.id] || [0, 0, 0, 0];
      if (ok) st[0]++; else st[1]++;
      st[2] = Math.floor(Date.now() / 1000); st[3] = ok ? 1 : 0;
      stats[q.id] = st;
    }
  });
  save(KEYS.missed, missed);
  save(KEYS.stats, stats);

  const allL = qs.every(isListening), allR = qs.every(isReading);
  const scaled = allL ? listeningScoreTable[Math.round((correct / total) * 50)]
    : allR ? readingScoreTable[Math.round((correct / total) * 50)]
    : itpScoreTable[Math.round((correct / total) * 40)] ?? 31;
  const scaleText = allR ? "Estimated score · ITP Reading scale 31–67" : allL ? "Estimated score · ITP Listening scale 31–68" : "Estimated score · ITP scale 31–68";
  const accuracy = Math.round((correct / total) * 100);
  const isTest = S.kind === "test";

  if (isTest) {
    results[S.packageId] = { scaled, correctCount: correct, total, s: sCorrect, w: wCorrect, date: new Date().toISOString().slice(0, 10) };
    save(KEYS.results, results);
  }
  save(KEYS.session, null);

  lastResult = { session: S, questions: qs, wrongIdx };
  $("result-title").textContent = S.title ? `${S.label} · ${S.title}` : S.label;
  $("scaled-score").textContent = isTest ? scaled : `${accuracy}%`;
  $("score-caption").textContent = isTest ? scaleText : "Accuracy";
  $("raw-score").textContent = `${correct} / ${total}`;
  $("accuracy-pct").textContent = `${accuracy}%`;
  $("accuracy-pct").parentElement.hidden = !isTest;
  $("time-taken").textContent = fmtTime(S.elapsed);
  $("time-up-note").hidden = !timeUp;

  const bar = (name, c, t) => t ? `
    <div class="sec-row"><div class="sec-head"><span>${name}</span><strong>${c} / ${t}</strong></div>
    <div class="sec-bar"><div style="width:${Math.round((c / t) * 100)}%"></div></div></div>` : "";
  $("section-scores").innerHTML = [...partStats].map(([name, [c, t]]) => bar(name, c, t)).join("");

  const retry = $("retry-btn");
  retry.hidden = wrongIdx.length === 0;
  retry.textContent = `Retry wrong ones (${wrongIdx.length})`;

  const group = isTest ? groupOf(S.packageId) : [];
  const nextPkg = isTest ? group[group.findIndex(p => p.id === S.packageId) + 1] : null;
  const nb = $("next-package-btn");
  nb.hidden = !nextPkg;
  if (nextPkg) { nb.textContent = `Next: ${pkgLabel(nextPkg)} →`; nb.dataset.pkg = nextPkg.id; }

  // Topics missed in this session
  const tc = {};
  wrongIdx.forEach(i => { if (S.answers[i] !== undefined) { const t = qs[i].topic; tc[t] = (tc[t] || 0) + 1; } });
  const topics = Object.entries(tc).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  $("missed-topics-card").hidden = topics.length === 0;
  $("missed-topics").innerHTML = "";
  topics.forEach(([t, n]) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "topic-chip";
    b.innerHTML = `${escHtml(t.replace(/^(Tenses|Listening|Reading): /, "$1 · "))} <span>${n}</span>`;
    b.title = `Practice all ${t} questions`;
    b.addEventListener("click", () => startTopic(t));
    $("missed-topics").appendChild(b);
  });

  S = null;
  setReviewFilter(wrongIdx.length ? "incorrect" : "all");
  show("result");
}

function setReviewFilter(f) {
  reviewFilter = f;
  document.querySelectorAll("[data-review-filter]").forEach(p => {
    p.classList.toggle("active", p.dataset.reviewFilter === f);
    p.setAttribute("aria-pressed", String(p.dataset.reviewFilter === f));
  });
  renderReviewList(f);
}
document.querySelectorAll("[data-review-filter]").forEach(p => p.addEventListener("click", () => setReviewFilter(p.dataset.reviewFilter)));

function renderReviewList(filter) {
  const list = $("review-list");
  list.innerHTML = "";
  if (!lastResult) return;
  const { session, questions } = lastResult;
  let shown = 0;
  questions.forEach((q, idx) => {
    const a = session.answers[idx];
    const ok = a === q.answer;
    const flagged = !!session.flags[idx];
    if (filter === "correct" && !ok) return;
    if (filter === "incorrect" && ok) return;
    if (filter === "flagged" && !flagged) return;
    shown++;
    const prompt = isLR(q) ? escHtml(q.question) : isStructure(q) ? q.question
      : q.sentenceParts.map(s => s.underline ? `<u>${s.text}</u><sub class="we-sub">${s.label}</sub>` : s.text).join("");
    const yours = a !== undefined ? `(${LETTERS[a]}) ${isLR(q) ? escHtml(q.options[a]) : q.options[a]}` : "Not answered";
    const item = document.createElement("article");
    item.className = `review-item ${ok ? "correct-card" : "incorrect-card"}`;
    item.innerHTML = `
      <div class="review-q-title"><span class="r-status">${ok ? "✓" : "✕"}</span> Question ${idx + 1}<span class="r-meta">${sectionName(q)} · ${escHtml(stripTopic(q.topic))}</span>${flagged ? `<span class="r-flag">⚑ Flagged</span>` : ""}</div>
      <p class="review-prompt">${prompt}</p>
      <div class="review-meta">
        <div><span>Your answer</span><strong class="${ok ? "txt-good" : "txt-bad"}">${yours}</strong></div>
        <div><span>Answer key</span><strong class="txt-good">(${LETTERS[q.answer]}) ${isLR(q) ? escHtml(q.options[q.answer]) : q.options[q.answer]}</strong></div>
        ${q.correction ? `<div><span>Correction</span><strong>${q.correction}</strong></div>` : ""}
      </div>
      <p class="review-expl">${isLR(q) ? escHtml(q.explanation) : q.explanation}</p>
      ${q.ex ? `<details class="ex-details"><summary>Show full breakdown</summary>${renderExplain(q, a)}</details>` : ""}`;
    list.appendChild(item);
  });
  if (!shown) list.innerHTML = `<p class="empty-note">Nothing to show for this filter.</p>`;
}

$("retry-btn").addEventListener("click", () => {
  if (!lastResult || !lastResult.wrongIdx.length) return;
  const ids = lastResult.wrongIdx.map(i => lastResult.questions[i].id);
  const base = lastResult.session;
  startSession({ kind: "retry", label: `Retry: ${base.label}`, ids, forceMode: "practice" });
});
$("next-package-btn").addEventListener("click", () => {
  const id = parseInt($("next-package-btn").dataset.pkg, 10);
  if (id) openTest(id);
});
$("restart-btn").addEventListener("click", () => { renderHome(); show("home"); });

// Save before the page goes away (closing the tab, switching apps on a phone)
if (typeof window.addEventListener === "function") {
  window.addEventListener("pagehide", persist);
  window.addEventListener("beforeunload", persist);
}
if (typeof document.addEventListener === "function") {
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") persist(); });
}
if (window.matchMedia) {
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  const onChange = () => { if (!prefs.theme) applyPrefs(); };
  if (mq.addEventListener) mq.addEventListener("change", onChange); else if (mq.addListener) mq.addListener(onChange);
}

applyPrefs();
initTopicDropdown();
renderHome();
show("home");

// ---- Detailed explanation (step-by-step breakdown) ----
function escHtml(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
const ROLE_NAMES = { S: "Subject", V: "Verb", O: "Object", T: "Tested", X: "Extra (cross out)" };
const ROLE_TAGS = { S: "S", V: "V", O: "O", T: "🎯", X: "" };
const ROLE_CLASS = { S: "rs", V: "rv", O: "ro", T: "rt", X: "rx" };
const capFirst = s => { s = String(s || "").trim(); return s ? s[0].toUpperCase() + s.slice(1) : s; };
const endDot = s => (/[.!?]["')]*$/.test(s) ? s : s + ".");
const sectionName = q => (isListening(q) ? "Listening" : isReading(q) ? "Reading" : isStructure(q) ? "Structure" : "Written Expression");

// Wrong form → right form, from a correction like "make → makes"
function splitCorrection(q) {
  const c = String(q.correction || "");
  const k = c.indexOf("→");
  return k < 0 ? null : { wrong: c.slice(0, k).trim(), right: c.slice(k + 1).trim() };
}

function renderExplain(q, selected) {
  const ex = q.ex;
  if (ex && isLR(q)) return renderExplainLR(q, selected);
  if (!ex) return `<p class="ex-plain"><strong>Explanation:</strong> ${escHtml(q.explanation)}</p>`;
  const isWE = !!q.sentenceParts;
  const key = LETTERS[q.answer];
  const corr = isWE ? splitCorrection(q) : null;

  // Your answer
  let yours = "";
  if (selected !== undefined && selected !== null) {
    const ok = selected === q.answer;
    yours = `<div class="ex2-pk ${ok ? "ok" : "bad"}">Your answer: ${LETTERS[selected]} (${escHtml(q.options[selected])}) is ${ok ? "correct ✅" : "not correct ❌"}</div>`;
  }
  const ansText = endDot(capFirst(ex.why || q.explanation || ""));
  const ans = isWE
    ? `<div class="ex2-ans">✅ ${key} is the error${corr ? `: <b>${escHtml(corr.wrong)}</b> → <b>${escHtml(corr.right)}</b>` : ""}. ${escHtml(ansText)}</div>`
    : `<div class="ex2-ans">✅ ${key}. ${escHtml(ansText)}</div>`;

  // Sentence map
  const map = (ex.parse || []).map(([t, r]) => {
    const role = r || "";
    let text = escHtml(t);
    let tag = ROLE_TAGS[role] || "";
    if (role === "T") {
      tag = `🎯${ex.trole ? " " + escHtml(ex.trole) : ""}`;
      if (corr && corr.right && String(t).includes(corr.right) && corr.wrong) {
        text = escHtml(t).replace(escHtml(corr.right), `<s class="ex2-was">${escHtml(corr.wrong)}</s> ${escHtml(corr.right)}`);
        tag += " ✗→✓";
      }
    }
    const cls = role === "T" ? "rt" : (ROLE_CLASS[role] || "rn");
    return `<span class="wd ${cls}"><span>${text}</span><i>${tag}</i></span>`;
  }).join("");
  const used = new Set((ex.parse || []).map(p => p[1]).filter(Boolean));
  const legend = [
    used.has("S") ? `<span><i class="dt dt-s"></i>Subject</span>` : "",
    used.has("V") ? `<span><i class="dt dt-v"></i>Verb</span>` : "",
    used.has("O") ? `<span><i class="dt dt-o"></i>Object</span>` : "",
    used.has("T") ? `<span><i class="dt dt-t"></i>🎯 Tested</span>` : "",
    used.has("X") ? `<span><s>grey</s> = cross out</span>` : ""
  ].join("");
  const lines = (ex.tested || []).map(([r, note]) =>
    `<b class="${ROLE_CLASS[r] || "rn"}">${escHtml(ROLE_TAGS[r] || r)}</b><span>${escHtml(note)}</span>`).join("");

  // Word table and signal words
  const words = (ex.words || []).length ? `<table class="ex2-table"><thead><tr><th>Word</th><th>Type</th><th>Job</th><th>Number</th></tr></thead><tbody>${
    ex.words.map(r => `<tr>${r.map(c => `<td>${escHtml(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>` : "";
  const signals = (ex.signals || []).length ? `<div class="ex2-signals">🔔 <b>Signal words:</b> ${ex.signals.map(escHtml).join(", ")}</div>` : "";
  const more = words || signals ? `<details class="ex2-more"><summary>More: word table and signal words</summary>${words}${signals}</details>` : "";

  const ws = (ex.ws || []).length ? `<div class="ex2-box sg"><span class="tag">🚦 WORD SIGNALS</span>${
    ex.ws.map(([cue, res]) => `<div><span class="mk">${escHtml(cue)}</span> → ${escHtml(res)}</div>`).join("")}</div>` : "";

  const otherIdx = Object.keys(ex.others || {}).map(Number).sort((a, b) => a - b);
  const others = otherIdx.length ? `<div class="ex2-box no"><span class="tag">❌ OTHER OPTIONS</span>${
    otherIdx.map(i => `<div><b>${LETTERS[i]}.</b> ${escHtml(ex.others[i])}${i === selected ? ` <em class="ex2-you">(your answer)</em>` : ""}</div>`).join("")}${
    isWE ? `<div class="ex2-note">These parts are already correct, so they are not the error.</div>` : ""}</div>` : "";

  const trap = ex.trap ? `<div class="ex2-dsec"><b>🪤 The trap</b>
      <div class="bad">❌ <strong>${escHtml(ex.trap.bad)}</strong>: ${escHtml(ex.trap.badNote)}</div>
      <div class="good">✅ <strong>${escHtml(ex.trap.good)}</strong>: ${escHtml(ex.trap.goodNote)}</div></div>` : "";
  const details = `<div class="ex2-det" hidden>
      ${ex.rule ? `<div class="ex2-dsec"><b>📘 Rule</b><p>${escHtml(ex.rule)}</p></div>` : ""}
      <div class="ex2-dsec"><b>✅ Correct sentence</b><p class="ex2-full">${escHtml(q.full || "")}</p></div>
      ${trap}
    </div>`;

  return `
  <div class="ex2">
    <div class="ex2-sec"><div class="m">Section</div><b>${sectionName(q)} · ${escHtml(q.topic)}</b></div>
    ${yours}
    ${ans}
    <div class="ex2-idn"><div class="ex2-h">🧭 Identification</div>
      ${ex.hint ? `<div class="ex2-key">💡 ${escHtml(ex.hint)}</div>` : ""}
      <div class="ex2-map">${map}</div>
      ${legend ? `<div class="ex2-leg">${legend}</div>` : ""}
      ${lines ? `<div class="ex2-ln">${lines}</div>` : ""}
      ${ex.check ? `<div class="ex2-check">✅ <b>Check first:</b> ${escHtml(endDot(capFirst(ex.check)))}</div>` : ""}
      ${more}
    </div>
    ${ws}
    ${others}
    <div class="ex2-btns">
      <button type="button" class="ex2-btn" data-rule-card="${escHtml(q.id)}">📇 Rule card</button>
      <button type="button" class="ex2-btn" data-ex-toggle aria-expanded="false">▾ Show details</button>
    </div>
    ${details}
  </div>`;
}

// Buttons inside explanations (feedback box and review list)
document.addEventListener("click", e => {
  const t = e.target && e.target.closest ? e.target.closest("[data-ex-toggle],[data-rule-card],[data-rule-topic]") : null;
  if (!t) return;
  if (t.hasAttribute("data-ex-toggle")) {
    const det = t.closest(".ex2").querySelector(".ex2-det");
    const open = det.hidden;
    det.hidden = !open;
    t.setAttribute("aria-expanded", String(open));
    t.textContent = open ? "▴ Hide details" : "▾ Show details";
  } else if (t.hasAttribute("data-rule-card")) {
    const q = questionMap.get(t.getAttribute("data-rule-card"));
    if (q) openRuleCard(q.topic, q);
  } else {
    openRuleCard(t.getAttribute("data-rule-topic"));
  }
});

// ---- Rule cards (one per topic, from rules.js; falls back to a question's own rule) ----
function openRuleCard(topic, q) {
  const cards = typeof ruleCards !== "undefined" ? ruleCards : {};
  const c = cards[topic];
  const sample = q || ALL_Q.find(x => x.topic === topic && x.ex);
  const parts = [];
  parts.push(`<div class="rc-kicker">📇 Rule card</div><h3 id="rule-title" class="rc-title">${escHtml(stripTopic(topic))}</h3>`);
  if (c) {
    parts.push(`<p class="rc-rule">${escHtml(c.rule)}</p>`);
    if (c.pattern) parts.push(`<div class="rc-pattern">${escHtml(c.pattern)}</div>`);
    if ((c.right || []).length || (c.wrong || []).length) parts.push(`<div class="rc-ex">${
      (c.right || []).map(x => `<div class="good">✅ ${escHtml(x)}</div>`).join("")}${
      (c.wrong || []).map(x => `<div class="bad">❌ ${escHtml(x)}</div>`).join("")}</div>`);
    if (c.tip) parts.push(`<div class="rc-tip">💡 ${escHtml(c.tip)}</div>`);
    if ((c.signals || []).length) parts.push(`<div class="rc-sig">🔔 <b>Signal words:</b> ${c.signals.map(escHtml).join(", ")}</div>`);
  } else if (sample && sample.ex) {
    parts.push(`<p class="rc-rule">${escHtml(sample.ex.rule)}</p>`);
    if (sample.ex.hint) parts.push(`<div class="rc-tip">💡 ${escHtml(sample.ex.hint)}</div>`);
  }
  const n = ALL_Q.filter(x => x.topic === topic).length;
  $("rule-body").innerHTML = parts.join("");
  const pb = $("rule-practice");
  pb.textContent = `Practise this topic (${Math.min(10, n)})`;
  pb.onclick = () => { closeRuleCard(); startWeakPractice(topic); };
  pb.hidden = !S ? false : true;   // no new session from inside a running quiz
  $("rule-modal").hidden = false;
  const close = $("rule-close");
  if (close && typeof close.focus === "function") close.focus();
}
function closeRuleCard() { $("rule-modal").hidden = true; }
$("rule-close").addEventListener("click", closeRuleCard);
$("rule-modal").addEventListener("click", e => { if (e.target === $("rule-modal")) closeRuleCard(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("rule-modal").hidden) closeRuleCard(); });

// ===================== Listening and Reading =====================
// Wrap parts of a text in spans. ranges: [{ s, e, cls }]; overlapping ranges get both classes.
function markRanges(text, ranges) {
  const cuts = new Set([0, text.length]);
  ranges.forEach(r => { cuts.add(r.s); cuts.add(r.e); });
  const pts = [...cuts].sort((a, b) => a - b);
  let out = "";
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1];
    if (a === b) continue;
    const cls = ranges.filter(r => r.s <= a && r.e >= b).map(r => r.cls);
    const piece = escHtml(text.slice(a, b));
    out += cls.length ? `<span class="${cls.join(" ")}">${piece}</span>` : piece;
  }
  return out;
}
function findRange(text, sub, cls) {
  if (!sub) return null;
  const k = text.indexOf(sub);
  return k < 0 ? null : { s: k, e: k + sub.length, cls };
}
const SPEAKER = { M: "Man", W: "Woman", P: "Speaker" };

// ---- Audio player (one shared <audio>) ----
const audioEl = typeof Audio !== "undefined" ? new Audio() : null;
let audioSrc = null;
if (audioEl) {
  audioEl.preload = "auto";
  audioEl.addEventListener("timeupdate", updatePlayers);
  audioEl.addEventListener("ended", () => { updatePlayers(); });
  audioEl.addEventListener("pause", updatePlayers);
  audioEl.addEventListener("play", updatePlayers);
  audioEl.addEventListener("loadedmetadata", updatePlayers);
  audioEl.addEventListener("error", () => { if (audioSrc) toast("The recording could not be loaded. Check your connection and try again."); });
}
const fmtClock = s => { s = Math.max(0, Math.floor(s || 0)); return `${Math.floor(s / 60)}:${pad2(s % 60)}`; };
function stopAudio() {
  if (audioEl && !audioEl.paused) { try { audioEl.pause(); } catch (e) {} }
  audioSrc = null;
  updatePlayers();
}
function isPlaying(src) { return !!(audioEl && audioSrc === src && !audioEl.paused && !audioEl.ended); }
function playerHtml(src, label, practice) {
  return `<div class="aplayer" data-src="${escHtml(src)}">
    <button type="button" class="ap-btn" data-ap-play="${escHtml(src)}" aria-label="Play ${escHtml(label)}">▶</button>
    <div class="ap-body"><div class="ap-label">${escHtml(label)}<span class="ap-state"></span></div><div class="ap-bar"><div></div></div></div>
    <span class="ap-time">0:00</span>
    ${practice ? `<button type="button" class="ap-rate" data-ap-rate title="Playback speed">${prefs.rate === 1 ? "1×" : prefs.rate + "×"}</button>` : ""}
  </div>`;
}
function updatePlayers() {
  if (typeof document === "undefined") return;
  document.querySelectorAll(".aplayer").forEach(el => {
    const src = el.getAttribute("data-src");
    const btn = el.querySelector(".ap-btn");
    const playing = isPlaying(src);
    const mine = audioEl && audioSrc === src;
    const dur = mine && isFinite(audioEl.duration) ? audioEl.duration : 0;
    const cur = mine ? audioEl.currentTime : 0;
    el.querySelector(".ap-bar > div").style.width = dur ? `${Math.min(100, (cur / dur) * 100)}%` : (S && S.played && S.played[src] && !mine ? "100%" : "0%");
    el.querySelector(".ap-time").textContent = mine && dur ? `${fmtClock(cur)} / ${fmtClock(dur)}` : "";
    const exam = S && S.mode === "exam";
    const used = !!(S && S.played && S.played[src]);
    el.classList.toggle("playing", playing);
    if (exam) {
      btn.disabled = playing || used;
      btn.textContent = playing ? "♪" : used ? "✓" : "▶";
      el.querySelector(".ap-state").textContent = playing ? " · playing" : used ? " · played" : " · plays once";
    } else {
      btn.disabled = false;
      btn.textContent = playing ? "❚❚" : "▶";
      btn.setAttribute("aria-label", `${playing ? "Pause" : "Play"} ${el.querySelector(".ap-label").firstChild.textContent}`);
      el.querySelector(".ap-state").textContent = "";
    }
  });
}
function togglePlay(src) {
  if (!audioEl || !S) return;
  const exam = S.mode === "exam";
  if (isPlaying(src)) { if (!exam) audioEl.pause(); return; }
  if (exam && S.played[src]) { toast("In a timed test each recording plays only once."); return; }
  if (audioSrc !== src || audioEl.ended) {
    if (audioSrc !== src) { audioEl.src = src; }
    audioSrc = src;
    try { audioEl.currentTime = 0; } catch (e) {}
  }
  audioEl.playbackRate = exam ? 1 : (prefs.rate || 1);
  S.played[src] = true;
  persist();
  try { const p = audioEl.play(); if (p && p.catch) p.catch(() => {}); } catch (e) {}
  updatePlayers();
}
document.addEventListener("click", e => {
  const t = e.target && e.target.closest ? e.target.closest("[data-ap-play],[data-ap-rate]") : null;
  if (!t) return;
  if (t.hasAttribute("data-ap-play")) togglePlay(t.getAttribute("data-ap-play"));
  else {
    prefs.rate = prefs.rate === 1 ? 0.85 : prefs.rate === 0.85 ? 0.7 : 1;
    savePrefs();
    if (audioEl) audioEl.playbackRate = prefs.rate;
    document.querySelectorAll("[data-ap-rate]").forEach(b => { b.textContent = prefs.rate === 1 ? "1×" : prefs.rate + "×"; });
    toast(`Playback speed ${prefs.rate}×`);
  }
});

function transcriptHtml(lines, evidence) {
  return lines.map(([sp, text]) => {
    const r = findRange(text, evidence, "ev");
    return `<p class="tr-line"><b>${SPEAKER[sp] || sp}:</b> ${markRanges(text, r ? [r] : [])}</p>`;
  }).join("");
}
function renderListeningMedia(q, practice, selected) {
  const media = $("q-media");
  const srcs = q.group ? [LR_GROUPS[q.group].audio, q.qAudio] : [q.audio];
  if (audioSrc && !srcs.includes(audioSrc)) stopAudio();
  let html = "";
  if (q.group) {
    const g = LR_GROUPS[q.group];
    const kind = /Part C/.test(q.part) ? "Talk" : "Conversation";
    html = `<div class="lr-group"><div class="lr-intro">${escHtml(g.intro)}</div>
      ${playerHtml(g.audio, kind, practice)}
      ${playerHtml(q.qAudio, "Question", practice)}</div>`;
  } else {
    html = playerHtml(q.audio, "Conversation and question", practice);
  }
  if (practice && selected !== undefined) {
    const lines = q.group ? LR_GROUPS[q.group].lines : q.lines;
    html += `<details class="lr-tr"><summary>📝 Transcript</summary>${q.group ? `<p class="tr-line tr-intro">${escHtml(LR_GROUPS[q.group].intro)}</p>` : ""}${transcriptHtml(lines, q.ex && q.ex.evidence)}<p class="tr-line tr-q"><b>Narrator:</b> ${escHtml(q.question)}</p></details>`;
  }
  media.innerHTML = html;
  updatePlayers();
}
function renderPassage(q, showEvidence) {
  const media = $("q-media");
  const p = LR_PASSAGES[q.passage];
  const pkgIds = ALL_Q.filter(x => x.passage === q.passage).map(x => x.id);
  const nums = S ? S.ids.map((id, i) => (questionMap.get(id).passage === q.passage ? i + 1 : 0)).filter(Boolean) : [];
  const range = nums.length > 1 ? `Questions ${nums[0]}–${nums[nums.length - 1]}` : `${pkgIds.length} questions`;
  let hlDone = false;
  const paras = p.paragraphs.map((text, i) => {
    const ranges = [];
    if (q.highlight && !hlDone) { const r = findRange(text, q.highlight, "hl"); if (r) { ranges.push(r); hlDone = true; } }
    if (showEvidence && q.ex) { const r = findRange(text, q.ex.evidence, "ev"); if (r) ranges.push(r); }
    return `<p class="ps-p"><span class="ps-n">${i + 1}</span>${markRanges(text, ranges)}</p>`;
  }).join("");
  media.innerHTML = `<div class="passage-box" tabindex="0" aria-label="Reading passage ${p.n}">
    <div class="ps-head"><b>Passage ${p.n}</b><span>${range} · paragraphs are numbered</span></div>${paras}</div>`;
  const box = media.querySelector(".passage-box");
  const target = box.querySelector(showEvidence ? ".ev" : ".hl") || box.querySelector(".hl");
  if (target && typeof target.offsetTop === "number" && box.scrollHeight > box.clientHeight) {
    box.scrollTop = Math.max(0, target.offsetTop - box.offsetTop - 60);
  }
}

function renderExplainLR(q, selected) {
  const ex = q.ex;
  const key = LETTERS[q.answer];
  let yours = "";
  if (selected !== undefined && selected !== null) {
    const ok = selected === q.answer;
    yours = `<div class="ex2-pk ${ok ? "ok" : "bad"}">Your answer: ${LETTERS[selected]} (${escHtml(q.options[selected])}) is ${ok ? "correct ✅" : "not correct ❌"}</div>`;
  }
  const ans = `<div class="ex2-ans">✅ ${key}. ${escHtml(q.options[q.answer])}</div><div class="ex2-why">${escHtml(endDot(capFirst(ex.why)))}</div>`;
  // Evidence: the line of the transcript or paragraph that proves the answer, key words marked
  let who = "", where = "";
  if (isListening(q)) {
    const lines = q.group ? LR_GROUPS[q.group].lines : q.lines;
    const line = lines.find(l => l[1].includes(ex.evidence));
    if (line) who = `${SPEAKER[line[0]] || line[0]}: `;
    where = "🎧 Heard in the recording";
  } else {
    const ps = LR_PASSAGES[q.passage].paragraphs;
    const k = ps.findIndex(t => t.includes(ex.evidence));
    where = `📖 Paragraph ${k + 1}`;
  }
  const kr = (ex.keys || []).map(k => findRange(ex.evidence, k, "ev-k")).filter(Boolean);
  const evidence = `<div class="lr-ev"><div class="lr-ev-h">${where}</div><div class="lr-ev-q">${who ? `<b>${escHtml(who)}</b>` : ""}“${markRanges(ex.evidence, kr)}”</div></div>`;
  const ws = (ex.ws || []).length ? `<div class="ex2-box sg"><span class="tag">🚦 WORD SIGNALS</span>${
    ex.ws.map(([cue, res]) => `<div><span class="mk">${escHtml(cue)}</span> → ${escHtml(res)}</div>`).join("")}</div>` : "";
  const otherIdx = Object.keys(ex.others || {}).map(Number).sort((a, b) => a - b);
  const others = otherIdx.length ? `<div class="ex2-box no"><span class="tag">❌ OTHER OPTIONS</span>${
    otherIdx.map(i => `<div><b>${LETTERS[i]}.</b> ${escHtml(ex.others[i])}${i === selected ? ` <em class="ex2-you">(your answer)</em>` : ""}</div>`).join("")}</div>` : "";
  const trap = ex.trap ? `<div class="ex2-dsec"><b>🪤 The trap</b>
      <div class="bad">❌ <strong>${escHtml(ex.trap.bad)}</strong>: ${escHtml(ex.trap.badNote)}</div>
      <div class="good">✅ <strong>${escHtml(ex.trap.good)}</strong>: ${escHtml(ex.trap.goodNote)}</div></div>` : "";
  let tr = "";
  if (isListening(q)) {
    const lines = q.group ? LR_GROUPS[q.group].lines : q.lines;
    tr = `<div class="ex2-dsec"><b>📝 Transcript</b>${transcriptHtml(lines, ex.evidence)}<p class="tr-line tr-q"><b>Narrator:</b> ${escHtml(q.question)}</p></div>`;
  }
  return `
  <div class="ex2">
    <div class="ex2-sec"><div class="m">Section</div><b>${sectionName(q)} · ${escHtml(q.part.replace(/^Reading: /, ""))} · ${escHtml(stripTopic(q.topic))}</b></div>
    ${yours}
    ${ans}
    <div class="ex2-idn"><div class="ex2-h">🧭 Identification</div>
      ${ex.hint ? `<div class="ex2-key">💡 ${escHtml(ex.hint)}</div>` : ""}
      ${evidence}
      ${ex.check ? `<div class="ex2-check">✅ <b>Check first:</b> ${escHtml(endDot(capFirst(ex.check)))}</div>` : ""}
    </div>
    ${ws}
    ${others}
    <div class="ex2-btns">
      <button type="button" class="ex2-btn" data-rule-card="${escHtml(q.id)}">📇 Rule card</button>
      <button type="button" class="ex2-btn" data-ex-toggle aria-expanded="false">▾ Show details</button>
    </div>
    <div class="ex2-det" hidden>
      ${ex.rule ? `<div class="ex2-dsec"><b>📘 Strategy</b><p>${escHtml(ex.rule)}</p></div>` : ""}
      ${trap}
      ${tr}
    </div>
  </div>`;
}
