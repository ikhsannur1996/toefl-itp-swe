// Section 2 (Structure & Written Expression) score conversion, ITP Level 1 scale 31–68.
// Based on the conversion table commonly used for practice; each official ETS form differs slightly,
// so this is an estimate. The table rises steadily (no two raw scores share a score above the floor).
const itpScoreTable = {
  40: 68, 39: 67, 38: 65, 37: 63, 36: 61, 35: 60, 34: 58, 33: 57, 32: 56, 31: 55,
  30: 54, 29: 53, 28: 52, 27: 51, 26: 50, 25: 49, 24: 48, 23: 47, 22: 46, 21: 45,
  20: 44, 19: 43, 18: 42, 17: 41, 16: 40, 15: 39, 14: 38, 13: 37, 12: 36, 11: 35,
  10: 34, 9: 33, 8: 32, 7: 31, 6: 31, 5: 31, 4: 31, 3: 31, 2: 31, 1: 31, 0: 31
};
const PKG_TOTAL = testPackages.length;
const UNIQUE_TOTAL = new Set(masterQuestions.map(q => q.question || q.sentenceParts.map(s => s.text).join(""))).size;
document.querySelectorAll(".pkg-total").forEach(el => el.textContent = PKG_TOTAL);
document.getElementById("unique-total").textContent = UNIQUE_TOTAL;
document.getElementById("all-option").textContent = `All Questions (${UNIQUE_TOTAL} unique)`;
const pad2 = n => String(n).padStart(2, "0");

const questionMap = new Map(masterQuestions.map(q => [q.id, q]));
let completedPackages = JSON.parse(localStorage.getItem("toefl_itp_swe_10pkt_v1") || "{}");

let activeQuestions = [];
let activePackageId = 1;
let activeLabel = "Test 01";
let userAnswers = {};
let currentIndex = 0;
let mode = "practice";
let timerInterval = null;
let secondsRemaining = 25 * 60;
let startTime = null;

// DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const packageSelect = document.getElementById("package-select");
const topicFilter = document.getElementById("topic-filter");
const shuffleToggle = document.getElementById("shuffle-toggle");
const startBtn = document.getElementById("start-btn");
const randomPkgBtn = document.getElementById("random-pkg-btn");
const completedBadge = document.getElementById("completed-badge");

const timerBox = document.getElementById("timer-box");
const timerDisplay = document.getElementById("timer-display");

const qPkgBadge = document.getElementById("q-pkg-badge");
const qPartBadge = document.getElementById("q-part-badge");
const qTopicBadge = document.getElementById("q-topic-badge");
const qProgressText = document.getElementById("q-progress-text");
const progressBarFill = document.getElementById("progress-bar-fill");
const qInstruction = document.getElementById("q-instruction");
const qPrompt = document.getElementById("q-prompt");
const optionsContainer = document.getElementById("options-container");

const feedbackBox = document.getElementById("feedback-box");
const feedbackHeader = document.getElementById("feedback-header");
const feedbackCorrection = document.getElementById("feedback-correction");
const feedbackExplanation = document.getElementById("feedback-explanation");

const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const quitBtn = document.getElementById("quit-btn");
const finishBtn = document.getElementById("finish-btn");
const sidebarSubmitBtn = document.getElementById("sidebar-submit-btn");
const navigatorGrid = document.getElementById("navigator-grid");

function renderPackageDropdown() {
  const prevVal = packageSelect.value || String(testPackages[0].id);
  packageSelect.innerHTML = "";
  let doneCount = 0;

  testPackages.forEach(pkg => {
    const opt = document.createElement("option");
    opt.value = pkg.id;
    const record = completedPackages[pkg.id];
    if (record) {
      doneCount++;
      opt.textContent = `${pkg.name} ✓ (Skor: ${record.scaled})`;
    } else {
      opt.textContent = pkg.name;
    }
    packageSelect.appendChild(opt);
  });

  packageSelect.value = prevVal;
  completedBadge.textContent = `Completed: ${doneCount} / ${PKG_TOTAL} Tests`;
}

