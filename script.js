/**
 * LOGIKA UTAMA APLIKASI UJIAN ONLINE SD
 * Timer berbasis timestamp, LocalStorage, Navigasi 20 Soal, Penilaian, Koreksi & Cetak
 */

const STORAGE_KEY = "ujian_online_sd_ipas_v1";

const DEFAULT_STATE = {
  studentName: "",
  studentClass: "IV / Fase B",
  status: "idle", // "idle" | "in_progress" | "completed"
  finishReason: null, // null | "submitted" | "timeout"
  currentIndex: 0,
  answers: {}, // { [questionId]: value }
  startTime: null, // epoch ms
  endTime: null, // epoch ms (startTime + 1800000)
  finishedAt: null, // epoch ms
  warning5Shown: false,
  warning1Shown: false,
  result: null
};

let state = loadState();
let timerInterval = null;
let isFinishing = false;
let activeCorrectionFilter = "all";

/* ================= ELEMEN DOM ================= */
const el = {
  landingPage: document.getElementById("landing-page"),
  examPage: document.getElementById("exam-page"),
  resultPage: document.getElementById("result-page"),

  startForm: document.getElementById("start-form"),
  studentNameInput: document.getElementById("student-name"),
  studentClassInput: document.getElementById("student-class"),
  nameError: document.getElementById("name-error"),
  resumeNotice: document.getElementById("resume-notice"),
  btnContinueExam: document.getElementById("btn-continue-exam"),
  btnResetLanding: document.getElementById("btn-reset-landing"),

  displayName: document.getElementById("display-student-name"),
  displayClass: document.getElementById("display-student-class"),
  timerBox: document.getElementById("timer-box"),
  timerDisplay: document.getElementById("timer-display"),
  warningBanner: document.getElementById("time-warning-banner"),
  activeQIndicator: document.getElementById("active-q-indicator"),
  progressPercent: document.getElementById("progress-percent"),
  progressFill: document.getElementById("progress-bar-fill"),

  qNumberBadge: document.getElementById("q-number-badge"),
  qTypeBadge: document.getElementById("q-type-badge"),
  qSavedBadge: document.getElementById("q-saved-badge"),
  qVisualContainer: document.getElementById("q-visual-container"),
  qPrompt: document.getElementById("q-prompt"),
  qInstruction: document.getElementById("q-instruction"),
  qAnswerArea: document.getElementById("q-answer-area"),

  btnPrev: document.getElementById("btn-prev"),
  btnNext: document.getElementById("btn-next"),
  btnOpenFinish: document.getElementById("btn-open-finish"),

  statTotal: document.getElementById("stat-total"),
  statAnswered: document.getElementById("stat-answered"),
  statUnanswered: document.getElementById("stat-unanswered"),
  questionNavGrid: document.getElementById("question-nav-grid"),

  finishModal: document.getElementById("finish-modal"),
  modalAnsweredCount: document.getElementById("modal-answered-count"),
  modalUnansweredCount: document.getElementById("modal-unanswered-count"),
  btnCancelFinish: document.getElementById("btn-cancel-finish"),
  btnConfirmFinish: document.getElementById("btn-confirm-finish"),

  timeoutModal: document.getElementById("timeout-modal"),
  btnViewTimeoutResult: document.getElementById("btn-view-timeout-result"),

  resultStatusBadge: document.getElementById("result-status-badge"),
  resName: document.getElementById("res-name"),
  resClass: document.getElementById("res-class"),
  resDuration: document.getElementById("res-duration"),
  finalScoreValue: document.getElementById("final-score-value"),
  scoreEncouragement: document.getElementById("score-encouragement"),
  resCorrect: document.getElementById("res-correct"),
  resWrong: document.getElementById("res-wrong"),
  resBlank: document.getElementById("res-blank"),
  resTotal: document.getElementById("res-total"),
  correctionList: document.getElementById("correction-list"),

  btnPrintResult: document.getElementById("btn-print-result"),
  btnJumpCorrection: document.getElementById("btn-jump-correction"),
  btnBackHome: document.getElementById("btn-back-home")
};

/* ================= STORAGE & ROUTING ================= */
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      answers: parsed.answers && typeof parsed.answers === "object" ? parsed.answers : {}
    };
  } catch (err) {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn("Gagal menyimpan ke LocalStorage:", err);
  }
}

