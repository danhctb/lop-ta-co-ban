(function () {
  "use strict";

  const DATA = window.COURSE_DATA;
  const DAY_MS = 24 * 60 * 60 * 1000;

  // State
  const params = new URLSearchParams(window.location.search);
  let currentUser = localStorage.getItem("lop_ta_active_user") || "quan";
  let currentBuoi = parseInt(params.get("buoi") || "4", 10);
  if (!DATA.lessons.some(l => l.buoi === currentBuoi)) currentBuoi = 4;
  let currentTab = params.get("tab") === "read" ? "read" : "srs";
  let currentScope = "cumulative"; // "cumulative" | "only"

  let sessionQueue = []; // array of { cardId, dir: "en-vi"|"vi-en", card }
  let sessionDone = 0;
  let currentItem = null;
  let isRevealed = false;
  let practiceExtraMode = false;

  // Reading state
  let currentReadBuoi = DATA.readings[currentBuoi] ? currentBuoi : 4;
  let compSelected = {};
  let preSelected = {};

  // Elements
  const elBuoiSelect = document.getElementById("buoi-select");
  const elTabSrs = document.getElementById("tab-srs");
  const elTabRead = document.getElementById("tab-read");
  const elPanelSrs = document.getElementById("panel-srs");
  const elPanelRead = document.getElementById("panel-read");
  const elScopeCum = document.getElementById("scope-cumulative");
  const elScopeOnly = document.getElementById("scope-only");

  // Speech helper
  function pickEnglishVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    return (
      voices.find(v => /^en-GB/i.test(v.lang)) ||
      voices.find(v => /^en-US/i.test(v.lang)) ||
      voices.find(v => /^en/i.test(v.lang)) ||
      null
    );
  }

  function speak(text, rate = 1.0, onEnd) {
    if (!("speechSynthesis" in window) || !text) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const v = pickEnglishVoice();
    if (v) u.voice = v;
    u.lang = v ? v.lang : "en-GB";
    u.rate = rate;
    if (onEnd) {
      u.onend = onEnd;
      u.onerror = onEnd;
    }
    window.speechSynthesis.speak(u);
  }

  function stopSpeech() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    document.querySelectorAll(".sentence.speaking").forEach(el => el.classList.remove("speaking"));
  }

  // Storage helpers
  function storageKey(user) {
    return `lop_ta_srs_${user}`;
  }

  function loadProgress(user) {
    try {
      const raw = localStorage.getItem(storageKey(user));
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveProgress(user, prog) {
    localStorage.setItem(storageKey(user), JSON.stringify(prog));
  }

  function itemKey(cardId, dir) {
    return `${cardId}::${dir}`;
  }

  // SRS algorithm (matches spaced intervals: 1 -> 3 -> 7 -> 14 -> 30 days)
  function previewIntervalDays(rec, grade) {
    const reps = rec ? rec.reps || 0 : 0;
    const prev = rec ? rec.interval || 0 : 0;
    if (grade === 1) return 0; // re-queue immediately in same session
    if (grade === 2) return Math.max(1, prev ? Math.round(prev * 1.1) : 1);
    if (grade === 3) {
      if (reps === 0) return 1;
      if (reps === 1) return 3;
      if (reps === 2) return 7;
      if (reps === 3) return 14;
      return Math.min(60, Math.round(prev * 2));
    }
    // grade 4 (Easy)
    if (reps === 0) return 4;
    if (reps === 1) return 10;
    return Math.min(90, Math.round((prev || 4) * 2.5));
  }

  function formatInterval(days) {
    if (days <= 0) return "Ôn lại ngay";
    if (days === 1) return "1 ngày";
    return `${days} ngày`;
  }

  function applyGrade(cardId, dir, grade) {
    const prog = loadProgress(currentUser);
    const k = itemKey(cardId, dir);
    const rec = prog[k] || { reps: 0, interval: 0, due: 0, lapses: 0 };
    const days = previewIntervalDays(rec, grade);
    if (grade === 1) {
      rec.reps = 0;
      rec.interval = 0;
      rec.lapses = (rec.lapses || 0) + 1;
      rec.due = Date.now();
    } else {
      rec.reps = (rec.reps || 0) + 1;
      rec.interval = days;
      rec.due = Date.now() + days * DAY_MS;
    }
    prog[k] = rec;
    saveProgress(currentUser, prog);
  }

  function getLessonCards(buoi, scope) {
    const meta = DATA.lessons.find(l => l.buoi === buoi);
    if (meta && meta.type === "review" && meta.range) {
      const [lo, hi] = meta.range;
      return DATA.cards.filter(c => c.buoi >= lo && c.buoi <= hi);
    }
    if (scope === "only") {
      return DATA.cards.filter(c => c.buoi === buoi);
    }
    return DATA.cards.filter(c => c.buoi <= buoi);
  }

  function buildQueue(forceAll = false) {
    const prog = loadProgress(currentUser);
    const now = Date.now();
    const cards = getLessonCards(currentBuoi, currentScope);
    const items = [];

    cards.forEach(card => {
      ["en-vi", "vi-en"].forEach(dir => {
        const k = itemKey(card.id, dir);
        const rec = prog[k];
        if (forceAll || !rec || rec.due <= now) {
          items.push({ cardId: card.id, dir, card, isNew: !rec, isDue: !!rec });
        }
      });
    });

    // Prioritize current lesson new words first, then due reviews, then older new words
    items.sort((a, b) => {
      const aScore = a.isDue ? 0 : (a.card.buoi === currentBuoi ? 1 : 2);
      const bScore = b.isDue ? 0 : (b.card.buoi === currentBuoi ? 1 : 2);
      if (aScore !== bScore) return aScore - bScore;
      if (a.card.buoi !== b.card.buoi) return b.card.buoi - a.card.buoi;
      return a.dir === "en-vi" ? -1 : 1;
    });

    sessionQueue = items;
    sessionDone = 0;
    practiceExtraMode = forceAll;
    renderSrsBanner(cards);
    renderStats();
    renderWordList(cards);
    showNextCard();
  }

  function renderSrsBanner(cards) {
    const meta = DATA.lessons.find(l => l.buoi === currentBuoi);
    const scopeText =
      meta && meta.type === "review"
        ? `Chế độ ôn tổng hợp (Buổi ${meta.range[0]}–${meta.range[1]})`
        : currentScope === "cumulative"
        ? `Ôn tích lũy đến Buổi ${currentBuoi} (${cards.length} từ × 2 chiều = ${cards.length * 2} thẻ)`
        : `Chỉ học từ mới Buổi ${currentBuoi} (${cards.length} từ × 2 chiều = ${cards.length * 2} thẻ)`;
    const userName = currentUser === "quan" ? "Quân" : "Đăng";
    document.getElementById("srs-lesson-banner").innerHTML =
      `<strong>${meta ? `Buổi ${meta.buoi}: ${meta.title}` : ""}</strong> · ${scopeText} · Tiến độ riêng của <strong>${userName}</strong>.`;
  }

  function renderStats() {
    const prog = loadProgress(currentUser);
    const cards = getLessonCards(currentBuoi, currentScope);
    let mastered = 0;
    cards.forEach(card => {
      ["en-vi", "vi-en"].forEach(dir => {
        const rec = prog[itemKey(card.id, dir)];
        if (rec && rec.interval >= 3) mastered += 1;
      });
    });
    document.getElementById("stat-due").textContent = sessionQueue.length;
    document.getElementById("stat-done").textContent = sessionDone;
    document.getElementById("stat-mastered").textContent = `${mastered}/${cards.length * 2}`;
  }

  function showNextCard() {
    const stage = document.getElementById("srs-stage");
    const done = document.getElementById("srs-done");
    if (sessionQueue.length === 0) {
      stage.classList.add("hidden");
      done.classList.remove("hidden");
      document.getElementById("done-summary").textContent =
        `${currentUser === "quan" ? "Quân" : "Đăng"} đã ôn xong ${sessionDone} thẻ trong lượt này. Mai mở lại link là có thẻ đến hạn mới!`;
      return;
    }

    stage.classList.remove("hidden");
    done.classList.add("hidden");

    currentItem = sessionQueue[0];
    isRevealed = false;
    const { card, dir, isNew } = currentItem;

    document.getElementById("card-dir").textContent = dir === "en-vi" ? "Anh → Việt" : "Việt → Anh";
    document.getElementById("card-buoi").textContent = `Buổi ${card.buoi}`;
    document.getElementById("card-status").textContent = isNew ? "Thẻ mới" : "Đến hạn ôn";

    const frontWord = document.getElementById("front-word");
    const frontIpa = document.getElementById("front-ipa");
    const frontAudio = document.getElementById("front-audio");
    const typeWrap = document.getElementById("type-check-wrap");
    const typeInput = document.getElementById("type-input");
    const typeFeedback = document.getElementById("type-feedback");

    document.getElementById("card-back").classList.add("hidden");
    document.getElementById("btn-reveal").classList.remove("hidden");
    document.getElementById("grade-row").classList.add("hidden");

    typeInput.value = "";
    typeFeedback.textContent = "";
    typeFeedback.className = "type-feedback";

    if (dir === "en-vi") {
      frontWord.textContent = card.en;
      frontIpa.textContent = card.ipa || "";
      frontAudio.classList.remove("hidden");
      typeWrap.classList.add("hidden");
      document.getElementById("back-answer").textContent = card.vi;
      document.getElementById("back-ipa").textContent = "";
      document.getElementById("back-audio").classList.add("hidden");
      // Auto speak gently when English is on front
      setTimeout(() => speak(card.speakText || card.en, 0.95), 80);
    } else {
      frontWord.textContent = card.vi;
      frontIpa.textContent = "";
      frontAudio.classList.add("hidden");
      typeWrap.classList.remove("hidden");
      document.getElementById("back-answer").textContent = card.en;
      document.getElementById("back-ipa").textContent = card.ipa || "";
      document.getElementById("back-audio").classList.remove("hidden");
    }

    const tipEl = document.getElementById("back-tip");
    if (card.tip) {
      tipEl.textContent = `💡 ${card.tip}`;
      tipEl.classList.remove("hidden");
    } else {
      tipEl.classList.add("hidden");
    }

    const exEl = document.getElementById("back-example");
    if (card.example) {
      document.getElementById("example-text").textContent = card.example;
      exEl.classList.remove("hidden");
    } else {
      exEl.classList.add("hidden");
    }

    // Update interval labels on grade buttons
    const rec = loadProgress(currentUser)[itemKey(card.id, dir)];
    document.getElementById("lbl-g2").textContent = formatInterval(previewIntervalDays(rec, 2));
    document.getElementById("lbl-g3").textContent = formatInterval(previewIntervalDays(rec, 3));
    document.getElementById("lbl-g4").textContent = formatInterval(previewIntervalDays(rec, 4));
  }

  function revealCard() {
    if (!currentItem || isRevealed) return;
    isRevealed = true;
    document.getElementById("card-back").classList.remove("hidden");
    document.getElementById("btn-reveal").classList.add("hidden");
    document.getElementById("grade-row").classList.remove("hidden");

    const { card, dir } = currentItem;
    if (dir === "vi-en") {
      // Check typed guess if any
      const guess = document.getElementById("type-input").value.trim().toLowerCase().replace(/\s+/g, " ");
      const fb = document.getElementById("type-feedback");
      if (guess) {
        const cleanEn = card.en.toLowerCase().replace(/[’']/g, "'").replace(/[.?!]/g, "").trim();
        const cleanGuess = guess.replace(/[’']/g, "'").replace(/[.?!]/g, "").trim();
        const baseEn = cleanEn.replace(/^(a|an)\s+/, "");
        if (cleanGuess === cleanEn) {
          fb.textContent = "✅ Chính xác hoàn toàn!";
          fb.className = "type-feedback ok";
        } else if (cleanGuess === baseEn && /^(a|an)\s+/.test(cleanEn)) {
          fb.textContent = `⚠️ Gần đúng! Nhớ mạo từ “${card.en}” nhé.`;
          fb.className = "type-feedback bad";
        } else {
          fb.textContent = `✗ Đáp án đúng: ${card.en}`;
          fb.className = "type-feedback bad";
        }
      }
      speak(card.speakText || card.en, 0.95);
    }
  }

  function gradeCard(grade) {
    if (!currentItem || !isRevealed) return;
    const item = sessionQueue.shift();
    if (!practiceExtraMode) {
      applyGrade(item.cardId, item.dir, grade);
    }
    if (grade === 1) {
      // Reinsert 2-3 cards later so learner recalls again
      const pos = Math.min(2, sessionQueue.length);
      sessionQueue.splice(pos, 0, item);
    } else {
      sessionDone += 1;
    }
    renderStats();
    renderWordList(getLessonCards(currentBuoi, currentScope));
    showNextCard();
  }

  function renderWordList(cards) {
    const prog = loadProgress(currentUser);
    document.getElementById("word-list-count").textContent = `${cards.length} từ`;
    const tbody = document.getElementById("word-list-tbody");
    tbody.innerHTML = "";
    cards.forEach(card => {
      const r1 = prog[itemKey(card.id, "en-vi")];
      const r2 = prog[itemKey(card.id, "vi-en")];
      const status =
        r1 && r2 && r1.interval >= 3 && r2.interval >= 3
          ? "✅ Thuộc vững"
          : r1 || r2
          ? "🔄 Đang ôn"
          : "🆕 Mới";
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>B${card.buoi}</strong></td>
        <td><strong>${card.en}</strong>${card.ipa ? `<div class="muted" style="font-size:12px">${card.ipa}</div>` : ""}</td>
        <td>${card.vi}${card.tip ? `<div style="font-size:12px;color:#92400E">💡 ${card.tip}</div>` : ""}</td>
        <td><button type="button" class="mini-audio" aria-label="Nghe">🔊</button></td>
        <td style="white-space:nowrap;font-size:13px">${status}</td>
      `;
      tr.querySelector("button").addEventListener("click", () => speak(card.speakText || card.en, 0.95));
      tbody.appendChild(tr);
    });
  }

  // ===== READING & LISTENING TAB =====
  function renderReadSelector() {
    const box = document.getElementById("read-selector");
    box.innerHTML = "";
    Object.values(DATA.readings).forEach(r => {
      const btn = document.createElement("button");
      btn.className = `read-chip ${r.buoi === currentReadBuoi ? "active" : ""}`;
      btn.textContent = `Buổi ${r.buoi} · ${r.title}`;
      btn.addEventListener("click", () => {
        stopSpeech();
        currentReadBuoi = r.buoi;
        currentBuoi = r.buoi;
        elBuoiSelect.value = String(r.buoi);
        renderReadSelector();
        renderReading();
        updateUrl();
      });
      box.appendChild(btn);
    });
  }

  function renderReading() {
    const r = DATA.readings[currentReadBuoi];
    const elContent = document.getElementById("read-content");
    const elEmpty = document.getElementById("read-empty");
    if (!r) {
      elContent.classList.add("hidden");
      elEmpty.classList.remove("hidden");
      return;
    }
    elContent.classList.remove("hidden");
    elEmpty.classList.add("hidden");
    preSelected = {};
    compSelected = {};

    document.getElementById("read-buoi-badge").textContent = `Buổi ${r.buoi}`;
    document.getElementById("read-title").textContent = r.title;
    document.getElementById("read-vocab-note").textContent = r.vocabNote || "";

    // Pre-listen questions
    const preWrap = document.getElementById("pre-listen-qs");
    preWrap.innerHTML = "";
    r.preListen.forEach((pq, qi) => {
      const div = document.createElement("div");
      div.className = "q-box";
      div.innerHTML = `<div class="q-title">${pq.q}</div><div class="opt-row"></div>`;
      const row = div.querySelector(".opt-row");
      pq.options.forEach((opt, oi) => {
        const b = document.createElement("button");
        b.className = "opt-btn";
        b.textContent = opt;
        b.addEventListener("click", () => {
          preSelected[qi] = oi;
          row.querySelectorAll(".opt-btn").forEach(x => x.classList.remove("selected", "correct", "wrong"));
          b.classList.add(oi === pq.answer ? "correct" : "wrong");
        });
        row.appendChild(b);
      });
      preWrap.appendChild(div);
    });

    // Passage
    const passage = document.getElementById("reading-passage");
    passage.classList.add("blurred");
    passage.classList.toggle("highlight-s", document.getElementById("toggle-highlight-s").checked);
    document.getElementById("btn-toggle-text").textContent = "👁 Mở văn bản";
    passage.innerHTML = r.sentences
      .map((s, idx) => `<span class="sentence" data-idx="${idx}">${s.html}</span>`)
      .join(" ");
    passage.querySelectorAll(".sentence").forEach(sp => {
      sp.addEventListener("click", () => {
        const i = parseInt(sp.dataset.idx, 10);
        passage.querySelectorAll(".sentence").forEach(x => x.classList.remove("speaking"));
        sp.classList.add("speaking");
        speak(r.sentences[i].text, 0.9, () => sp.classList.remove("speaking"));
      });
    });

    // Comprehension questions
    const compWrap = document.getElementById("comp-qs");
    compWrap.innerHTML = "";
    document.getElementById("comp-score").textContent = "";
    r.questions.forEach((cq, qi) => {
      const div = document.createElement("div");
      div.className = "comp-item";
      div.dataset.qi = String(qi);
      div.innerHTML = `<div class="q-title">${cq.q}</div><div class="opt-row"></div><div class="comp-explain hidden"></div>`;
      const row = div.querySelector(".opt-row");
      cq.options.forEach((opt, oi) => {
        const b = document.createElement("button");
        b.className = "opt-btn";
        b.dataset.oi = String(oi);
        b.textContent = opt;
        b.addEventListener("click", () => {
          compSelected[qi] = oi;
          row.querySelectorAll(".opt-btn").forEach(x => x.classList.remove("selected", "correct", "wrong"));
          b.classList.add("selected");
        });
        row.appendChild(b);
      });
      compWrap.appendChild(div);
    });
  }

  function playFullPassage(rate) {
    const r = DATA.readings[currentReadBuoi];
    if (!r) return;
    stopSpeech();
    const passage = document.getElementById("reading-passage");
    let i = 0;
    const next = () => {
      passage.querySelectorAll(".sentence").forEach(x => x.classList.remove("speaking"));
      if (i >= r.sentences.length) return;
      const sp = passage.querySelector(`.sentence[data-idx="${i}"]`);
      if (sp) sp.classList.add("speaking");
      speak(r.sentences[i].text, rate, () => {
        i += 1;
        setTimeout(next, 260);
      });
    };
    next();
  }

  function updateUrl() {
    const url = new URL(window.location.href);
    url.searchParams.set("buoi", String(currentBuoi));
    if (currentTab === "read") url.searchParams.set("tab", "read");
    else url.searchParams.delete("tab");
    window.history.replaceState({}, "", url.toString());
  }

  function switchTab(tab) {
    stopSpeech();
    currentTab = tab;
    elTabSrs.classList.toggle("active", tab === "srs");
    elTabRead.classList.toggle("active", tab === "read");
    elPanelSrs.classList.toggle("active", tab === "srs");
    elPanelRead.classList.toggle("active", tab === "read");
    document.getElementById("scope-switch").classList.toggle("hidden", tab === "read");
    if (tab === "read") {
      if (DATA.readings[currentBuoi]) currentReadBuoi = currentBuoi;
      renderReadSelector();
      renderReading();
    } else {
      buildQueue(false);
    }
    updateUrl();
  }

  function init() {
    // Populate buoi select
    DATA.lessons.forEach(l => {
      const opt = document.createElement("option");
      opt.value = String(l.buoi);
      opt.textContent = `Buổi ${l.buoi} · ${l.title}`;
      elBuoiSelect.appendChild(opt);
    });
    elBuoiSelect.value = String(currentBuoi);

    // User switch
    const syncUserBtns = () => {
      document.getElementById("user-quan").classList.toggle("active", currentUser === "quan");
      document.getElementById("user-dang").classList.toggle("active", currentUser === "dang");
    };
    syncUserBtns();
    document.querySelectorAll(".pill-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        currentUser = btn.dataset.user;
        localStorage.setItem("lop_ta_active_user", currentUser);
        syncUserBtns();
        buildQueue(false);
      });
    });

    // Tabs
    elTabSrs.addEventListener("click", () => switchTab("srs"));
    elTabRead.addEventListener("click", () => switchTab("read"));

    // Buoi select
    elBuoiSelect.addEventListener("change", () => {
      stopSpeech();
      currentBuoi = parseInt(elBuoiSelect.value, 10);
      if (currentTab === "read") {
        if (DATA.readings[currentBuoi]) currentReadBuoi = currentBuoi;
        renderReadSelector();
        renderReading();
      } else {
        buildQueue(false);
      }
      updateUrl();
    });

    // Scope switch
    elScopeCum.addEventListener("click", () => {
      currentScope = "cumulative";
      elScopeCum.classList.add("active");
      elScopeOnly.classList.remove("active");
      buildQueue(false);
    });
    elScopeOnly.addEventListener("click", () => {
      currentScope = "only";
      elScopeOnly.classList.add("active");
      elScopeCum.classList.remove("active");
      buildQueue(false);
    });

    // Card interactions
    document.getElementById("btn-reveal").addEventListener("click", revealCard);
    document.getElementById("flashcard").addEventListener("click", e => {
      if (e.target.closest("button, input")) return;
      revealCard();
    });
    document.getElementById("type-input").addEventListener("keydown", e => {
      if (e.key === "Enter") {
        e.preventDefault();
        revealCard();
      }
    });

    document.getElementById("btn-speak-front").addEventListener("click", e => {
      e.stopPropagation();
      if (currentItem) speak(currentItem.card.speakText || currentItem.card.en, 1.0);
    });
    document.getElementById("btn-speak-front-slow").addEventListener("click", e => {
      e.stopPropagation();
      if (currentItem) speak(currentItem.card.speakText || currentItem.card.en, 0.72);
    });
    document.getElementById("btn-speak-back").addEventListener("click", e => {
      e.stopPropagation();
      if (currentItem) speak(currentItem.card.speakText || currentItem.card.en, 1.0);
    });
    document.getElementById("btn-speak-back-slow").addEventListener("click", e => {
      e.stopPropagation();
      if (currentItem) speak(currentItem.card.speakText || currentItem.card.en, 0.72);
    });
    document.getElementById("btn-speak-example").addEventListener("click", e => {
      e.stopPropagation();
      if (currentItem && currentItem.card.example) speak(currentItem.card.example, 0.92);
    });

    document.querySelectorAll(".grade-btn").forEach(btn => {
      btn.addEventListener("click", () => gradeCard(parseInt(btn.dataset.grade, 10)));
    });

    document.getElementById("btn-practice-again").addEventListener("click", () => buildQueue(true));
    document.getElementById("btn-go-read").addEventListener("click", () => switchTab("read"));

    document.getElementById("btn-list-toggle").addEventListener("click", () => {
      document.getElementById("word-list-panel").classList.toggle("hidden");
    });

    document.getElementById("btn-reset-progress").addEventListener("click", () => {
      const name = currentUser === "quan" ? "Quân" : "Đăng";
      if (!confirm(`Đặt lại toàn bộ tiến độ thẻ từ của ${name} trên trình duyệt này?`)) return;
      localStorage.removeItem(storageKey(currentUser));
      buildQueue(false);
    });

    // Keyboard shortcuts
    document.addEventListener("keydown", e => {
      if (currentTab !== "srs") return;
      const inInput = document.activeElement && document.activeElement.tagName === "INPUT";
      if (inInput) return;
      if (e.code === "Space") {
        e.preventDefault();
        if (!isRevealed) revealCard();
      } else if (e.key.toLowerCase() === "r") {
        if (currentItem) speak(currentItem.card.speakText || currentItem.card.en, 0.95);
      } else if (isRevealed && ["1", "2", "3", "4"].includes(e.key)) {
        gradeCard(parseInt(e.key, 10));
      }
    });

    // Reading events
    document.getElementById("btn-read-play").addEventListener("click", () => playFullPassage(0.95));
    document.getElementById("btn-read-play-slow").addEventListener("click", () => playFullPassage(0.78));
    document.getElementById("btn-read-stop").addEventListener("click", stopSpeech);
    document.getElementById("toggle-highlight-s").addEventListener("change", e => {
      document.getElementById("reading-passage").classList.toggle("highlight-s", e.target.checked);
    });
    document.getElementById("btn-toggle-text").addEventListener("click", () => {
      const p = document.getElementById("reading-passage");
      const hidden = p.classList.toggle("blurred");
      document.getElementById("btn-toggle-text").textContent = hidden ? "👁 Mở văn bản" : "🙈 Ẩn văn bản";
    });
    document.getElementById("btn-check-comp").addEventListener("click", () => {
      const r = DATA.readings[currentReadBuoi];
      if (!r) return;
      let score = 0;
      r.questions.forEach((cq, qi) => {
        const card = document.querySelector(`.comp-item[data-qi="${qi}"]`);
        const picked = compSelected[qi];
        const expl = card.querySelector(".comp-explain");
        card.querySelectorAll(".opt-btn").forEach(b => {
          const oi = parseInt(b.dataset.oi, 10);
          b.classList.remove("selected", "correct", "wrong");
          if (oi === cq.answer) b.classList.add("correct");
          else if (oi === picked) b.classList.add("wrong");
        });
        if (picked === cq.answer) {
          score += 1;
          expl.textContent = `✅ Đúng! ${cq.explain}`;
          expl.className = "comp-explain ok";
        } else {
          expl.textContent = `✗ Chưa đúng. ${cq.explain}`;
          expl.className = "comp-explain bad";
        }
        expl.classList.remove("hidden");
      });
      document.getElementById("comp-score").textContent = `Điểm: ${score}/${r.questions.length}`;
    });
    document.getElementById("btn-reset-comp").addEventListener("click", renderReading);
    document.getElementById("btn-jump-b4-read").addEventListener("click", () => {
      currentReadBuoi = 4;
      renderReadSelector();
      renderReading();
    });

    // Preload voices
    if ("speechSynthesis" in window) {
      window.speechSynthesis.onvoiceschanged = () => pickEnglishVoice();
    }

    switchTab(currentTab);
  }

  init();
})();