function initTopicDropdown() {
  const topics = [...new Set(masterQuestions.map(q => q.topic))].sort();
  topics.forEach(t => {
    const opt = document.createElement("option");
    opt.value = t;
    opt.textContent = `Topic: ${t}`;
    topicFilter.appendChild(opt);
  });
}

randomPkgBtn.addEventListener("click", () => {
  topicFilter.value = "none";
  const randPkg = testPackages[Math.floor(Math.random() * testPackages.length)];
  packageSelect.value = String(randPkg.id);
});

topicFilter.addEventListener("change", () => {
  packageSelect.disabled = topicFilter.value !== "none";
});

startBtn.addEventListener("click", () => startSession());

function startSession(overridePackageId = null) {
  mode = document.querySelector('input[name="mode"]:checked').value;
  const chosenTopic = topicFilter.value;

  if (overridePackageId !== null) {
    topicFilter.value = "none";
    packageSelect.disabled = false;
    packageSelect.value = String(overridePackageId);
  }

  if (topicFilter.value !== "none") {
    activePackageId = null;
    if (chosenTopic === "all") {
      activeQuestions = [...masterQuestions];
      activeLabel = `All Questions (${UNIQUE_TOTAL})`;
    } else {
      activeQuestions = masterQuestions.filter(q => q.topic === chosenTopic);
      activeLabel = chosenTopic;
    }
  } else {
    activePackageId = parseInt(packageSelect.value, 10);
    const pkg = testPackages.find(p => p.id === activePackageId) || testPackages[0];
    activeQuestions = pkg.questionIds.map(id => questionMap.get(id)).filter(Boolean);
    activeLabel = `Test ${pad2(pkg.id)}`;
  }

  if (shuffleToggle.checked) {
    // Fisher–Yates shuffle within each part so Structure stays before Written Expression.
    const shuffle = arr => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const k = Math.floor(Math.random() * (i + 1)); [a[i], a[k]] = [a[k], a[i]]; } return a; };
    const partA = activeQuestions.filter(q => q.part === "Part A: Structure");
    const partB = activeQuestions.filter(q => q.part !== "Part A: Structure");
    activeQuestions = [...shuffle(partA), ...shuffle(partB)];
  }

  userAnswers = {};
  currentIndex = 0;
  startTime = Date.now();

  startScreen.style.display = "none";
  resultScreen.style.display = "none";
  quizScreen.style.display = "grid";
  scrollPageTop();

  qPkgBadge.textContent = activeLabel;
  document.getElementById("sidebar-title").textContent = `Navigator (${activeLabel})`;

  if (mode === "exam") {
    secondsRemaining = Math.max(60, Math.round((activeQuestions.length / 40) * 25 * 60));
    timerBox.style.display = "block";
    updateTimerDisplay();
    startTimer();
  } else {
    timerBox.style.display = "none";
  }

  buildNavigator();
  renderQuestion();
}

function startTimer() {
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    secondsRemaining--;
    updateTimerDisplay();
    if (secondsRemaining <= 0) {
      clearInterval(timerInterval);
      alert("Time is up! Your answers will be submitted automatically.");
      submitQuiz();
    }
  }, 1000);
}