function showPage(pageName) {
  el.landingPage.classList.remove("active");
  el.examPage.classList.remove("active");
  el.resultPage.classList.remove("active");

  if (pageName === "landing") {
    el.landingPage.classList.add("active");
  } else if (pageName === "exam") {
    el.examPage.classList.add("active");
  } else if (pageName === "result") {
    el.resultPage.classList.add("active");
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ================= LANDING PAGE ================= */
function initLanding() {
  if (state.studentName) {
    el.studentNameInput.value = state.studentName;
  }
  if (state.studentClass) {
    el.studentClassInput.value = state.studentClass;
  }

  if (state.status === "completed" && state.result) {
    renderResultPage();
    showPage("result");
    return;
  }

  if (state.status === "in_progress" && state.endTime) {
    const rem = Math.floor((state.endTime - Date.now()) / 1000);
    if (rem <= 0) {
      finishExam("timeout", true);
      return;
    }
    el.resumeNotice.classList.remove("hidden");
  } else {
    el.resumeNotice.classList.add("hidden");
  }

  showPage("landing");
}

function startNewExam(name, studentClass) {
  const now = Date.now();
  state = {
    ...structuredClone(DEFAULT_STATE),
    studentName: name,
    studentClass: studentClass || "IV / Fase B",
    status: "in_progress",
    finishReason: null,
    currentIndex: 0,
    answers: {},
    startTime: now,
    endTime: now + EXAM_CONFIG.durationSeconds * 1000,
    warning5Shown: false,
    warning1Shown: false,
    result: null
  };
  isFinishing = false;
  saveState();
  enterExamMode();
}

function enterExamMode() {
  el.displayName.textContent = state.studentName;
  el.displayClass.textContent = state.studentClass;
  showPage("exam");
  renderQuestion(state.currentIndex);
  renderNavigationAndStats();
  startTimerLoop();
}

/* ================= TIMER TIMESTAMP ================= */
function formatHMS(totalSeconds) {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  return `${String(hrs).padStart(2, "0")} : ${String(mins).padStart(2, "0")} : ${String(secs).padStart(2, "0")}`;
}

function startTimerLoop() {
  if (timerInterval) clearInterval(timerInterval);
  tickTimer();
  timerInterval = setInterval(tickTimer, 250);
}

function tickTimer() {
  if (state.status !== "in_progress" || !state.endTime) return;

  const remainingMs = state.endTime - Date.now();
  const remainingSec = Math.max(0, Math.ceil(remainingMs / 1000));
  el.timerDisplay.textContent = formatHMS(remainingSec);

  el.timerBox.classList.remove("warning-5m", "warning-1m");

  if (remainingSec <= 60 && remainingSec > 0) {
    el.timerBox.classList.add("warning-1m");
    showWarningBanner("level-1", "Peringatan: Waktu tersisa kurang dari 1 menit! Segera periksa jawabanmu.");
    if (!state.warning1Shown) {
      state.warning1Shown = true;
      saveState();
    }
  } else if (remainingSec <= 300 && remainingSec > 60) {
    el.timerBox.classList.add("warning-5m");
    showWarningBanner("level-5", "Perhatian: Sisa waktu ujian tinggal 5 menit.");
    if (!state.warning5Shown) {
      state.warning5Shown = true;
      saveState();
    }
  }

  if (remainingMs <= 0) {
    clearInterval(timerInterval);
    el.timerDisplay.textContent = "00 : 00 : 00";
    finishExam("timeout", false);
  }
}

function showWarningBanner(levelClass, message) {
  el.warningBanner.className = `warning-banner ${levelClass}`;
  el.warningBanner.textContent = message;
  el.warningBanner.classList.remove("hidden");
}

/* ================= STATUS JAWABAN ================= */
function isQuestionAnswered(question, rawAnswer) {
  if (rawAnswer === undefined || rawAnswer === null) return false;

  if (question.type === "single" || question.type === "short" || question.type === "essay") {
    return typeof rawAnswer === "string" && rawAnswer.trim().length > 0;
  }

  if (question.type === "multiple") {
    return Array.isArray(rawAnswer) && rawAnswer.length > 0;
  }

  if (question.type === "matching") {
    if (typeof rawAnswer !== "object") return false;
    return question.items.every((item) => Boolean(rawAnswer[item.id]));
  }

  return false;
}

function getStats() {
  let answered = 0;
  for (const q of QUESTIONS) {
    if (isQuestionAnswered(q, state.answers[q.id])) {
      answered++;
    }
  }
  const total = EXAM_CONFIG.totalQuestions;
  return {
    total,
    answered,
    unanswered: total - answered
  };
}

function updateQuestionStatusBadge(question) {
  const done = isQuestionAnswered(question, state.answers[question.id]);
  el.qSavedBadge.textContent = done ? "Sudah Dijawab" : "Belum Dijawab";
  el.qSavedBadge.className = `q-status-pill ${done ? "answered" : "unanswered"}`;
}

function renderNavigationAndStats() {
  const stats = getStats();
  el.statTotal.textContent = stats.total;
  el.statAnswered.textContent = stats.answered;
  el.statUnanswered.textContent = stats.unanswered;

  const pct = Math.round((stats.answered / stats.total) * 100);
  el.progressPercent.textContent = `${pct}% Terjawab (${stats.answered}/${stats.total})`;
  el.progressFill.style.width = `${pct}%`;
  el.activeQIndicator.textContent = `Soal ${state.currentIndex + 1} dari ${stats.total}`;

  el.questionNavGrid.innerHTML = "";
  QUESTIONS.forEach((q, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = String(q.id);
    btn.className = "nav-num-btn";
    if (isQuestionAnswered(q, state.answers[q.id])) {
      btn.classList.add("is-answered");
    }
    if (idx === state.currentIndex) {
      btn.classList.add("is-current");
    }
    btn.setAttribute("aria-label", `Ke soal nomor ${q.id}`);
    btn.addEventListener("click", () => {
      state.currentIndex = idx;
      saveState();
      renderQuestion(idx);
      renderNavigationAndStats();
    });
    el.questionNavGrid.appendChild(btn);
  });
}

/* ================= RENDER PERTANYAAN ================= */
function renderQuestion(index) {
  const q = QUESTIONS[index];
  if (!q) return;

  el.qNumberBadge.textContent = `SOAL NO. ${q.id}`;
  el.qTypeBadge.textContent = `${q.typeLabel} • ${q.topic}`;
  el.qPrompt.textContent = q.prompt;
  updateQuestionStatusBadge(q);

  if (q.visualSvg) {
    el.qVisualContainer.innerHTML = q.visualSvg;
    el.qVisualContainer.classList.remove("hidden");
  } else {
    el.qVisualContainer.innerHTML = "";
    el.qVisualContainer.classList.add("hidden");
  }

  el.qAnswerArea.innerHTML = "";
  const currentAns = state.answers[q.id];

  if (q.type === "single") {
    el.qInstruction.textContent = "Pilih satu jawaban yang paling tepat.";
    const list = document.createElement("div");
    list.className = "options-list";

    q.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isSelected = currentAns === opt.key;
      btn.className = `option-card ${isSelected ? "selected" : ""}`;
      btn.innerHTML = `<span class="option-key">${opt.key}</span><span>${opt.text}</span>`;
      btn.addEventListener("click", () => {
        state.answers[q.id] = opt.key;
        saveState();
        renderQuestion(index);
        renderNavigationAndStats();
      });
      list.appendChild(btn);
    });
    el.qAnswerArea.appendChild(list);
  } else if (q.type === "multiple") {
    el.qInstruction.textContent = "Pilih semua jawaban yang benar (dapat lebih dari satu).";
    const selectedSet = new Set(Array.isArray(currentAns) ? currentAns : []);
    const list = document.createElement("div");
    list.className = "options-list";

    q.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isSelected = selectedSet.has(opt.key);
      btn.className = `option-card ${isSelected ? "selected" : ""}`;
      btn.setAttribute("aria-pressed", String(isSelected));
      btn.innerHTML = `<span class="option-key">${isSelected ? "✓" : opt.key}</span><span>${opt.text}</span>`;
      btn.addEventListener("click", () => {
        const nextSet = new Set(Array.isArray(state.answers[q.id]) ? state.answers[q.id] : []);
        if (nextSet.has(opt.key)) {
          nextSet.delete(opt.key);
        } else {
          nextSet.add(opt.key);
        }
        state.answers[q.id] = Array.from(nextSet).sort();
        saveState();
        renderQuestion(index);
        renderNavigationAndStats();
      });
      list.appendChild(btn);
    });
    el.qAnswerArea.appendChild(list);
  } else if (q.type === "matching") {
    el.qInstruction.textContent = "Pilih huruf pasangan yang sesuai untuk setiap nomor.";
    const mapAns = typeof currentAns === "object" && currentAns !== null ? { ...currentAns } : {};
    const list = document.createElement("div");
    list.className = "matching-list";

    q.items.forEach((item) => {
      const row = document.createElement("div");
      row.className = "matching-row";

      const label = document.createElement("div");
      label.className = "matching-prompt";
      label.textContent = item.label;

      const select = document.createElement("select");
      select.className = "matching-select";
      select.setAttribute("aria-label", `Pasangan untuk ${item.label}`);

      const defaultOpt = document.createElement("option");
      defaultOpt.value = "";
      defaultOpt.textContent = "-- Pilih Pasangan --";
      select.appendChild(defaultOpt);

      q.choices.forEach((ch) => {
        const o = document.createElement("option");
        o.value = ch.key;
        o.textContent = ch.text;
        if (mapAns[item.id] === ch.key) o.selected = true;
        select.appendChild(o);
      });

      select.addEventListener("change", () => {
        const updated = typeof state.answers[q.id] === "object" && state.answers[q.id] !== null
          ? { ...state.answers[q.id] }
          : {};
        if (select.value) {
          updated[item.id] = select.value;
        } else {
          delete updated[item.id];
        }
        state.answers[q.id] = updated;
        saveState();
        updateQuestionStatusBadge(q);
        renderNavigationAndStats();
      });

      row.appendChild(label);
      row.appendChild(select);
      list.appendChild(row);
    });
    el.qAnswerArea.appendChild(list);
  } else if (q.type === "short") {
    el.qInstruction.textContent = "Tuliskan jawaban singkat dan tepat.";
    const input = document.createElement("input");
    input.type = "text";
    input.className = "short-input";
    input.placeholder = q.placeholder || "Ketik jawabanmu...";
    input.value = typeof currentAns === "string" ? currentAns : "";
    input.addEventListener("input", () => {
      state.answers[q.id] = input.value;
      saveState();
      updateQuestionStatusBadge(q);
      renderNavigationAndStats();
    });
    el.qAnswerArea.appendChild(input);
  } else if (q.type === "essay") {
    el.qInstruction.textContent = "Tuliskan jawaban dengan jelas dan lengkap menggunakan kalimatmu sendiri.";
    const textarea = document.createElement("textarea");
    textarea.className = "essay-textarea";
    textarea.placeholder = q.placeholder || "Tuliskan uraian jawabanmu...";
    textarea.value = typeof currentAns === "string" ? currentAns : "";
    textarea.addEventListener("input", () => {
      state.answers[q.id] = textarea.value;
      saveState();
      updateQuestionStatusBadge(q);
      renderNavigationAndStats();
    });
    el.qAnswerArea.appendChild(textarea);
  }

  el.btnPrev.disabled = index === 0;
  el.btnNext.disabled = index === QUESTIONS.length - 1;
}