function updateTimerDisplay() {
  const mins = Math.floor(secondsRemaining / 60);
  const secs = secondsRemaining % 60;
  timerDisplay.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function buildNavigator() {
  navigatorGrid.innerHTML = "";
  activeQuestions.forEach((q, idx) => {
    const btn = document.createElement("button");
    btn.className = "nav-item";
    btn.textContent = idx + 1;
    btn.addEventListener("click", () => {
      currentIndex = idx;
      renderQuestion();
      keepCardInView(document.querySelector(".quiz-main"));
    });
    navigatorGrid.appendChild(btn);
  });
}

function updateNavigator() {
  const items = navigatorGrid.querySelectorAll(".nav-item");
  items.forEach((item, idx) => {
    item.classList.toggle("current", idx === currentIndex);
    item.classList.toggle("answered", userAnswers[idx] !== undefined);
  });
}

// Keep the top of the current screen in view (matters on phones, where the page is long)
function scrollPageTop() {
  if (typeof window !== "undefined" && typeof window.scrollTo === "function") window.scrollTo(0, 0);
}
function keepCardInView(el) {
  if (!el || typeof window === "undefined" || typeof el.getBoundingClientRect !== "function" || typeof window.scrollTo !== "function") return;
  const header = document.querySelector(".app-header");
  const offset = (header && header.offsetHeight ? header.offsetHeight : 0) + 20;
  const top = el.getBoundingClientRect().top;
  if (top < offset) window.scrollTo(0, Math.max(0, top + window.scrollY - offset));
}

function renderQuestion() {
  const q = activeQuestions[currentIndex];
  const total = activeQuestions.length;
  const selectedAns = userAnswers[currentIndex];

  qPartBadge.textContent = q.part;
  qTopicBadge.textContent = q.topic;
  qProgressText.textContent = `Question ${currentIndex + 1} of ${total}`;
  progressBarFill.style.width = `${((currentIndex + 1) / total) * 100}%`;

  if (q.part === "Part A: Structure") {
    qInstruction.textContent = "Directions: Choose the one word or phrase that best completes the sentence.";
    qPrompt.textContent = q.question;
  } else {
    qInstruction.textContent = "Directions: Identify the one underlined word or phrase that must be changed for the sentence to be grammatically correct.";
    qPrompt.innerHTML = q.sentenceParts.map(seg => {
      if (seg.underline) {
        return `<span class="we-segment">${seg.text}<span class="we-label">[${seg.label}]</span></span>`;
      }
      return `<span>${seg.text}</span>`;
    }).join("");
  }

  optionsContainer.innerHTML = "";
  const letters = ["A", "B", "C", "D"];

  q.options.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";

    if (selectedAns !== undefined) {
      if (mode === "practice") {
        btn.disabled = true;
        if (idx === q.answer) btn.classList.add("correct");
        else if (idx === selectedAns) btn.classList.add("incorrect");
      } else {
        if (idx === selectedAns) btn.classList.add("selected");
      }
    }

    btn.innerHTML = `<span class="option-letter">${letters[idx]}</span><span>${optText}</span>`;
    btn.addEventListener("click", () => {
      userAnswers[currentIndex] = idx;
      renderQuestion();
    });
    optionsContainer.appendChild(btn);
  });

  if (mode === "practice" && selectedAns !== undefined) {
    const isCorrect = selectedAns === q.answer;
    feedbackBox.style.display = "block";
    feedbackBox.className = `feedback-box ${isCorrect ? "is-correct" : "is-incorrect"}`;
    feedbackHeader.textContent = isCorrect
      ? "✓ Correct!"
      : `✕ Not quite. Answer: (${letters[q.answer]}) ${q.options[q.answer]}`;

    if (q.correction) {
      feedbackCorrection.style.display = "block";
      feedbackCorrection.textContent = `Correction: ${q.correction}`;
    } else {
      feedbackCorrection.style.display = "none";
    }
    feedbackExplanation.innerHTML = renderExplain(q);
  } else {
    feedbackBox.style.display = "none";
  }

  prevBtn.disabled = currentIndex === 0;
  if (currentIndex === total - 1) {
    nextBtn.style.display = "none";
    finishBtn.style.display = "inline-block";
  } else {
    nextBtn.style.display = "inline-block";
    finishBtn.style.display = "none";
  }

  updateNavigator();
}

prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    renderQuestion();
    keepCardInView(document.querySelector(".quiz-main"));
  }
});

nextBtn.addEventListener("click", () => {
  if (currentIndex < activeQuestions.length - 1) {
    currentIndex++;
    renderQuestion();
    keepCardInView(document.querySelector(".quiz-main"));
  }
});

quitBtn.addEventListener("click", () => {
  clearInterval(timerInterval);
  timerBox.style.display = "none";
  quizScreen.style.display = "none";
  renderPackageDropdown();
  startScreen.style.display = "block";
  scrollPageTop();
});

finishBtn.addEventListener("click", confirmAndSubmit);
sidebarSubmitBtn.addEventListener("click", confirmAndSubmit);

function confirmAndSubmit() {
  const answeredCount = Object.keys(userAnswers).length;
  const total = activeQuestions.length;
  if (answeredCount < total) {
    const ok = confirm(`You have answered ${answeredCount} of ${total} questions. Submit now?`);
    if (!ok) return;
  }
  submitQuiz();
}

function submitQuiz() {
  clearInterval(timerInterval);
  timerBox.style.display = "none";
  quizScreen.style.display = "none";
  resultScreen.style.display = "block";
  scrollPageTop();

  const elapsedSeconds = Math.floor((Date.now() - startTime) / 1000);
  const mins = Math.floor(elapsedSeconds / 60);
  const secs = elapsedSeconds % 60;
  document.getElementById("time-taken").textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

  let correctCount = 0;
  activeQuestions.forEach((q, idx) => {
    if (userAnswers[idx] === q.answer) correctCount++;
  });

  const total = activeQuestions.length;
  const proportionalRaw = Math.round((correctCount / total) * 40);
  const scaled = itpScoreTable[proportionalRaw] ?? 31;
  const accuracy = Math.round((correctCount / total) * 100);

  document.getElementById("result-title").textContent = `Practice Results — ${activeLabel}`;
  document.getElementById("scaled-score").textContent = scaled;
  document.getElementById("raw-score").textContent = `${correctCount} / ${total}`;
  document.getElementById("accuracy-pct").textContent = `Accuracy: ${accuracy}%`;

  if (activePackageId !== null) {
    completedPackages[activePackageId] = { scaled, correctCount, total };
    localStorage.setItem("toefl_itp_swe_10pkt_v1", JSON.stringify(completedPackages));
    renderPackageDropdown();
  }

  const nextBtnPkg = document.getElementById("next-package-btn");
  const nextPkg = activePackageId !== null ? testPackages[testPackages.findIndex(p => p.id === activePackageId) + 1] : null;
  if (nextPkg) {
    nextBtnPkg.style.display = "inline-block";
    nextBtnPkg.textContent = `Next: Test ${pad2(nextPkg.id)} →`;
  } else {
    nextBtnPkg.style.display = "none";
  }

  renderReviewList("all");
}

function renderReviewList(filter) {
  const reviewList = document.getElementById("review-list");
  reviewList.innerHTML = "";
  const letters = ["A", "B", "C", "D"];

  activeQuestions.forEach((q, idx) => {
    const userAns = userAnswers[idx];
    const isCorrect = userAns === q.answer;

    if (filter === "correct" && !isCorrect) return;
    if (filter === "incorrect" && isCorrect) return;

    const item = document.createElement("div");
    item.className = `review-item ${isCorrect ? "correct-card" : "incorrect-card"}`;

    const promptText = q.part === "Part A: Structure"
      ? q.question
      : q.sentenceParts.map(s => s.underline ? `<u>${s.text}</u> [${s.label}]` : s.text).join("");

    const userAnsText = userAns !== undefined
      ? `(${letters[userAns]}) ${q.options[userAns]}`
      : "Not answered";

    const correctAnsText = `(${letters[q.answer]}) ${q.options[q.answer]}`;

    item.innerHTML = `
      <div class="review-q-title">Question #${idx + 1} — ${q.part} (${q.topic})</div>
      <p>${promptText}</p>
      <div class="review-meta">
        <strong>Your answer:</strong> <span style="color: ${isCorrect ? '#15803d' : '#b91c1c'}">${userAnsText}</span> |
        <strong>Answer key:</strong> <span style="color: #15803d">${correctAnsText}</span>
        ${q.correction ? ` | <strong>Correction:</strong> ${q.correction}` : ""}
      </div>
      <p style="font-size: 0.92rem; color: #334155;"><strong>Explanation:</strong> ${q.explanation}</p>
      ${q.ex ? `<details class="ex-details"><summary>Show full breakdown</summary>${renderExplain(q)}</details>` : ""}
    `;
    reviewList.appendChild(item);
  });
}

document.querySelectorAll(".pill").forEach(pill => {
  pill.addEventListener("click", () => {
    document.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
    pill.classList.add("active");
    renderReviewList(pill.dataset.reviewFilter);
  });
});

document.getElementById("next-package-btn").addEventListener("click", () => {
  const nextPkg = activePackageId !== null ? testPackages[testPackages.findIndex(p => p.id === activePackageId) + 1] : null;
  if (nextPkg) startSession(nextPkg.id);
});