/* ================= PENILAIAN & PENYELESAIAN UJIAN ================= */
function normalizeText(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

function evaluateSingleQuestion(q, rawAns) {
  if (!isQuestionAnswered(q, rawAns)) {
    return { status: "unanswered", points: 0 };
  }

  if (q.type === "single") {
    const ok = rawAns === q.correctAnswer;
    return { status: ok ? "correct" : "wrong", points: ok ? EXAM_CONFIG.pointsPerQuestion : 0 };
  }

  if (q.type === "multiple") {
    const userArr = [...rawAns].sort();
    const keyArr = [...q.correctAnswer].sort();
    const ok = userArr.length === keyArr.length && userArr.every((v, i) => v === keyArr[i]);
    return { status: ok ? "correct" : "wrong", points: ok ? EXAM_CONFIG.pointsPerQuestion : 0 };
  }

  if (q.type === "matching") {
    const ok = q.items.every((it) => rawAns[it.id] === q.correctAnswer[it.id]);
    return { status: ok ? "correct" : "wrong", points: ok ? EXAM_CONFIG.pointsPerQuestion : 0 };
  }

  if (q.type === "short") {
    const norm = normalizeText(rawAns);
    const ok = (q.acceptedAnswers || []).some((acc) => normalizeText(acc) === norm);
    return { status: ok ? "correct" : "wrong", points: ok ? EXAM_CONFIG.pointsPerQuestion : 0 };
  }

  if (q.type === "essay") {
    const norm = normalizeText(rawAns);
    const matchedKeywords = (q.keywords || []).filter((kw) => norm.includes(normalizeText(kw)));
    const ok = norm.length >= 25 && matchedKeywords.length >= 3;
    return { status: ok ? "correct" : "wrong", points: ok ? EXAM_CONFIG.pointsPerQuestion : 0 };
  }

  return { status: "wrong", points: 0 };
}

function calculateExamResult() {
  let correctCount = 0;
  let wrongCount = 0;
  let blankCount = 0;

  const details = QUESTIONS.map((q) => {
    const userAns = state.answers[q.id];
    const evalRes = evaluateSingleQuestion(q, userAns);
    if (evalRes.status === "correct") correctCount++;
    else if (evalRes.status === "wrong") wrongCount++;
    else blankCount++;

    return {
      questionId: q.id,
      userAnswer: userAns,
      status: evalRes.status,
      points: evalRes.points
    };
  });

  const total = EXAM_CONFIG.totalQuestions;
  const finalScore = Math.round((correctCount / total) * 100);

  return {
    correctCount,
    wrongCount,
    blankCount,
    totalQuestions: total,
    finalScore,
    details
  };
}

function finishExam(reason, skipTimeoutModal) {
  if (isFinishing || state.status === "completed") return;
  isFinishing = true;

  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }

  el.finishModal.classList.add("hidden");

  const finishedAt = Date.now();
  const result = calculateExamResult();

  state.status = "completed";
  state.finishReason = reason;
  state.finishedAt = finishedAt;
  state.result = result;
  saveState();

  if (reason === "timeout" && !skipTimeoutModal) {
    el.timeoutModal.classList.remove("hidden");
  } else {
    renderResultPage();
    showPage("result");
  }
}

/* ================= HALAMAN HASIL & KOREKSI ================= */
function formatUserAnswerDisplay(q, rawAns) {
  if (!isQuestionAnswered(q, rawAns)) {
    return "Tidak dijawab";
  }

  if (q.type === "single") {
    const found = q.options.find((o) => o.key === rawAns);
    return found ? `${found.key}. ${found.text}` : String(rawAns);
  }

  if (q.type === "multiple") {
    return rawAns
      .map((k) => {
        const found = q.options.find((o) => o.key === k);
        return found ? `${found.key}. ${found.text}` : k;
      })
      .join(" | ");
  }

  if (q.type === "matching") {
    return q.items
      .map((it) => `${it.label} → ${rawAns[it.id] || "-"}`)
      .join(" ; ");
  }

  return String(rawAns).trim();
}

function formatCorrectAnswerDisplay(q) {
  if (q.type === "single") {
    const found = q.options.find((o) => o.key === q.correctAnswer);
    return found ? `${found.key}. ${found.text}` : q.correctAnswer;
  }

  if (q.type === "multiple") {
    return q.correctAnswer
      .map((k) => {
        const found = q.options.find((o) => o.key === k);
        return found ? `${found.key}. ${found.text}` : k;
      })
      .join(" | ");
  }

  if (q.type === "matching") {
    return q.items
      .map((it) => `${it.label} → ${q.correctAnswer[it.id]}`)
      .join(" ; ");
  }

  return q.correctDisplay || "-";
}