document.getElementById("restart-btn").addEventListener("click", () => {
  resultScreen.style.display = "none";
  renderPackageDropdown();
  startScreen.style.display = "block";
  scrollPageTop();
});

renderPackageDropdown();
initTopicDropdown();

// ---- Detailed explanation (step-by-step breakdown) ----
function escHtml(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
const ROLE_NAMES = { S: "Subject", V: "Verb", O: "Object", T: "Tested", X: "Extra (cross out)" };
const ROLE_TAGS = { S: "S", V: "V", O: "O", T: "🎯", X: "" };
function renderExplain(q) {
  const ex = q.ex;
  if (!ex) return `<p class="ex-plain"><strong>Explanation:</strong> ${escHtml(q.explanation)}</p>`;
  const L = ["A", "B", "C", "D"];
  const isWE = !!q.sentenceParts;
  const key = L[q.answer];
  const parse = (ex.parse || []).map(([t, r]) => {
    const role = r || "";
    return `<span class="ex-chunk role-${role || "none"}"><span class="ex-chunk-text">${escHtml(t)}</span>${ROLE_TAGS[role] ? `<span class="ex-chunk-tag">${ROLE_TAGS[role]}</span>` : ""}</span>`;
  }).join(" ");
  const used = new Set((ex.parse || []).map(p => p[1]).filter(Boolean));
  const legend = ["S", "V", "O", "T", "X"].filter(r => used.has(r))
    .map(r => `<span class="ex-legend-item role-${r}">${r === "X" ? "grey = cross out" : `${ROLE_TAGS[r]} ${ROLE_NAMES[r]}`}</span>`).join("");
  const tested = (ex.tested || []).map(([r, note]) =>
    `<li><span class="ex-role-pill role-${escHtml(r)}">${escHtml(ROLE_TAGS[r] || r)}</span> ${escHtml(note)}</li>`).join("");
  const others = Object.keys(ex.others || {}).sort().map(i =>
    `<li><strong>${L[i]}</strong> ${escHtml(q.options[i])} <span class="ex-mark">${isWE ? "✓" : "✗"}</span> ${escHtml(ex.others[i])}</li>`).join("");
  const trap = ex.trap ? `
    <div class="ex-sec ex-trap"><div class="ex-h">🪤 The trap</div>
      <div class="ex-trap-line bad">❌ <strong>${escHtml(ex.trap.bad)}</strong>: ${escHtml(ex.trap.badNote)}</div>
      <div class="ex-trap-line good">✅ <strong>${escHtml(ex.trap.good)}</strong>: ${escHtml(ex.trap.goodNote)}</div>
    </div>` : "";
  return `
  <div class="ex">
    <div class="ex-top"><span class="ex-section">${escHtml(q.topic)}</span><span class="ex-correct">✅ Correct: ${key}${isWE && q.correction ? ` (${escHtml(q.correction)})` : ""}</span></div>
    <div class="ex-sec"><div class="ex-h">🧭 Identification</div>
      ${ex.hint ? `<div class="ex-hint">💡 ${escHtml(ex.hint)}</div>` : ""}
      <div class="ex-parse">${parse}</div>
      ${legend ? `<div class="ex-legend">${legend}</div>` : ""}
    </div>
    ${tested ? `<div class="ex-sec"><div class="ex-h">🎯 Tested</div><ul class="ex-list">${tested}</ul></div>` : ""}
    ${ex.check ? `<div class="ex-check">✅ Check first: ${escHtml(ex.check)}</div>` : ""}
    ${ex.rule ? `<div class="ex-sec"><div class="ex-h">📘 Rule</div><p>${escHtml(ex.rule)}</p></div>` : ""}
    ${ex.why ? `<div class="ex-sec"><div class="ex-h">💬 Why ${key}</div><p>${escHtml(ex.why)}</p></div>` : ""}
    <div class="ex-sec"><div class="ex-h">✅ Corrected sentence</div><p class="ex-full">${escHtml(q.full || "")}</p></div>
    ${trap}
    ${others ? `<div class="ex-sec"><div class="ex-h">🔎 ${isWE ? "Why the other underlined parts are correct" : "Why the other options are wrong"}</div><ul class="ex-list">${others}</ul></div>` : ""}
  </div>`;
}