function formatElapsedDuration() {
  if (!state.startTime || !state.finishedAt) return "-";
  const diffSec = Math.max(1, Math.min(EXAM_CONFIG.durationSeconds, Math.round((state.finishedAt - state.startTime) / 1000)));
  const m = Math.floor(diffSec / 60);
  const s = diffSec % 60;
  return `${m} menit ${s} detik`;
}

function renderResultPage() {
  const res = state.result || calculateExamResult();

  el.resName.textContent = state.studentName || "-";
  el.resClass.textContent = state.studentClass || "IV / Fase B";
  el.resDuration.textContent = formatElapsedDuration();

  const isTimeout = state.finishReason === "timeout";
  el.resultStatusBadge.textContent = isTimeout ? "WAKTU HABIS" : "SELESAI";
  el.resultStatusBadge.className = `status-badge ${isTimeout ? "timeout" : ""}`;

  el.finalScoreValue.textContent = String(res.finalScore);
  el.resCorrect.textContent = String(res.correctCount);
  el.resWrong.textContent = String(res.wrongCount);
  el.resBlank.textContent = String(res.blankCount);
  el.resTotal.textContent = String(res.totalQuestions);

  if (res.finalScore >= 85) {
    el.scoreEncouragement.textContent = "Luar biasa! Pemahamanmu sangat mantap. Terus pertahankan prestasimu!";
  } else if (res.finalScore >= 70) {
    el.scoreEncouragement.textContent = "Bagus sekali! Pelajari kembali pembahasan soal yang masih keliru agar makin hebat.";
  } else {
    el.scoreEncouragement.textContent = "Tetap semangat! Setiap kesalahan adalah langkah belajar untuk menjadi lebih baik.";
  }

  renderCorrectionCards(res.details);
}

function renderCorrectionCards(details) {
  el.correctionList.innerHTML = "";
  const filtered = details.filter((d) => activeCorrectionFilter === "all" || d.status === activeCorrectionFilter);

  if (filtered.length === 0) {
    el.correctionList.innerHTML = `<div class="card"><p>Tidak ada soal pada kategori filter ini.</p></div>`;
    return;
  }

  filtered.forEach((item) => {
    const q = QUESTIONS.find((x) => x.id === item.questionId);
    const card = document.createElement("article");
    card.className = `card correction-card status-${item.status}`;

    const labelMap = {
      correct: "Benar (+5 Poin)",
      wrong: "Salah (0 Poin)",
      unanswered: "Tidak Dijawab (0 Poin)"
    };

    const userAnsText = formatUserAnswerDisplay(q, item.userAnswer);
    const keyAnsText = formatCorrectAnswerDisplay(q);

    card.innerHTML = `
      <div class="corr-head">
        <div>
          <span class="q-badge">SOAL NO. ${q.id}</span>
          <span class="q-type">${q.typeLabel}</span>
        </div>
        <span class="corr-tag ${item.status}">${labelMap[item.status]}</span>
      </div>
      <p class="corr-q">${q.prompt}</p>
      <div class="corr-ans-grid">
        <div class="corr-box">
          <strong>Jawaban Kamu</strong>
          <span>${userAnsText}</span>
        </div>
        <div class="corr-box">
          <strong>Kunci Jawaban</strong>
          <span>${keyAnsText}</span>
        </div>
      </div>
      <div class="pembahasan-box">
        <strong>Pembahasan:</strong> ${q.explanation}
      </div>
    `;
    el.correctionList.appendChild(card);
  });
}

/* ================= EVENT LISTENERS ================= */
el.startForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const nameVal = el.studentNameInput.value.trim();
  const classVal = el.studentClassInput.value.trim() || "IV / Fase B";

  if (!nameVal) {
    el.nameError.textContent = "Nama peserta wajib diisi sebelum memulai ujian.";
    el.studentNameInput.focus();
    return;
  }

  el.nameError.textContent = "";
  startNewExam(nameVal, classVal);
});

el.btnContinueExam.addEventListener("click", () => {
  enterExamMode();
});

el.btnResetLanding.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  state = structuredClone(DEFAULT_STATE);
  el.resumeNotice.classList.add("hidden");
  el.studentNameInput.value = "";
});

el.btnPrev.addEventListener("click", () => {
  if (state.currentIndex > 0) {
    state.currentIndex--;
    saveState();
    renderQuestion(state.currentIndex);
    renderNavigationAndStats();
  }
});

el.btnNext.addEventListener("click", () => {
  if (state.currentIndex < QUESTIONS.length - 1) {
    state.currentIndex++;
    saveState();
    renderQuestion(state.currentIndex);
    renderNavigationAndStats();
  }
});

el.btnOpenFinish.addEventListener("click", () => {
  const stats = getStats();
  el.modalAnsweredCount.textContent = String(stats.answered);
  el.modalUnansweredCount.textContent = String(stats.unanswered);
  el.finishModal.classList.remove("hidden");
});

el.btnCancelFinish.addEventListener("click", () => {
  el.finishModal.classList.add("hidden");
});

el.btnConfirmFinish.addEventListener("click", () => {
  finishExam("submitted", false);
});

el.btnViewTimeoutResult.addEventListener("click", () => {
  el.timeoutModal.classList.add("hidden");
  renderResultPage();
  showPage("result");
});

el.btnPrintResult.addEventListener("click", () => {
  window.print();
});

el.btnJumpCorrection.addEventListener("click", () => {
  document.getElementById("correction-section").scrollIntoView({ behavior: "smooth" });
});

el.btnBackHome.addEventListener("click", () => {
  saveState();
  el.studentNameInput.value = state.studentName || "";
  el.studentClassInput.value = state.studentClass || "IV / Fase B";
  el.resumeNotice.classList.add("hidden");
  showPage("landing");
});

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCorrectionFilter = btn.dataset.filter || "all";
    const res = state.result || calculateExamResult();
    renderCorrectionCards(res.details);
  });
});

window.addEventListener("storage", (e) => {
  if (e.key === STORAGE_KEY) {
    state = loadState();
    if (state.status === "completed" && !el.resultPage.classList.contains("active")) {
      renderResultPage();
      showPage("result");
    }
  }
});

initLanding();
