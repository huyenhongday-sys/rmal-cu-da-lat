/* RMAL Cú Đà Lạt — Ứng dụng học offline hoàn chỉnh (không CDN, không fetch, localStorage an toàn) */
(function () {
  "use strict";

  const STORAGE_KEY = "rmal_cu_dalat_state_v1";
  const SRS_INTERVALS = [0, 1, 3, 7, 14]; // 0-1-3-7-14 ngày
  const SPEEDS = [0.75, 0.9, 1, 1.15];

  /* ============ TIỆN ÍCH CHUNG ============ */
  function todayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function addDaysISO(baseISO, days) {
    const parts = baseISO.split("-").map(Number);
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    d.setDate(d.getDate() + days);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function diffDays(fromISO, toISO) {
    const a = fromISO.split("-").map(Number);
    const b = toISO.split("-").map(Number);
    const da = new Date(a[0], a[1] - 1, a[2]);
    const db = new Date(b[0], b[1] - 1, b[2]);
    return Math.round((db - da) / 86400000);
  }

  function formatDateVN(iso) {
    const p = iso.split("-");
    return `${p[2]}/${p[1]}/${p[0]}`;
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function escapeHTML(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Mỗi từ khoá mục tiêu chỉ tính một lần; gõ mẩu chữ (vd "re") không được tính
  function countKeywordHits(notes, keywords) {
    const norm = notes.map((u) => ` ${normalizeText(u)} `).filter((u) => u.trim().length >= 2);
    return keywords.filter((k) => {
      const nk = ` ${normalizeText(k)} `;
      return norm.some((u) => u.includes(nk) || (u.trim().length >= 4 && nk.includes(u)));
    }).length;
  }

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/['’`.,!?;:"]/g, "")
      .replace(/[-–—]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2800);
  }

  /* Âm thanh chuông nhẹ bằng Web Audio API (offline) */
  function playChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(660, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.18);
      gain.gain.setValueAtTime(0.14, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.62);
    } catch (e) {
      // Bỏ qua nếu trình duyệt chặn audio context
    }
  }

  /* Xử lý dự phòng khi ảnh trong assets/ chưa có hoặc đang vẽ */
  function initImageFallbacks(root) {
    const scope = root || document;
    const imgs = scope.querySelectorAll("img.asset-img");
    imgs.forEach((img) => {
      if (img.dataset.boundFb) return;
      img.dataset.boundFb = "1";
      const markFail = () => {
        if (img.dataset.hideOnErr === "true") {
          img.style.display = "none";
          return;
        }
        const slot = img.closest(".img-slot");
        if (slot) slot.classList.add("img-fallback");
      };
      const markOk = () => {
        const slot = img.closest(".img-slot");
        if (slot) slot.classList.remove("img-fallback");
        if (img.dataset.hideOnErr === "true") img.style.display = "";
      };
      img.addEventListener("error", markFail);
      img.addEventListener("load", () => {
        if (img.naturalWidth === 0) markFail();
        else markOk();
      });
      if (img.complete) {
        if (img.naturalWidth === 0) markFail();
        else markOk();
      }
    });
  }

  /* ============ STATE & LOCALSTORAGE AN TOÀN ============ */
  function createDefaultState() {
    return {
      busyMode: false,
      streak: { count: 0, lastActiveDate: null, activeDates: [] },
      tasksDone: {},
      abstractDraft: "",
      rubric3Done: {},
      map: {
        selectedClass: 9,
        predictions: {},
        revealedHints: {},
        lostLogs: {},
        brainDumps: {}
      },
      ear: {
        speed: 1,
        voiceName: "",
        mode: "cloze",
        clozeIdx: 0,
        qIdx: 0,
        lecIdx: 0,
        speedStats: {
          "0.75": { right: 0, total: 0 },
          "0.9": { right: 0, total: 0 },
          "1": { right: 0, total: 0 },
          "1.15": { right: 0, total: 0 }
        },
        history: [],
        lectureNotes: {}
      },
      cards: {
        filter: "due",
        srs: {}
      },
      detective: {
        mode: "designs",
        caseIdx: 0,
        caseFilter: "all",
        caseResults: {},
        ocIdx: 0,
        ocResults: {}
      },
      stage: {
        mode: "qa",
        qaScores: {},
        scriptId: "sc-open",
        fadeLevel: 100
      },
      circle: {
        lensFilter: "all",
        selW: "w-01",
        selL: "l-01",
        selS: "s-01",
        presenterName: ""
      }
    };
  }

  function mergeDeep(base, saved) {
    if (!saved || typeof saved !== "object") return base;
    const out = Array.isArray(base) ? base.slice() : Object.assign({}, base);
    Object.keys(saved).forEach((k) => {
      if (
        saved[k] &&
        typeof saved[k] === "object" &&
        !Array.isArray(saved[k]) &&
        base[k] &&
        typeof base[k] === "object" &&
        !Array.isArray(base[k])
      ) {
        out[k] = mergeDeep(base[k], saved[k]);
      } else {
        out[k] = saved[k];
      }
    });
    return out;
  }

  function loadState() {
    const def = createDefaultState();
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return def;
      return mergeDeep(def, JSON.parse(raw));
    } catch (e) {
      return def;
    }
  }

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Hoạt động bình thường trong bộ nhớ nếu localStorage bị chặn
    }
  }

  let state = loadState();
  let currentScreen = "home";

  /* Cập nhật chuỗi ngày học (Streak) */
  function markActivityToday() {
    const t = todayISO();
    const s = state.streak;
    if (s.lastActiveDate === t) return;
    if (s.lastActiveDate && diffDays(s.lastActiveDate, t) === 1) {
      s.count = (s.count || 0) + 1;
    } else if (!s.lastActiveDate || diffDays(s.lastActiveDate, t) > 1) {
      s.count = 1;
    }
    s.lastActiveDate = t;
    if (!Array.isArray(s.activeDates)) s.activeDates = [];
    if (!s.activeDates.includes(t)) s.activeDates.push(t);
    saveState();
    updateHomeBadges();
  }

  function getEffectiveStreak() {
    const s = state.streak;
    if (!s || !s.lastActiveDate) return 0;
    const gap = diffDays(s.lastActiveDate, todayISO());
    if (gap > 1) return 0;
    return s.count || 0;
  }

  /* ============ SPEECH SYNTHESIS (ưu tiên en-GB) ============ */
  const ttsAvailable = typeof window !== "undefined" && "speechSynthesis" in window;
  let availableVoices = [];

  function pickPreferredVoice() {
    if (!availableVoices.length) return null;
    if (state.ear.voiceName) {
      const saved = availableVoices.find((v) => v.name === state.ear.voiceName);
      if (saved) return saved;
    }
    for (const name of ["Google UK English Female", "Google US English", "Samantha"]) {
      const good = availableVoices.find((v) => v.name === name);
      if (good) return good;
    }
    const gb = availableVoices.find((v) => /en[-_]GB/i.test(v.lang));
    if (gb) return gb;
    const en = availableVoices.find((v) => /^en/i.test(v.lang));
    return en || availableVoices[0];
  }

  function populateVoiceSelect() {
    const sel = document.getElementById("voice-select");
    const warn = document.getElementById("ear-tts-warning");
    if (!ttsAvailable) {
      if (warn) warn.classList.remove("hidden");
      if (sel) sel.innerHTML = '<option value="">Trình duyệt không hỗ trợ đọc giọng</option>';
      return;
    }
    const all = window.speechSynthesis.getVoices() || [];
    const enVoices = all.filter((v) => /^en/i.test(v.lang));
    availableVoices = enVoices.length ? enVoices : all;
    if (!sel) return;
    if (!availableVoices.length) {
      sel.innerHTML = '<option value="">Đang dùng giọng tiếng Anh mặc định của máy</option>';
      return;
    }
    // Đưa en-GB lên đầu danh sách
    availableVoices.sort((a, b) => {
      const aGB = /en[-_]GB/i.test(a.lang) ? 0 : 1;
      const bGB = /en[-_]GB/i.test(b.lang) ? 0 : 1;
      if (aGB !== bGB) return aGB - bGB;
      return a.name.localeCompare(b.name);
    });
    const pref = pickPreferredVoice();
    sel.innerHTML = availableVoices
      .map((v) => {
        const tag = /en[-_]GB/i.test(v.lang) ? " 🇬🇧" : "";
        const selected = pref && v.name === pref.name ? "selected" : "";
        return `<option value="${escapeHTML(v.name)}" ${selected}>${escapeHTML(v.name)} (${escapeHTML(v.lang)})${tag}</option>`;
      })
      .join("");
  }

  // Giọng AI thu sẵn (assets/audio); câu không có file thì đọc bằng giọng máy
  let aiAudio = null;
  function playRecorded(text, rate, fallback) {
    const file = (window.AUDIO_MAP || {})[String(text).replace(/\s+/g, " ").trim()];
    if (!file) return false;
    const audio = new Audio("assets/audio/" + file);
    aiAudio = audio;
    audio.playbackRate = rate;
    audio.onerror = fallback;
    audio.play().catch(() => {});
    return true;
  }

  function speakText(text, rateOverride) {
    stopSpeaking();
    const rate = typeof rateOverride === "number" ? rateOverride : state.ear.speed || 1;
    if (playRecorded(text, rate, () => speakByMachine(text, rate))) return;
    speakByMachine(text, rate);
  }

  function speakByMachine(text, rateOverride) {
    if (!ttsAvailable) {
      showToast("Trình duyệt chưa hỗ trợ đọc giọng nói.");
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      const voice = pickPreferredVoice();
      if (voice) utter.voice = voice;
      utter.lang = voice ? voice.lang : "en-GB";
      utter.rate = typeof rateOverride === "number" ? rateOverride : state.ear.speed || 1;
      window.speechSynthesis.speak(utter);
    } catch (e) {
      showToast("Không phát được âm thanh trên trình duyệt này.");
    }
  }

  function stopSpeaking() {
    if (aiAudio) aiAudio.pause();
    if (ttsAvailable) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {
        // ignore
      }
    }
  }

  /* ============ SRS LOGIC (0-1-3-7-14 ngày) ============ */
  function getCardRecord(cardId) {
    return (
      state.cards.srs[cardId] || {
        step: 0,
        dueDate: todayISO(),
        reviews: 0,
        status: "new"
      }
    );
  }

  function isCardDue(cardId) {
    const rec = state.cards.srs[cardId];
    if (!rec) return true;
    return rec.dueDate <= todayISO();
  }

  function getDueCards() {
    return DATA.flashcards.filter((c) => isCardDue(c.id));
  }

  function rateFlashcard(cardId, rating) {
    const rec = Object.assign({}, getCardRecord(cardId));
    const today = todayISO();
    let nextStep = rec.step || 0;
    if (rating === "forgot") {
      nextStep = 0; // 0 ngày — ôn lại ngay hôm nay
    } else if (rating === "fuzzy") {
      nextStep = 1; // 1 ngày — nhắc sớm
    } else {
      // Nhớ: đi theo thang 0 -> 1 -> 3 -> 7 -> 14 ngày
      nextStep = rec.reviews === 0 ? 1 : Math.min(SRS_INTERVALS.length - 1, nextStep + 1);
    }
    const waitDays = SRS_INTERVALS[nextStep];
    state.cards.srs[cardId] = {
      step: nextStep,
      dueDate: addDaysISO(today, waitDays),
      reviews: (rec.reviews || 0) + 1,
      status: rating
    };
    saveState();
    markActivityToday();
    return waitDays;
  }

  /* ============ ĐIỀU HƯỚNG 1 CHẠM ============ */
  function navigateTo(screen) {
    stopSpeaking();
    currentScreen = screen;
    document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
    const target = document.getElementById(`screen-${screen}`);
    if (target) target.classList.add("active");

    document.querySelectorAll("[data-screen]").forEach((btn) => {
      if (btn.classList.contains("nav-pill") || btn.classList.contains("mnav-btn")) {
        btn.classList.toggle("active", btn.dataset.screen === screen);
      }
    });

    if (screen === "home") renderHome();
    if (screen === "map") renderMapScreen();
    if (screen === "ear") renderEarScreen();
    if (screen === "cards") renderCardsScreen();
    if (screen === "detective") renderDetectiveScreen();
    if (screen === "stage") renderStageScreen();
    if (screen === "circle") renderCircleScreen();
    if (window.RMAL_V2_HOOKS && window.RMAL_V2_HOOKS.onNavigate) window.RMAL_V2_HOOKS.onNavigate(screen);

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ============ SCREEN 0: HÔM NAY ============ */
  let selectedScheduleDate = null;

  function resolveInitialScheduleDate() {
    const t = todayISO();
    if (DATA.schedule[t]) return t;
    return "fallback";
  }

  function updateHomeBadges() {
    const streakEl = document.getElementById("home-streak-badge");
    if (streakEl) {
      const c = getEffectiveStreak();
      streakEl.textContent = c > 0 ? `🔥 ${c} ngày liên tiếp` : "🌱 Bắt đầu chuỗi hôm nay";
    }
    const todayEl = document.getElementById("home-today-badge");
    if (todayEl) {
      todayEl.textContent = `Hôm nay • ${formatDateVN(todayISO())}`;
    }
  }

  function renderCountdowns() {
    const box = document.getElementById("home-countdowns");
    if (!box) return;
    const t = todayISO();
    const dClass9 = diffDays(t, "2026-12-19");
    let c9Text = "";
    let c9Urgent = false;
    if (dClass9 > 0) {
      c9Text = `Còn ${dClass9} ngày`;
      c9Urgent = dClass9 <= 3;
    } else if (dClass9 === 0) {
      c9Text = "HÔM NAY!";
      c9Urgent = true;
    } else {
      c9Text = "Đã qua ✓";
    }

    // Tìm hạn nộp gần nhất chưa qua
    const upcoming = DATA.deadlines
      .map((dl) => Object.assign({}, dl, { daysLeft: diffDays(t, dl.date) }))
      .filter((dl) => dl.daysLeft >= 0)
      .sort((a, b) => a.daysLeft - b.daysLeft)[0];

    let dlHtml = "";
    if (upcoming) {
      const numText = upcoming.daysLeft === 0 ? "HÔM NAY!" : `Còn ${upcoming.daysLeft} ngày`;
      dlHtml = `
        <div class="countdown-box accent-coral">
          <div>
            <div class="badge badge-coral">Hạn nộp gần nhất</div>
            <h3 style="margin-top:6px;">${escapeHTML(upcoming.title)}</h3>
            <small class="muted">${escapeHTML(upcoming.label)}</small>
          </div>
          <div class="cd-num ${upcoming.daysLeft <= 3 ? "urgent" : ""}">${numText}</div>
        </div>
      `;
    } else {
      dlHtml = `
        <div class="countdown-box accent-gold">
          <div>
            <div class="badge badge-green">Hoàn thành mốc tháng 12</div>
            <h3 style="margin-top:6px;">Đã qua tất cả hạn nộp tháng 12</h3>
            <small class="muted">Tiếp tục ôn thẻ giãn cách để giữ kiến thức thật chắc!</small>
          </div>
          <div class="cd-num">🎉</div>
        </div>
      `;
    }

    box.innerHTML = `
      <div class="countdown-box accent-teal">
        <div>
          <div class="badge badge-teal">Buổi học sắp tới</div>
          <h3 style="margin-top:6px;">Class 9 — Mixed Methods &amp; Action Research</h3>
          <small class="muted">Thứ 7, 19/12/2026 • Đọc Bản đồ trước buổi</small>
        </div>
        <div class="cd-num ${c9Urgent ? "urgent" : ""}">${c9Text}</div>
      </div>
      ${dlHtml}
    `;
  }

  function renderScheduleSection() {
    const sel = document.getElementById("home-day-select");
    const list = document.getElementById("home-task-list");
    const head = document.getElementById("home-plan-heading");
    const focus = document.getElementById("home-plan-focus");
    const busyBanner = document.getElementById("home-busy-banner");
    if (!sel || !list) return;

    if (!selectedScheduleDate) selectedScheduleDate = resolveInitialScheduleDate();

    const dateKeys = Object.keys(DATA.schedule);
    const t = todayISO();
    sel.innerHTML =
      `<option value="fallback" ${selectedScheduleDate === "fallback" ? "selected" : ""}>Ôn thẻ duy trì (ngoài 14–18/01/2027)</option>` +
      dateKeys
        .map((k) => {
          const isToday = k === t ? " (Hôm nay)" : "";
          const selected = selectedScheduleDate === k ? "selected" : "";
          return `<option value="${k}" ${selected}>${escapeHTML(DATA.schedule[k].label)}${isToday}</option>`;
        })
        .join("");

    const isBusy = !!state.busyMode;
    if (busyBanner) busyBanner.classList.toggle("hidden", !isBusy);

    const dayObj = selectedScheduleDate === "fallback" ? DATA.fallbackSchedule : DATA.schedule[selectedScheduleDate];
    head.textContent = selectedScheduleDate === t ? `Việc hôm nay (${dayObj.label})` : dayObj.label;
    focus.textContent = dayObj.focus;

    const tasks = isBusy ? dayObj.busyTasks : dayObj.tasks;
    const storeKey = `${selectedScheduleDate}_${isBusy ? "busy" : "full"}`;
    const doneMap = state.tasksDone[storeKey] || {};

    list.innerHTML = tasks
      .map((text, idx) => {
        const checked = !!doneMap[idx];
        return `
          <li>
            <label class="check-item ${checked ? "done" : ""}">
              <input type="checkbox" data-task-key="${escapeHTML(storeKey)}" data-task-idx="${idx}" ${checked ? "checked" : ""} />
              <span>${escapeHTML(text)}</span>
            </label>
          </li>
        `;
      })
      .join("");

    list.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
      cb.addEventListener("change", () => {
        const k = cb.dataset.taskKey;
        const idx = cb.dataset.taskIdx;
        if (!state.tasksDone[k]) state.tasksDone[k] = {};
        state.tasksDone[k][idx] = cb.checked;
        saveState();
        if (cb.checked) markActivityToday();
        cb.closest(".check-item").classList.toggle("done", cb.checked);
      });
    });
  }

  function renderHomeRooms() {
    const grid = document.getElementById("home-rooms-grid");
    if (!grid) return;
    const dueCount = getDueCards().length;
    const earTotals = Object.values(state.ear.speedStats).reduce(
      (acc, v) => ({ r: acc.r + v.right, t: acc.t + v.total }),
      { r: 0, t: 0 }
    );
    const earPct = earTotals.t ? Math.round((earTotals.r / earTotals.t) * 100) : 0;
    const detDone = Object.keys(state.detective.caseResults).length;
    const qaStrong = Object.values(state.stage.qaScores).filter((v) => v === "strong").length;

    const rooms = [
      {
        screen: "map",
        icon: "assets/ic-map.png",
        fb: "🗺️",
        title: "1. Bản đồ trước buổi",
        desc: "Đọc 3 phút, 3 câu đoán trước, ghi mốc nghe lạc & đổ não 5 ý.",
        stat: `Đang mở Class ${state.map.selectedClass}`
      },
      {
        screen: "ear",
        icon: "assets/ic-ear.png",
        fb: "🎧",
        title: "2. Luyện tai học thuật",
        desc: "66 câu nghe seminar + 8 đoạn giảng, chỉnh tốc độ 0.75×–1.15×.",
        stat: earTotals.t ? `Chính xác ${earPct}% (${earTotals.t} câu)` : "Giọng en-GB sẵn sàng"
      },
      {
        screen: "cards",
        icon: "assets/ic-cards.png",
        fb: "🃏",
        title: "3. Thẻ nhớ giãn cách",
        desc: "84 thuật ngữ có IPA giọng Anh, ví dụ lớp 6, lịch 0-1-3-7-14 ngày.",
        stat: `${dueCount} thẻ đến hạn hôm nay`
      },
      {
        screen: "detective",
        icon: "assets/ic-detective.png",
        fb: "🔍",
        title: "4. Thám tử thiết kế",
        desc: "32 tình huống lớp 6–9 đoán thiết kế + 12 vụ bắt lỗi nói quá.",
        stat: `Đã giải ${detDone}/${DATA.detective.cases.length} vụ`
      },
      {
        screen: "stage",
        icon: "assets/ic-stage.png",
        fb: "🎤",
        title: "5. Phòng bảo vệ",
        desc: `${DATA.defense.qa.length} câu hỏi đáp 60 giây, ghi âm, đồng hồ 15' (14 slide) & bài nói 30 giây.`,
        stat: `Tự tin ${qaStrong}/${DATA.defense.qa.length} câu`
      },
      {
        screen: "circle",
        icon: "assets/ic-circle.png",
        fb: "💬",
        title: "6. Vòng nhận xét W-L-S",
        desc: "30 mẫu câu Rubric 5 ghép lời 30–45 giây + màn hình chữ to.",
        stat: "Không cần hỏi làm khó!"
      }
    ];

    grid.innerHTML = rooms
      .map(
        (r) => `
        <button class="room-card" data-jump="${r.screen}">
          <span class="room-card-ic img-slot" data-fallback="${r.fb}">
            <img src="${r.icon}" alt="${escapeHTML(r.title)}" class="asset-img" />
          </span>
          <div>
            <h3>${escapeHTML(r.title)}</h3>
            <p>${escapeHTML(r.desc)}</p>
            <span class="badge badge-teal">${escapeHTML(r.stat)}</span>
          </div>
        </button>
      `
      )
      .join("");

    grid.querySelectorAll("[data-jump]").forEach((btn) => {
      btn.addEventListener("click", () => navigateTo(btn.dataset.jump));
    });
    initImageFallbacks(grid);
  }

  function renderDeadlinesAndAbstract() {
    const tbody = document.querySelector("#grades-table tbody");
    if (tbody) {
      tbody.innerHTML = DATA.grades
        .map(
          (g) => `
          <tr>
            <td><strong>${escapeHTML(g.item)}</strong><br/><small class="muted">${escapeHTML(g.vi)}</small></td>
            <td><strong>${g.weight}%</strong></td>
            <td><span class="badge ${g.status.includes("✓") ? "badge-green" : "badge-gold"}">${escapeHTML(g.status)}</span></td>
          </tr>
        `
        )
        .join("");
    }

    const hierList = document.getElementById("source-hierarchy-list");
    if (hierList) {
      hierList.innerHTML = DATA.sourceHierarchy.map((x) => `<li>${escapeHTML(x)}</li>`).join("");
    }

    const dlStack = document.getElementById("deadlines-list");
    if (dlStack) {
      dlStack.innerHTML = DATA.deadlines
        .map(
          (dl) => `
          <div class="deadline-item">
            <div class="dl-date">${escapeHTML(dl.label)}</div>
            <strong>${escapeHTML(dl.title)}</strong>
            <p class="small-text muted" style="margin:4px 0 0;">${escapeHTML(dl.detail)}</p>
            ${dl.conflict ? `<div class="dl-conflict">⚠ ${escapeHTML(dl.conflict)}</div>` : ""}
          </div>
        `
        )
        .join("");
    }

    // Abstract word counter + Rubric 3
    const ta = document.getElementById("abstract-textarea");
    if (ta && ta.value !== state.abstractDraft) {
      ta.value = state.abstractDraft || "";
    }
    updateAbstractCounter();

    const r3 = document.getElementById("rubric3-checklist");
    if (r3) {
      r3.innerHTML = DATA.rubric3Checklist
        .map((item) => {
          const checked = !!state.rubric3Done[item.id];
          return `
            <li>
              <label class="check-item ${checked ? "done" : ""}">
                <input type="checkbox" data-r3="${item.id}" ${checked ? "checked" : ""} />
                <span><strong>${escapeHTML(item.label)}:</strong> ${escapeHTML(item.vi)}</span>
              </label>
            </li>
          `;
        })
        .join("");
      r3.querySelectorAll("[data-r3]").forEach((cb) => {
        cb.addEventListener("change", () => {
          state.rubric3Done[cb.dataset.r3] = cb.checked;
          saveState();
          cb.closest(".check-item").classList.toggle("done", cb.checked);
        });
      });
    }

    const propRef = document.getElementById("proposal-title-ref");
    if (propRef) propRef.textContent = `"${DATA.proposalSummary.title}"`;
  }

  function updateAbstractCounter() {
    const ta = document.getElementById("abstract-textarea");
    const pill = document.getElementById("abstract-word-pill");
    const stats = document.getElementById("abstract-stats");
    if (!ta || !pill || !stats) return;
    const text = ta.value.trim();
    const words = text ? text.split(/\s+/).filter(Boolean).length : 0;
    const sentences = text ? text.split(/[.!?]+/).filter((s) => s.trim().length > 0).length : 0;
    const chars = ta.value.length;

    pill.textContent = `${words} / 250 từ`;
    pill.classList.remove("warn", "over");
    if (words > 250) {
      pill.classList.add("over");
      pill.textContent = `${words} / 250 từ (Vượt ${words - 250} từ!)`;
    } else if (words >= 235) {
      pill.classList.add("warn");
    }
    stats.textContent = `${words} từ • ${sentences} câu • ${chars} ký tự`;
  }

  function renderHome() {
    updateHomeBadges();
    const busyToggle = document.getElementById("toggle-busy-mode");
    if (busyToggle) busyToggle.checked = !!state.busyMode;
    renderCountdowns();
    renderScheduleSection();
    renderHomeRooms();
    renderDeadlinesAndAbstract();
  }

  /* ============ PHIÊN DẪN DẮT 15 PHÚT (5 thẻ → 3 nghe → 1 hỏi đáp) ============ */
  let flow15 = null;
  let flow15TimerId = null;

  function open15MinFlow() {
    // 1. Lấy 5 thẻ đến hạn (nếu chưa đủ 5 thì bổ sung thẻ gần hạn nhất)
    const due = getDueCards();
    let pickCards = due.slice(0, 5);
    if (pickCards.length < 5) {
      const rest = DATA.flashcards
        .filter((c) => !pickCards.some((p) => p.id === c.id))
        .sort((a, b) => getCardRecord(a.id).dueDate.localeCompare(getCardRecord(b.id).dueDate));
      pickCards = pickCards.concat(rest.slice(0, 5 - pickCards.length));
    }

    // 2. Lấy 3 câu nghe (2 cloze + 1 Thầy hỏi gì?)
    const cStart = state.ear.clozeIdx % DATA.listening.cloze.length;
    const qStart = state.ear.qIdx % DATA.listening.questions.length;
    const pickAudio = [
      { kind: "cloze", item: DATA.listening.cloze[cStart] },
      { kind: "cloze", item: DATA.listening.cloze[(cStart + 1) % DATA.listening.cloze.length] },
      { kind: "question", item: DATA.listening.questions[qStart] }
    ];

    // 3. Lấy 1 câu hỏi-đáp ưu tiên câu yếu hoặc câu lõi
    const pickQA = pickWeightedQA();

    flow15 = {
      step: 0, // 0..4 cards, 5..7 audio, 8 qa, 9 done
      cards: pickCards,
      cardFlipped: false,
      audio: pickAudio,
      audioAnswered: false,
      qa: pickQA,
      qaRevealed: false,
      qaSec: 60,
      stats: { cardsDone: 0, audioRight: 0, qaRated: false }
    };

    openModal("modal-15m");
    render15MinStep();
  }

  function clearFlow15Timer() {
    if (flow15TimerId) {
      clearInterval(flow15TimerId);
      flow15TimerId = null;
    }
  }

  function render15MinStep() {
    clearFlow15Timer();
    const body = document.getElementById("m15-body");
    const sub = document.getElementById("m15-subtitle");
    const fill = document.getElementById("m15-progress-fill");
    if (!body || !flow15) return;

    const totalSteps = 9;
    const pct = Math.min(100, Math.round((flow15.step / totalSteps) * 100));
    fill.style.width = `${Math.max(8, pct)}%`;

    // STAGE 1: 5 THẺ NHỚ
    if (flow15.step < 5) {
      const idx = flow15.step;
      const card = flow15.cards[idx];
      sub.textContent = `Bước 1/3: Thẻ đến hạn (${idx + 1}/5)`;
      body.innerHTML = `
        <div class="flashcard">
          <span class="badge badge-teal">Class ${card.classNum}</span>
          <div class="fc-term">${escapeHTML(card.term)}</div>
          <div class="fc-ipa">${escapeHTML(card.ipa)}</div>
          <button class="btn btn-outline btn-sm" id="m15-speak-card">🔊 Nghe phát âm</button>
          ${
            !flow15.cardFlipped
              ? `
                <p class="muted" style="margin-top:16px;">Tự nhẩm nghĩa tiếng Việt trong đầu trước khi lật nhé!</p>
                <button class="btn btn-coral btn-lg" id="m15-flip-card" style="margin-top:8px;">Lật thẻ xem nghĩa</button>
              `
              : `
                <div class="fc-back">
                  <div class="fc-vi">${escapeHTML(card.vi)}</div>
                  <p>${escapeHTML(card.explain)}</p>
                  <div class="fc-example"><strong>Ví dụ lớp 6:</strong> ${escapeHTML(card.example)}</div>
                  <div class="srs-actions">
                    <button class="srs-btn srs-forgot" data-m15-rate="forgot">Quên<small>Ôn lại ngay (0 ngày)</small></button>
                    <button class="srs-btn srs-fuzzy" data-m15-rate="fuzzy">Mờ<small>Nhắc lại (1 ngày)</small></button>
                    <button class="srs-btn srs-good" data-m15-rate="good">Nhớ<small>Giãn lịch ôn</small></button>
                  </div>
                </div>
              `
          }
        </div>
      `;
      document.getElementById("m15-speak-card").addEventListener("click", () => speakText(card.term));
      const flipBtn = document.getElementById("m15-flip-card");
      if (flipBtn) {
        flipBtn.addEventListener("click", () => {
          flow15.cardFlipped = true;
          render15MinStep();
        });
      }
      body.querySelectorAll("[data-m15-rate]").forEach((btn) => {
        btn.addEventListener("click", () => {
          rateFlashcard(card.id, btn.dataset.m15Rate);
          flow15.stats.cardsDone += 1;
          flow15.cardFlipped = false;
          flow15.step += 1;
          render15MinStep();
        });
      });
      return;
    }

    // STAGE 2: 3 CÂU NGHE
    if (flow15.step < 8) {
      const aIdx = flow15.step - 5;
      const entry = flow15.audio[aIdx];
      sub.textContent = `Bước 2/3: Luyện tai nhanh (${aIdx + 1}/3)`;

      if (entry.kind === "cloze") {
        const it = entry.item;
        const fullSentence = `${it.before}${it.answer}${it.after}`;
        body.innerHTML = `
          <div class="owl-prompt-row">
            <span class="owl-avatar img-slot" data-fallback="🦉"><img src="assets/owl-listen.png" alt="Nghe" class="asset-img" /></span>
            <div>
              <strong>Bấm nghe và chọn từ khoá còn thiếu</strong>
              <p class="muted small-text">Tốc độ hiện tại: ${state.ear.speed}×</p>
            </div>
          </div>
          <button class="btn btn-teal" id="m15-play-audio">🔊 Nghe câu</button>
          <div class="cloze-sentence">
            ${escapeHTML(it.before)}<span class="blank-slot ${flow15.audioAnswered ? "solved" : ""}">${
          flow15.audioAnswered ? escapeHTML(it.answer) : "________"
        }</span>${escapeHTML(it.after)}
          </div>
          <div class="choice-grid">
            ${it.choices
              .map(
                (ch) => `<button class="choice-btn" data-m15-ch="${escapeHTML(ch)}" ${
                  flow15.audioAnswered ? "disabled" : ""
                }>${escapeHTML(ch)}</button>`
              )
              .join("")}
          </div>
          <div id="m15-audio-fb"></div>
        `;
        initImageFallbacks(body);
        document.getElementById("m15-play-audio").addEventListener("click", () => speakText(fullSentence));
        body.querySelectorAll("[data-m15-ch]").forEach((btn) => {
          btn.addEventListener("click", () => {
            if (flow15.audioAnswered) return;
            flow15.audioAnswered = true;
            const ok = normalizeText(btn.dataset.m15Ch) === normalizeText(it.answer);
            recordEarAttempt(ok);
            if (ok) flow15.stats.audioRight += 1;
            state.ear.clozeIdx = (state.ear.clozeIdx + 1) % DATA.listening.cloze.length;
            saveState();

            body.querySelectorAll("[data-m15-ch]").forEach((b) => {
              b.disabled = true;
              if (normalizeText(b.dataset.m15Ch) === normalizeText(it.answer)) b.classList.add("correct");
              else if (b === btn && !ok) b.classList.add("wrong");
            });
            const slot = body.querySelector(".blank-slot");
            if (slot) {
              slot.textContent = it.answer;
              slot.classList.add("solved");
            }
            document.getElementById("m15-audio-fb").innerHTML = `
              <div class="info-banner ${ok ? "info-green" : "info-coral"}">
                <strong>${ok ? "Chính xác! 🎉" : "Chưa trúng — đáp án là: " + escapeHTML(it.answer)}</strong><br/>
                Nghĩa Việt: ${escapeHTML(it.vi)}
              </div>
              <button class="btn btn-coral" id="m15-next-step">Tiếp tục →</button>
            `;
            document.getElementById("m15-next-step").addEventListener("click", () => {
              flow15.audioAnswered = false;
              flow15.step += 1;
              render15MinStep();
            });
          });
        });
      } else {
        const it = entry.item;
        body.innerHTML = `
          <div class="owl-prompt-row">
            <span class="owl-avatar img-slot" data-fallback="🦉"><img src="assets/owl-listen.png" alt="Thầy hỏi gì" class="asset-img" /></span>
            <div>
              <strong>Thầy hỏi gì? — Nghe rồi chọn nghĩa tiếng Việt</strong>
              <p class="muted small-text">Tập trung nghe trước, không cần đọc chữ!</p>
            </div>
          </div>
          <button class="btn btn-teal" id="m15-play-q">🔊 Nghe câu hỏi của thầy</button>
          <div class="choice-grid" style="margin-top:14px;">
            ${it.options
              .map(
                (opt, i) => `<button class="choice-btn" data-m15-qopt="${i}">${escapeHTML(opt)}</button>`
              )
              .join("")}
          </div>
          <div id="m15-audio-fb"></div>
        `;
        initImageFallbacks(body);
        document.getElementById("m15-play-q").addEventListener("click", () => speakText(it.text));
        body.querySelectorAll("[data-m15-qopt]").forEach((btn) => {
          btn.addEventListener("click", () => {
            if (flow15.audioAnswered) return;
            flow15.audioAnswered = true;
            const picked = Number(btn.dataset.m15Qopt);
            const ok = picked === it.correct;
            recordEarAttempt(ok);
            if (ok) flow15.stats.audioRight += 1;
            state.ear.qIdx = (state.ear.qIdx + 1) % DATA.listening.questions.length;
            saveState();

            body.querySelectorAll("[data-m15-qopt]").forEach((b) => {
              b.disabled = true;
              const idx = Number(b.dataset.m15Qopt);
              if (idx === it.correct) b.classList.add("correct");
              else if (idx === picked && !ok) b.classList.add("wrong");
            });
            document.getElementById("m15-audio-fb").innerHTML = `
              <div class="info-banner ${ok ? "info-green" : "info-coral"}">
                <strong>${ok ? "Bắt đúng ý thầy rồi! 🎉" : "Xem lại câu thầy vừa hỏi:"}</strong><br/>
                <em>"${escapeHTML(it.text)}"</em><br/>
                <small>Gợi ý đáp ngắn: ${escapeHTML(it.replyTip)}</small>
              </div>
              <button class="btn btn-coral" id="m15-next-step">Sang bước cuối (Hỏi đáp) →</button>
            `;
            document.getElementById("m15-next-step").addEventListener("click", () => {
              flow15.audioAnswered = false;
              flow15.step += 1;
              render15MinStep();
            });
          });
        });
      }
      return;
    }

    // STAGE 3: 1 CÂU HỎI ĐÁP BẢO VỆ
    if (flow15.step === 8) {
      const qa = flow15.qa;
      sub.textContent = "Bước 3/3: 1 câu Hỏi – Đáp bảo vệ (60 giây)";
      body.innerHTML = `
        <div class="owl-prompt-row">
          <span class="owl-avatar img-slot" data-fallback="🦉"><img src="assets/owl-think.png" alt="Thầy Cú hỏi" class="asset-img" /></span>
          <div>
            <span class="badge badge-teal">${escapeHTML(qa.tag)}</span>
            <h3 style="margin-top:4px;">"${escapeHTML(qa.q)}"</h3>
            <p class="muted small-text">${escapeHTML(qa.qVi)}</p>
          </div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:14px;">
          <button class="btn btn-teal" id="m15-qa-speak">🔊 Thầy Cú đọc câu hỏi</button>
          <span class="qa-timer-pill" id="m15-qa-clock">⏱ 01:00</span>
          <button class="btn btn-outline btn-sm" id="m15-qa-start">Bắt đầu 60s</button>
        </div>
        ${
          !flow15.qaRevealed
            ? `<p class="muted">Hãy nói thành tiếng câu trả lời tiếng Anh của chị theo khung: <strong>Câu ngắn → Lý do → Ví dụ</strong>.</p>
               <button class="btn btn-coral" id="m15-qa-reveal">Mở đáp án mẫu B2</button>`
            : `
              <div class="model-answer-grid">
                <div class="ma-part"><strong>1. Câu ngắn</strong>${escapeHTML(qa.short)}</div>
                <div class="ma-part p2"><strong>2. Lý do</strong>${escapeHTML(qa.reason)}</div>
                <div class="ma-part p3"><strong>3. Ví dụ đề tài lớp 6</strong>${escapeHTML(qa.example)}</div>
              </div>
              <p class="field-label">Chị tự chấm câu này:</p>
              <div class="srs-actions">
                <button class="srs-btn srs-forgot" data-m15-qarate="weak">Chưa vững<small>Gặp lại nhiều hơn</small></button>
                <button class="srs-btn srs-fuzzy" data-m15-qarate="ok">Tạm ổn<small>Ôn thêm sau</small></button>
                <button class="srs-btn srs-good" data-m15-qarate="strong">Tự tin ✓<small>Nói mượt rồi</small></button>
              </div>
            `
        }
      `;
      initImageFallbacks(body);
      document.getElementById("m15-qa-speak").addEventListener("click", () => speakText(qa.q));
      const startBtn = document.getElementById("m15-qa-start");
      const clockEl = document.getElementById("m15-qa-clock");
      if (startBtn && clockEl) {
        startBtn.addEventListener("click", () => {
          clearFlow15Timer();
          flow15.qaSec = 60;
          clockEl.textContent = "⏱ 01:00";
          clockEl.classList.remove("low");
          flow15TimerId = setInterval(() => {
            flow15.qaSec -= 1;
            clockEl.textContent = `⏱ ${formatMMSS(flow15.qaSec)}`;
            if (flow15.qaSec <= 10) clockEl.classList.add("low");
            if (flow15.qaSec <= 0) {
              clearFlow15Timer();
              playChime();
              showToast("Hết 60 giây! Mở đáp án mẫu để đối chiếu nhé.");
            }
          }, 1000);
        });
      }
      const revBtn = document.getElementById("m15-qa-reveal");
      if (revBtn) {
        revBtn.addEventListener("click", () => {
          flow15.qaRevealed = true;
          render15MinStep();
        });
      }
      body.querySelectorAll("[data-m15-qarate]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.stage.qaScores[qa.id] = btn.dataset.m15Qarate;
          saveState();
          markActivityToday();
          flow15.step = 9;
          render15MinStep();
        });
      });
      return;
    }

    // HOÀN THÀNH 15 PHÚT!
    fill.style.width = "100%";
    sub.textContent = "Hoàn thành lộ trình 15 phút!";
    playChime();
    body.innerHTML = `
      <div style="text-align:center;padding:12px 6px;">
        <div class="img-slot" data-fallback="🦉" style="width:120px;height:120px;margin:0 auto 12px;">
          <img src="assets/owl-cheer.png" alt="Cú chúc mừng" class="asset-img" />
        </div>
        <h2>Tuyệt vời Pinky ơi! 🎉</h2>
        <p>Chị đã hoàn thành trọn gói 15 phút hôm nay: <strong>${flow15.stats.cardsDone} thẻ nhớ</strong>, <strong>${flow15.stats.audioRight}/3 câu nghe đúng</strong> và <strong>1 câu hỏi đáp bảo vệ</strong>.</p>
        <p class="badge badge-coral" style="font-size:0.98rem;padding:8px 16px;">🔥 Chuỗi hiện tại: ${getEffectiveStreak()} ngày liên tiếp</p>
        <div style="margin-top:20px;">
          <button class="btn btn-teal btn-lg" data-close-modal="modal-15m">Xong — Về trang chủ</button>
        </div>
      </div>
    `;
    initImageFallbacks(body);
    renderHome();
  }

  /* ============ SCREEN 1: BẢN ĐỒ TRƯỚC BUỔI ============ */
  let brainDumpActive = false;
  let brainDumpCompared = false;

  function renderMapScreen() {
    const tabs = document.getElementById("map-class-tabs");
    const content = document.getElementById("map-content");
    if (!tabs || !content) return;

    const selNum = state.map.selectedClass || 9;
    tabs.innerHTML = DATA.classMaps
      .map((cm) => {
        const isDeep = cm.depth === "deep";
        const active = cm.num === selNum ? "active" : "";
        return `<button class="class-pill ${isDeep ? "deep-tag" : ""} ${active}" data-cnum="${cm.num}">Class ${cm.num} (${cm.date})${
          isDeep ? " ★" : ""
        }</button>`;
      })
      .join("");

    tabs.querySelectorAll("[data-cnum]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.map.selectedClass = Number(btn.dataset.cnum);
        brainDumpActive = false;
        brainDumpCompared = false;
        saveState();
        renderMapScreen();
      });
    });

    const cm = DATA.classMaps.find((c) => c.num === selNum) || DATA.classMaps[8];
    const lostItems = state.map.lostLogs[cm.num] || [];
    const dumpArr = state.map.brainDumps[cm.num] || ["", "", "", "", ""];

    const upperHiddenClass = brainDumpActive ? "hidden" : "";

    content.innerHTML = `
      <div class="card">
        <div class="card-head">
          <div>
            <span class="badge ${cm.depth === "deep" ? "badge-gold" : "badge-teal"}">
              Class ${cm.num} • ${escapeHTML(cm.date)} ${cm.depth === "deep" ? "• Trọng tâm sắp học ★" : "• Ôn nhanh"}
            </span>
            <h2 style="margin-top:8px;">${escapeHTML(cm.title)}</h2>
            <p class="muted">${escapeHTML(cm.titleVi)}</p>
          </div>
          <button class="btn ${brainDumpActive ? "btn-gold" : "btn-outline"} btn-sm" id="btn-toggle-braindump">
            ${brainDumpActive ? "👁 Hiện lại nội dung bài" : "🧠 Đổ não 5 ý (Ẩn bài)"}
          </button>
        </div>

        <div class="info-banner info-teal">
          <strong>Tài liệu buổi học (theo Syllabus):</strong> ${escapeHTML(cm.readings)}
        </div>

        <!-- NỘI DUNG BẢN ĐỒ (Ẩn hoàn toàn khi đang Đổ não 5 ý) -->
        <div id="map-study-body" class="${upperHiddenClass}">
          <div class="scenario-box">
            <strong>Bài này hỏi gì?</strong><br/>
            ${escapeHTML(cm.bigQuestion)}
          </div>

          <h3 class="subhead">Ý chính (đọc trong 3 phút)</h3>
          <ol style="padding-left:20px;margin:0 0 18px;">
            ${cm.keyPoints.map((kp) => `<li style="margin-bottom:8px;">${escapeHTML(kp)}</li>`).join("")}
          </ol>

          ${
            cm.comparisonTable
              ? `
          <h3 class="subhead">${escapeHTML(cm.comparisonTable.title)}</h3>
          <div class="table-wrap" style="margin-bottom:18px;">
            <table class="clean-table">
              <thead>
                <tr>${cm.comparisonTable.headers.map((h) => `<th>${escapeHTML(h)}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${cm.comparisonTable.rows
                  .map(
                    (row) => `<tr>${row.map((cell, idx) => (idx === 0 ? `<td><strong>${escapeHTML(cell)}</strong></td>` : `<td>${escapeHTML(cell)}</td>`)).join("")}</tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
          `
              : ""
          }

          <h3 class="subhead">10 thuật ngữ cốt lõi (bấm 🔊 để nghe trước khi lên lớp)</h3>
          <div class="terms-grid" style="margin-bottom:20px;">
            ${cm.terms
              .map(
                (t) => `
                <div class="term-chip">
                  <div>
                    <strong>${escapeHTML(t.term)}</strong>
                    <small>${escapeHTML(t.vi)}</small>
                  </div>
                  <button class="speak-mini" data-speak="${escapeHTML(t.term)}" title="Nghe phát âm">🔊</button>
                </div>
              `
              )
              .join("")}
          </div>

          <h3 class="subhead">3 câu đoán trước (Pretesting — gõ đoán của chị trước rồi mới mở gợi ý)</h3>
          ${cm.predictions
            .map((p, idx) => {
              const pKey = `c${cm.num}_p${idx}`;
              const val = state.map.predictions[pKey] || "";
              const revealed = !!state.map.revealedHints[pKey];
              return `
                <div class="predict-box">
                  <p><strong>Câu ${idx + 1}:</strong> ${escapeHTML(p.q)}</p>
                  <textarea class="text-area" rows="2" data-pred-input="${pKey}" placeholder="Chị gõ suy đoán ngắn của mình vào đây (đoán sai vẫn rất tốt cho não!)...">${escapeHTML(val)}</textarea>
                  <div style="margin-top:8px;">
                    <button class="btn btn-teal btn-sm" data-pred-reveal="${pKey}">
                      ${revealed ? "Đã mở gợi ý ✓" : "Mở gợi ý"}
                    </button>
                  </div>
                  ${revealed ? `<div class="predict-hint"><strong>Gợi ý chuẩn:</strong> ${escapeHTML(p.hint)}</div>` : ""}
                </div>
              `;
            })
            .join("")}
        </div>
      </div>

      <!-- Ô GHI CHỖ NGHE LẠC TRÊN LỚP (? giờ:phút) -->
      <div class="card">
        <h3>⏱ Ô "? giờ:phút" — Ghi nhanh chỗ nghe lạc trên lớp</h3>
        <p class="muted small-text">Khi đang nghe thầy/bạn nói bị trôi, đừng hoảng — bấm chèn giờ + ghi 2–3 từ rồi nghe tiếp, tối về mở lại.</p>
        <div class="lost-log-row">
          <input type="text" id="lost-time-input" class="text-input time-inp" placeholder="08:25" />
          <button class="btn btn-outline btn-sm" id="btn-insert-now">Lấy giờ máy</button>
          <input type="text" id="lost-note-input" class="text-input note-inp" placeholder="VD: thầy nói gì về triangulation / bảng 3..." />
          <button class="btn btn-coral btn-sm" id="btn-add-lost">Lưu mốc</button>
        </div>
        <div id="lost-log-list">
          ${
            lostItems.length === 0
              ? '<p class="muted small-text">Chưa có mốc nghe lạc nào cho Class ' + cm.num + '.</p>'
              : lostItems
                  .map(
                    (it) => `
                    <div class="lost-item">
                      <div>
                        <span class="badge badge-gold">? ${escapeHTML(it.time)}</span>
                        <span style="margin-left:8px;${it.resolved ? "text-decoration:line-through;opacity:0.65;" : ""}">${escapeHTML(it.note)}</span>
                      </div>
                      <div style="display:flex;gap:6px;">
                        <button class="btn btn-outline btn-sm" data-lost-toggle="${it.id}">${it.resolved ? "Mở lại" : "Đã hiểu ✓"}</button>
                        <button class="btn btn-ghost-danger btn-sm" data-lost-del="${it.id}">✕</button>
                      </div>
                    </div>
                  `
                  )
                  .join("")
          }
        </div>
      </div>

      <!-- Ô ĐỔ NÃO 5 Ý SAU BUỔI -->
      <div class="card">
        <div class="card-head">
          <div>
            <h3>🧠 Đổ não 5 ý sau buổi học (Retrieval Practice)</h3>
            <p class="muted small-text">Bấm "Bắt đầu đổ não" để ẩn hết bài học ở trên, tự nhớ ra 5 ý rồi mở đối chiếu.</p>
          </div>
          ${
            !brainDumpActive
              ? `<button class="btn btn-coral" id="btn-start-dump">Bắt đầu đổ não (Ẩn bài)</button>`
              : `<button class="btn btn-green" id="btn-finish-dump">Xong — Mở bài để đối chiếu</button>`
          }
        </div>
        ${
          brainDumpActive
            ? `<div class="info-banner info-gold">🙈 Toàn bộ nội dung bài Class ${cm.num} đã được ẩn! Hãy lục lại trí nhớ và ghi ra tối đa 5 ý chị nhớ được.</div>`
            : ""
        }
        <div class="dump-grid">
          ${[0, 1, 2, 3, 4]
            .map(
              (i) => `
              <input type="text" class="text-input" data-dump-idx="${i}" placeholder="Ý nhớ số ${i + 1}..." value="${escapeHTML(dumpArr[i] || "")}" />
            `
            )
            .join("")}
        </div>
        ${
          brainDumpCompared
            ? `
              <div class="info-banner info-green" style="margin-top:12px;">
                <strong>Đối chiếu với 5 ý chính của Class ${cm.num}:</strong>
                <ol style="margin:8px 0 0;padding-left:20px;">
                  ${cm.keyPoints.map((kp) => `<li>${escapeHTML(kp)}</li>`).join("")}
                </ol>
              </div>
            `
            : ""
        }
      </div>
    `;

    // Bind events
    content.querySelectorAll("[data-speak]").forEach((btn) => {
      btn.addEventListener("click", () => speakText(btn.dataset.speak));
    });

    content.querySelectorAll("[data-pred-input]").forEach((ta) => {
      ta.addEventListener("input", () => {
        state.map.predictions[ta.dataset.predInput] = ta.value;
        saveState();
      });
    });

    content.querySelectorAll("[data-pred-reveal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.predReveal;
        const guess = (state.map.predictions[key] || "").trim();
        if (!guess && !state.map.revealedHints[key]) {
          showToast("Chị gõ vài từ đoán trước rồi mới mở gợi ý để nhớ lâu hơn nhé!");
          const ta = content.querySelector(`[data-pred-input="${key}"]`);
          if (ta) ta.focus();
          return;
        }
        state.map.revealedHints[key] = true;
        saveState();
        markActivityToday();
        renderMapScreen();
      });
    });

    const insertNow = document.getElementById("btn-insert-now");
    if (insertNow) {
      insertNow.addEventListener("click", () => {
        const now = new Date();
        const hhmm = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
        document.getElementById("lost-time-input").value = hhmm;
        document.getElementById("lost-note-input").focus();
      });
    }

    const addLost = document.getElementById("btn-add-lost");
    if (addLost) {
      addLost.addEventListener("click", () => {
        const tInp = document.getElementById("lost-time-input");
        const nInp = document.getElementById("lost-note-input");
        const note = nInp.value.trim();
        if (!note) {
          showToast("Ghi nhanh vài từ chỗ nghe lạc rồi bấm Lưu nhé!");
          nInp.focus();
          return;
        }
        const now = new Date();
        const fallbackTime = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
        const time = tInp.value.trim() || fallbackTime;
        if (!state.map.lostLogs[cm.num]) state.map.lostLogs[cm.num] = [];
        state.map.lostLogs[cm.num].unshift({ id: String(Date.now()), time, note, resolved: false });
        saveState();
        showToast("Đã lưu mốc nghe lạc!");
        renderMapScreen();
      });
    }

    content.querySelectorAll("[data-lost-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.lostToggle;
        const arr = state.map.lostLogs[cm.num] || [];
        const found = arr.find((x) => x.id === id);
        if (found) found.resolved = !found.resolved;
        saveState();
        renderMapScreen();
      });
    });

    content.querySelectorAll("[data-lost-del]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.lostDel;
        state.map.lostLogs[cm.num] = (state.map.lostLogs[cm.num] || []).filter((x) => x.id !== id);
        saveState();
        renderMapScreen();
      });
    });

    content.querySelectorAll("[data-dump-idx]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const idx = Number(inp.dataset.dumpIdx);
        if (!state.map.brainDumps[cm.num]) state.map.brainDumps[cm.num] = ["", "", "", "", ""];
        state.map.brainDumps[cm.num][idx] = inp.value;
        saveState();
      });
    });

    const toggleDump = document.getElementById("btn-toggle-braindump");
    if (toggleDump) {
      toggleDump.addEventListener("click", () => {
        brainDumpActive = !brainDumpActive;
        if (brainDumpActive) brainDumpCompared = false;
        renderMapScreen();
      });
    }

    const startDump = document.getElementById("btn-start-dump");
    if (startDump) {
      startDump.addEventListener("click", () => {
        brainDumpActive = true;
        brainDumpCompared = false;
        renderMapScreen();
        showToast("Đã ẩn nội dung bài — mời chị đổ não 5 ý!");
      });
    }

    const finishDump = document.getElementById("btn-finish-dump");
    if (finishDump) {
      finishDump.addEventListener("click", () => {
        brainDumpActive = false;
        brainDumpCompared = true;
        markActivityToday();
        renderMapScreen();
        showToast("Đã mở bài để đối chiếu!");
      });
    }
  }

  /* ============ SCREEN 2: LUYỆN TAI ============ */
  function recordEarAttempt(isCorrect) {
    const key = String(state.ear.speed);
    if (!state.ear.speedStats[key]) state.ear.speedStats[key] = { right: 0, total: 0 };
    state.ear.speedStats[key].total += 1;
    if (isCorrect) state.ear.speedStats[key].right += 1;

    const t = todayISO();
    let todayEntry = state.ear.history.find((h) => h.date === t);
    if (!todayEntry) {
      todayEntry = { date: t, right: 0, total: 0 };
      state.ear.history.push(todayEntry);
      if (state.ear.history.length > 14) state.ear.history.shift();
    }
    todayEntry.total += 1;
    if (isCorrect) todayEntry.right += 1;

    saveState();
    markActivityToday();
    renderEarLevelBanner();
    renderEarChart();
  }

  function renderEarLevelBanner() {
    const banner = document.getElementById("ear-levelup-banner");
    if (!banner) return;
    const sp = state.ear.speed;
    const st = state.ear.speedStats[String(sp)] || { right: 0, total: 0 };
    const idx = SPEEDS.indexOf(sp);
    const acc = st.total ? Math.round((st.right / st.total) * 100) : 0;
    if (st.total >= 5 && acc >= 80 && idx >= 0 && idx < SPEEDS.length - 1) {
      const nextSpeed = SPEEDS[idx + 1];
      banner.classList.remove("hidden");
      banner.innerHTML = `
        🎉 Chị đang đạt <strong>${acc}%</strong> (${st.right}/${st.total} câu) ở tốc độ <strong>${sp}×</strong> — tai đã quen rồi đấy!
        <button class="btn btn-teal btn-sm" id="btn-speed-up-now" style="margin-left:10px;">Lên tốc độ ${nextSpeed}× →</button>
      `;
      document.getElementById("btn-speed-up-now").addEventListener("click", () => {
        state.ear.speed = nextSpeed;
        saveState();
        renderEarScreen();
        showToast(`Đã tăng lên tốc độ ${nextSpeed}×!`);
      });
    } else {
      banner.classList.add("hidden");
    }
  }

  function renderEarChart() {
    const wrap = document.getElementById("ear-chart-container");
    const sum = document.getElementById("ear-stats-summary");
    const badge = document.getElementById("ear-accuracy-badge");
    if (!wrap) return;

    const totals = Object.values(state.ear.speedStats).reduce(
      (a, v) => ({ r: a.r + v.right, t: a.t + v.total }),
      { r: 0, t: 0 }
    );
    const overallPct = totals.t ? Math.round((totals.r / totals.t) * 100) : 0;
    if (badge) badge.textContent = `${overallPct}%`;
    if (sum) {
      sum.textContent = totals.t
        ? `Tổng đã luyện ${totals.t} câu (đúng ${totals.r} câu) • Đạt ≥80% (từ 5 câu) sẽ gợi ý tăng tốc!`
        : "Chưa có lượt luyện nào — bắt đầu vài câu ngay nhé!";
    }

    const hist = state.ear.history || [];
    if (!hist.length) {
      wrap.innerHTML = '<p class="muted small-text">Biểu đồ cột tiến bộ sẽ tự hiện sau câu nghe đầu tiên.</p>';
      return;
    }

    const w = Math.max(320, hist.length * 56 + 40);
    const h = 150;
    const bars = hist
      .map((item, idx) => {
        const pct = item.total ? Math.round((item.right / item.total) * 100) : 0;
        const barH = Math.max(6, Math.round((pct / 100) * 95));
        const x = 28 + idx * 54;
        const y = 112 - barH;
        const fill = pct >= 80 ? "#1e7d53" : pct >= 55 ? "#e7b542" : "#e46653";
        const label = item.date.slice(5).split("-").reverse().join("/");
        return `
          <rect x="${x}" y="${y}" width="32" height="${barH}" rx="6" fill="${fill}" />
          <text x="${x + 16}" y="${y - 5}" text-anchor="middle" font-size="11" font-weight="700" fill="#0c3e45">${pct}%</text>
          <text x="${x + 16}" y="132" text-anchor="middle" font-size="11" fill="#56686c">${label}</text>
        `;
      })
      .join("");

    wrap.innerHTML = `
      <svg width="100%" viewBox="0 0 ${w} ${h}" role="img" aria-label="Biểu đồ tỷ lệ nghe đúng theo ngày">
        <line x1="16" y1="36" x2="${w - 16}" y2="36" stroke="#e7b542" stroke-dasharray="4 4" stroke-width="1.5" />
        <text x="${w - 18}" y="31" text-anchor="end" font-size="10" fill="#8a620b">Mục tiêu 80%</text>
        <line x1="16" y1="112" x2="${w - 16}" y2="112" stroke="#e3dac8" stroke-width="1.5" />
        ${bars}
      </svg>
    `;
  }

  let earAnswered = false;
  let earHintShown = false;
  let earLectureRevealed = false;

  function renderEarScreen() {
    populateVoiceSelect();
    document.querySelectorAll("#speed-pills .pill-btn").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.speed) === state.ear.speed);
    });
    document.querySelectorAll("#ear-mode-tabs .tab-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.earMode === state.ear.mode);
    });
    renderEarLevelBanner();
    renderEarChart();

    const ws = document.getElementById("ear-workspace");
    if (!ws) return;

    // MODE A: NGHE TỪ KHOÁ (36 câu)
    if (state.ear.mode === "cloze") {
      const list = DATA.listening.cloze;
      const idx = ((state.ear.clozeIdx % list.length) + list.length) % list.length;
      const it = list[idx];
      const fullSentence = `${it.before}${it.answer}${it.after}`;

      ws.innerHTML = `
        <div class="card">
          <div class="card-head">
            <span class="badge badge-teal">Câu ${idx + 1} / ${list.length} • Class ${it.classNum}</span>
            <div style="display:flex;gap:6px;">
              <button class="btn btn-outline btn-sm" id="ear-prev">← Trước</button>
              <button class="btn btn-outline btn-sm" id="ear-next">Sau →</button>
            </div>
          </div>

          <div class="owl-prompt-row">
            <span class="owl-avatar img-slot" data-fallback="🦉"><img src="assets/owl-listen.png" alt="Luyện nghe" class="asset-img" /></span>
            <div>
              <strong>Chỉ bắt từ khoá bị khuyết (không cần chép cả câu)</strong>
              <p class="muted small-text">Chị có thể gõ từ khoá hoặc chọn nhanh trong 4 gợi ý bên dưới.</p>
            </div>
          </div>

          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-teal" id="ear-play-cloze">🔊 Nghe (${state.ear.speed}×)</button>
            <button class="btn btn-outline" id="ear-play-slow">🐢 Nghe chậm 0.75×</button>
          </div>

          <div class="cloze-sentence">
            ${escapeHTML(it.before)}<span class="blank-slot ${earAnswered ? "solved" : ""}" id="ear-blank-slot">${
        earAnswered ? escapeHTML(it.answer) : "________"
      }</span>${escapeHTML(it.after)}
          </div>

          <div class="lost-log-row">
            <input type="text" id="ear-type-input" class="text-input note-inp" placeholder="Gõ từ khoá nghe được (VD: ANCOVA)..." ${
              earAnswered ? "disabled" : ""
            } />
            <button class="btn btn-coral" id="ear-check-typed" ${earAnswered ? "disabled" : ""}>Kiểm tra</button>
          </div>

          <p class="small-text muted" style="margin-bottom:6px;">Hoặc chọn nhanh 1 trong 4 từ khoá:</p>
          <div class="choice-grid">
            ${it.choices
              .map(
                (ch) => `<button class="choice-btn" data-cloze-choice="${escapeHTML(ch)}" ${
                  earAnswered ? "disabled" : ""
                }>${escapeHTML(ch)}</button>`
              )
              .join("")}
          </div>

          <div id="ear-feedback"></div>
        </div>
      `;
      initImageFallbacks(ws);

      const finishCloze = (userAnswer, clickedBtn) => {
        if (earAnswered) return;
        earAnswered = true;
        const ok = normalizeText(userAnswer) === normalizeText(it.answer);
        recordEarAttempt(ok);

        const slot = document.getElementById("ear-blank-slot");
        if (slot) {
          slot.textContent = it.answer;
          slot.classList.add("solved");
        }
        ws.querySelectorAll("[data-cloze-choice]").forEach((b) => {
          b.disabled = true;
          if (normalizeText(b.dataset.clozeChoice) === normalizeText(it.answer)) b.classList.add("correct");
          else if (b === clickedBtn && !ok) b.classList.add("wrong");
        });
        const inp = document.getElementById("ear-type-input");
        const chk = document.getElementById("ear-check-typed");
        if (inp) inp.disabled = true;
        if (chk) chk.disabled = true;

        document.getElementById("ear-feedback").innerHTML = `
          <div class="info-banner ${ok ? "info-green" : "info-coral"}" style="margin-top:12px;">
            <strong>${ok ? "Chuẩn xác! 🎉" : "Từ khoá đúng là: " + escapeHTML(it.answer)}</strong><br/>
            <span>Nghĩa Việt: ${escapeHTML(it.vi)}</span>
          </div>
          <button class="btn btn-coral" id="ear-go-next">Câu tiếp theo →</button>
        `;
        document.getElementById("ear-go-next").addEventListener("click", () => {
          state.ear.clozeIdx = (idx + 1) % list.length;
          earAnswered = false;
          saveState();
          renderEarScreen();
        });
      };

      document.getElementById("ear-play-cloze").addEventListener("click", () => speakText(fullSentence));
      document.getElementById("ear-play-slow").addEventListener("click", () => speakText(fullSentence, 0.75));
      document.getElementById("ear-prev").addEventListener("click", () => {
        state.ear.clozeIdx = (idx - 1 + list.length) % list.length;
        earAnswered = false;
        saveState();
        renderEarScreen();
      });
      document.getElementById("ear-next").addEventListener("click", () => {
        state.ear.clozeIdx = (idx + 1) % list.length;
        earAnswered = false;
        saveState();
        renderEarScreen();
      });

      const checkBtn = document.getElementById("ear-check-typed");
      const typeInp = document.getElementById("ear-type-input");
      if (checkBtn && typeInp) {
        const submitTyped = () => {
          const val = typeInp.value.trim();
          if (!val) {
            showToast("Chị gõ từ khoá hoặc bấm chọn 1 trong 4 đáp án nhé!");
            return;
          }
          finishCloze(val, null);
        };
        checkBtn.addEventListener("click", submitTyped);
        typeInp.addEventListener("keydown", (e) => {
          if (e.key === "Enter") submitTyped();
        });
      }

      ws.querySelectorAll("[data-cloze-choice]").forEach((btn) => {
        btn.addEventListener("click", () => finishCloze(btn.dataset.clozeChoice, btn));
      });
      return;
    }

    // MODE B: "THẦY HỎI GÌ?" (30 câu)
    if (state.ear.mode === "question") {
      const list = DATA.listening.questions;
      const idx = ((state.ear.qIdx % list.length) + list.length) % list.length;
      const it = list[idx];

      // Trộn thứ tự hiển thị ổn định theo index câu để đáp án không luôn ở ô 1
      const order = [0, 1, 2, 3].sort((a, b) => ((a * 7 + idx * 3) % 5) - ((b * 7 + idx * 3) % 5));

      ws.innerHTML = `
        <div class="card">
          <div class="card-head">
            <span class="badge badge-teal">Câu hỏi seminar ${idx + 1} / ${list.length}</span>
            <div style="display:flex;gap:6px;">
              <button class="btn btn-outline btn-sm" id="ear-q-prev">← Trước</button>
              <button class="btn btn-outline btn-sm" id="ear-q-next">Sau →</button>
            </div>
          </div>

          <div class="owl-prompt-row">
            <span class="owl-avatar img-slot" data-fallback="🦉"><img src="assets/owl-think.png" alt="Thầy hỏi gì" class="asset-img" /></span>
            <div>
              <strong>Thầy vừa hỏi gì trong lớp seminar?</strong>
              <p class="muted small-text">Bấm nghe rồi chọn đúng nghĩa tiếng Việt trước khi mở lời tiếng Anh.</p>
            </div>
          </div>

          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
            <button class="btn btn-teal" id="ear-play-q">🔊 Nghe thầy hỏi (${state.ear.speed}×)</button>
            <button class="btn btn-outline" id="ear-play-q-slow">🐢 Nghe chậm 0.75×</button>
            <button class="btn btn-ghost btn-sm" id="ear-peek-q">${earHintShown ? "Đã mở lời tiếng Anh" : "Hé xem chữ tiếng Anh"}</button>
          </div>

          ${
            earHintShown || earAnswered
              ? `<div class="info-banner info-teal"><strong>Câu tiếng Anh:</strong> "${escapeHTML(it.text)}"</div>`
              : ""
          }

          <div class="choice-grid">
            ${order
              .map(
                (optIdx) =>
                  `<button class="choice-btn" data-qopt="${optIdx}" ${earAnswered ? "disabled" : ""}>${escapeHTML(
                    it.options[optIdx]
                  )}</button>`
              )
              .join("")}
          </div>
          <div id="ear-q-fb"></div>
        </div>
      `;
      initImageFallbacks(ws);

      document.getElementById("ear-play-q").addEventListener("click", () => speakText(it.text));
      document.getElementById("ear-play-q-slow").addEventListener("click", () => speakText(it.text, 0.75));
      document.getElementById("ear-peek-q").addEventListener("click", () => {
        earHintShown = true;
        renderEarScreen();
      });
      document.getElementById("ear-q-prev").addEventListener("click", () => {
        state.ear.qIdx = (idx - 1 + list.length) % list.length;
        earAnswered = false;
        earHintShown = false;
        saveState();
        renderEarScreen();
      });
      document.getElementById("ear-q-next").addEventListener("click", () => {
        state.ear.qIdx = (idx + 1) % list.length;
        earAnswered = false;
        earHintShown = false;
        saveState();
        renderEarScreen();
      });

      ws.querySelectorAll("[data-qopt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (earAnswered) return;
          earAnswered = true;
          const picked = Number(btn.dataset.qopt);
          const ok = picked === it.correct;
          recordEarAttempt(ok);

          ws.querySelectorAll("[data-qopt]").forEach((b) => {
            b.disabled = true;
            const o = Number(b.dataset.qopt);
            if (o === it.correct) b.classList.add("correct");
            else if (o === picked && !ok) b.classList.add("wrong");
          });

          document.getElementById("ear-q-fb").innerHTML = `
            <div class="info-banner ${ok ? "info-green" : "info-coral"}" style="margin-top:12px;">
              <strong>${ok ? "Bắt đúng ý câu hỏi! 🎉" : "Chưa khớp — câu thầy hỏi là:"}</strong><br/>
              <em>"${escapeHTML(it.text)}"</em><br/>
              <strong>Gợi ý đáp ngắn B2:</strong> ${escapeHTML(it.replyTip)}
              <div style="margin-top:6px;">
                <button class="btn btn-outline btn-sm" id="ear-speak-reply">🔊 Nghe câu trả lời gợi ý</button>
              </div>
            </div>
            <button class="btn btn-coral" id="ear-q-gonext">Câu hỏi tiếp theo →</button>
          `;
          document.getElementById("ear-speak-reply").addEventListener("click", () => speakText(it.replyTip));
          document.getElementById("ear-q-gonext").addEventListener("click", () => {
            state.ear.qIdx = (idx + 1) % list.length;
            earAnswered = false;
            earHintShown = false;
            saveState();
            renderEarScreen();
          });
        });
      });
      return;
    }

    // MODE C: ĐOẠN GIẢNG NGẮN (8 đoạn 4–6 câu)
    const lecs = DATA.listening.lectures;
    const lIdx = ((state.ear.lecIdx % lecs.length) + lecs.length) % lecs.length;
    const lec = lecs[lIdx];
    const savedKw = state.ear.lectureNotes[lec.id] || ["", "", ""];

    // Tô sáng từ khoá mục tiêu khi mở lời
    let highlightedTranscript = escapeHTML(lec.audioText);
    lec.keywords.forEach((kw) => {
      const re = new RegExp(`(${kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
      highlightedTranscript = highlightedTranscript.replace(re, '<span class="kw-highlight">$1</span>');
    });

    // Kiểm tra số từ khoá chị bắt trúng
    const matchedCount = countKeywordHits(savedKw, lec.keywords);

    ws.innerHTML = `
      <div class="card">
        <div class="pill-scroll">
          ${lecs
            .map(
              (l, i) =>
                `<button class="class-pill ${i === lIdx ? "active" : ""}" data-lec-pick="${i}">Đoạn ${i + 1} (C${l.classNum})</button>`
            )
            .join("")}
        </div>

        <span class="badge badge-teal">Class ${lec.classNum} • Nghe 4 bước (Vandergrift &amp; Goh, 2012)</span>
        <h3 style="margin-top:8px;">${escapeHTML(lec.title)}</h3>
        <p class="muted small-text">1. Plan (đoán chủ đề từ tiêu đề) → 2. Monitor (nghe &amp; bắt 3 từ khoá) → 3. Solve (nghe lại chỗ mờ) → 4. Evaluate (mở lời đối chiếu).</p>

        <div style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0 16px;">
          <button class="btn btn-teal" id="lec-play">🔊 Nghe đoạn giảng (${state.ear.speed}×)</button>
          <button class="btn btn-outline" id="lec-play-slow">🐢 Nghe chậm 0.75×</button>
          <button class="btn btn-ghost" id="lec-stop">⏹ Dừng</button>
        </div>

        <p class="field-label">Ghi 3 từ khoá tiếng Anh chị nghe bắt được:</p>
        <div class="rescue-grid" style="margin-bottom:14px;">
          ${[0, 1, 2]
            .map(
              (i) =>
                `<input type="text" class="text-input" data-lec-kw="${i}" placeholder="Từ khoá ${i + 1}..." value="${escapeHTML(
                  savedKw[i] || ""
                )}" />`
            )
            .join("")}
        </div>

        <button class="btn btn-coral" id="lec-reveal-btn">
          ${earLectureRevealed ? "Ẩn lời giảng để nghe lại" : "Mở lời giảng & đối chiếu từ khoá"}
        </button>

        ${
          earLectureRevealed
            ? `
              <div class="info-banner info-green" style="margin-top:14px;">
                <strong>Kết quả bắt từ khoá:</strong> Chị bắt trùng <strong>${matchedCount}/3</strong> từ khoá trọng tâm!
                <br/><small>Từ khoá chính của đoạn: ${lec.keywords.map((k) => `<strong>${escapeHTML(k)}</strong>`).join(" • ")}</small>
              </div>
              <div class="scenario-box" style="margin-top:10px;">
                <strong>Lời giảng đầy đủ:</strong><br/>
                ${highlightedTranscript}
              </div>
              <div class="info-banner info-teal">
                <strong>Tóm tắt tiếng Việt:</strong> ${escapeHTML(lec.summaryVi)}
              </div>
            `
            : ""
        }
      </div>
    `;

    ws.querySelectorAll("[data-lec-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopSpeaking();
        state.ear.lecIdx = Number(btn.dataset.lecPick);
        earLectureRevealed = false;
        saveState();
        renderEarScreen();
      });
    });

    document.getElementById("lec-play").addEventListener("click", () => speakText(lec.audioText));
    document.getElementById("lec-play-slow").addEventListener("click", () => speakText(lec.audioText, 0.75));
    document.getElementById("lec-stop").addEventListener("click", stopSpeaking);

    ws.querySelectorAll("[data-lec-kw]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const i = Number(inp.dataset.lecKw);
        if (!state.ear.lectureNotes[lec.id]) state.ear.lectureNotes[lec.id] = ["", "", ""];
        state.ear.lectureNotes[lec.id][i] = inp.value;
        saveState();
      });
    });

    document.getElementById("lec-reveal-btn").addEventListener("click", () => {
      const notes = state.ear.lectureNotes[lec.id] || ["", "", ""];
      const filled = notes.filter((x) => x.trim().length > 0).length;
      if (!earLectureRevealed && filled === 0) {
        showToast("Thử gõ ít nhất 1–3 từ khoá nghe được trước khi mở lời nhé!");
        return;
      }
      earLectureRevealed = !earLectureRevealed;
      if (earLectureRevealed) {
        const hits = countKeywordHits(notes, lec.keywords);
        recordEarAttempt(hits >= 2);
      }
      renderEarScreen();
    });
  }

  /* ============ SCREEN 3: THẺ NHỚ (84 thẻ, SRS 0-1-3-7-14 ngày) ============ */
  let cardsQueue = [];
  let currentCardFlipped = false;
  let cardsBrowseMode = false;
  let cardsSearchQuery = "";

  function syncCustomCards() {
    const custom = (state.v2 && state.v2.customCards) || [];
    for (let i = DATA.flashcards.length - 1; i >= 0; i--) {
      if (DATA.flashcards[i].isCustom) DATA.flashcards.splice(i, 1);
    }
    custom.forEach((c) => DATA.flashcards.push(Object.assign({}, c, { isCustom: true })));
  }

  function buildCardsQueue() {
    syncCustomCards();
    const filter = state.cards.filter || "due";
    let list;
    if (filter === "due") {
      list = getDueCards();
    } else if (filter === "all") {
      list = DATA.flashcards.slice();
    } else {
      const cNum = Number(filter);
      list = DATA.flashcards.filter((c) => c.classNum === cNum);
    }
    // Ưu tiên thẻ đến hạn lên trước
    list.sort((a, b) => {
      const da = isCardDue(a.id) ? 0 : 1;
      const db = isCardDue(b.id) ? 0 : 1;
      if (da !== db) return da - db;
      return getCardRecord(a.id).step - getCardRecord(b.id).step;
    });
    cardsQueue = list;
    currentCardFlipped = false;
  }

  function renderCardsKPI() {
    const row = document.getElementById("cards-kpi-row");
    if (!row) return;
    const total = DATA.flashcards.length;
    const due = getDueCards().length;
    const mastered = DATA.flashcards.filter((c) => getCardRecord(c.id).step >= 3).length;
    const seen = DATA.flashcards.filter((c) => getCardRecord(c.id).reviews > 0).length;
    row.innerHTML = `
      <span class="badge badge-coral">Đến hạn hôm nay: ${due}</span>
      <span class="badge badge-teal">Đã học: ${seen}/${total}</span>
      <span class="badge badge-green">Nhớ chắc (≥7 ngày): ${mastered}</span>
    `;
  }

  function renderCardsScreen() {
    const sel = document.getElementById("cards-class-filter");
    if (sel) sel.value = state.cards.filter || "due";
    const toggleBtn = document.getElementById("btn-cards-view-toggle");
    if (toggleBtn) {
      toggleBtn.textContent = cardsBrowseMode ? "← Quay lại học thẻ" : `Xem danh sách tra cứu (${DATA.flashcards.length})`;
    }
    renderCardsKPI();

    const studyArea = document.getElementById("cards-study-area");
    const browseArea = document.getElementById("cards-browse-area");
    if (!studyArea || !browseArea) return;

    studyArea.classList.toggle("hidden", cardsBrowseMode);
    browseArea.classList.toggle("hidden", !cardsBrowseMode);

    if (cardsBrowseMode) {
      const q = normalizeText(cardsSearchQuery);
      const filtered = DATA.flashcards.filter((c) => {
        if (state.cards.filter !== "due" && state.cards.filter !== "all" && c.classNum !== Number(state.cards.filter)) {
          return false;
        }
        if (!q) return true;
        return normalizeText(`${c.term} ${c.vi} ${c.explain}`).includes(q);
      });

      browseArea.innerHTML = `
        <div class="card">
          <input type="text" id="cards-search-input" class="text-input" placeholder="Tìm nhanh thuật ngữ tiếng Anh hoặc tiếng Việt..." value="${escapeHTML(
            cardsSearchQuery
          )}" style="margin-bottom:14px;" />
          <p class="muted small-text">Hiển thị ${filtered.length} thuật ngữ:</p>
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${filtered
              .map((c) => {
                const rec = getCardRecord(c.id);
                return `
                  <div class="term-chip">
                    <div>
                      <span class="badge badge-teal">Class ${c.classNum}</span>
                      <span class="badge badge-gold">Bậc ${SRS_INTERVALS[rec.step]} ngày</span>
                      <strong style="margin-top:4px;">${escapeHTML(c.term)} <span class="muted" style="font-weight:400;">${escapeHTML(
                  c.ipa
                )}</span></strong>
                      <div><strong>${escapeHTML(c.vi)}</strong> — ${escapeHTML(c.explain)}</div>
                      <small>Ví dụ lớp 6: ${escapeHTML(c.example)}</small>
                    </div>
                    <button class="speak-mini" data-fc-speak="${escapeHTML(c.term)}" title="Đọc tiếng Anh">🔊</button>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      `;
      const sInp = document.getElementById("cards-search-input");
      if (sInp) {
        sInp.addEventListener("input", () => {
          cardsSearchQuery = sInp.value;
          renderCardsScreen();
        });
      }
      browseArea.querySelectorAll("[data-fc-speak]").forEach((b) => {
        b.addEventListener("click", () => speakText(b.dataset.fcSpeak));
      });
      return;
    }

    if (!cardsQueue.length) buildCardsQueue();

    if (!cardsQueue.length) {
      studyArea.innerHTML = `
        <div class="card" style="text-align:center;padding:28px;">
          <div class="img-slot" data-fallback="🦉" style="width:110px;height:110px;margin:0 auto 10px;">
            <img src="assets/owl-cheer.png" alt="Xong thẻ hôm nay" class="asset-img" />
          </div>
          <h2>Tuyệt vời! Hết thẻ đến hạn hôm nay rồi 🎉</h2>
          <p class="muted">Chị có thể chọn lọc theo từng Class (VD: Class 9, Class 13, Class 4) để ôn thêm nếu muốn.</p>
          <button class="btn btn-teal" id="btn-study-all-cards">Ôn tiếp tất cả ${DATA.flashcards.length} thẻ</button>
        </div>
      `;
      initImageFallbacks(studyArea);
      document.getElementById("btn-study-all-cards").addEventListener("click", () => {
        state.cards.filter = "all";
        saveState();
        buildCardsQueue();
        renderCardsScreen();
      });
      return;
    }

    const card = cardsQueue[0];
    const rec = getCardRecord(card.id);
    const nextGoodDays = SRS_INTERVALS[rec.reviews === 0 ? 1 : Math.min(SRS_INTERVALS.length - 1, rec.step + 1)];

    studyArea.innerHTML = `
      <div class="flashcard-stage">
        <div class="flashcard">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="badge badge-teal">Class ${card.classNum}</span>
            <span class="muted small-text">Còn ${cardsQueue.length} thẻ trong lượt</span>
          </div>

          <div class="fc-term">${escapeHTML(card.term)}</div>
          <div class="fc-ipa">${escapeHTML(card.ipa)}</div>

          <button class="btn btn-outline btn-sm" id="fc-speak-btn">🔊 Đọc giọng Anh</button>

          ${
            !currentCardFlipped
              ? `
                <div class="info-banner info-gold" style="margin-top:18px;text-align:left;">
                  <strong>Quy tắc Tự nhớ (Retrieval Practice):</strong> Thử tự giải thích nghĩa tiếng Việt và liên hệ lớp 6 trong đầu trước khi lật thẻ nhé!
                </div>
                <button class="btn btn-coral btn-lg" id="fc-flip-btn" style="margin-top:6px;">Lật thẻ xem đáp án</button>
              `
              : `
                <div class="fc-back">
                  <div class="fc-vi">${escapeHTML(card.vi)}</div>
                  <p>${escapeHTML(card.explain)}</p>
                  <div class="fc-example"><strong>Ví dụ lớp 6 / THCS:</strong> ${escapeHTML(card.example)}</div>

                  <p class="small-text muted" style="margin:14px 0 4px;">Chị vừa tự nhớ được mức nào?</p>
                  <div class="srs-actions">
                    <button class="srs-btn srs-forgot" data-srs-rate="forgot">Quên<small>0 ngày (gặp lại ngay)</small></button>
                    <button class="srs-btn srs-fuzzy" data-srs-rate="fuzzy">Mờ<small>1 ngày</small></button>
                    <button class="srs-btn srs-good" data-srs-rate="good">Nhớ ✓<small>${nextGoodDays} ngày</small></button>
                  </div>
                </div>
              `
          }
        </div>
      </div>
    `;

    document.getElementById("fc-speak-btn").addEventListener("click", () => speakText(card.term));
    const flipBtn = document.getElementById("fc-flip-btn");
    if (flipBtn) {
      flipBtn.addEventListener("click", () => {
        currentCardFlipped = true;
        renderCardsScreen();
      });
    }

    studyArea.querySelectorAll("[data-srs-rate]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const rating = btn.dataset.srsRate;
        const waitDays = rateFlashcard(card.id, rating);
        const current = cardsQueue.shift();
        if (rating === "forgot") {
          // Chèn lại sau 2–3 thẻ để chị nhớ ngay trong buổi
          const pos = Math.min(cardsQueue.length, 3);
          cardsQueue.splice(pos, 0, current);
          showToast("Không sao! Thẻ sẽ quay lại sau vài lượt nữa.");
        } else {
          showToast(`Đã hẹn ôn lại sau ${waitDays} ngày!`);
        }
        currentCardFlipped = false;
        renderCardsScreen();
      });
    });
  }

  /* ============ SCREEN 4: THÁM TỬ THIẾT KẾ ============ */
  function renderDetectiveScreen() {
    document.querySelectorAll("#detective-tabs .tab-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.detMode === state.detective.mode);
    });
    const ws = document.getElementById("detective-workspace");
    if (!ws) return;

    // VÒNG 1: ĐOÁN THIẾT KẾ (32 tình huống lớp 6–9)
    if (state.detective.mode === "designs") {
      const all = DATA.detective.cases;
      const filter = state.detective.caseFilter || "all";
      const list = all.filter((c) => {
        const res = state.detective.caseResults[c.id];
        if (filter === "unsolved") return !res;
        if (filter === "wrong") return res && !res.correct;
        return true;
      });

      const solvedCount = Object.keys(state.detective.caseResults).length;
      const rightCount = Object.values(state.detective.caseResults).filter((r) => r.correct).length;

      if (!list.length) {
        ws.innerHTML = `
          <div class="card" style="text-align:center;">
            <h3>Không còn tình huống nào trong mục lọc này! 🎉</h3>
            <p class="muted">Chị đã giải ${solvedCount}/${all.length} vụ (đúng ${rightCount} vụ).</p>
            <button class="btn btn-teal" id="det-show-all">Xem tất cả 32 tình huống</button>
          </div>
        `;
        document.getElementById("det-show-all").addEventListener("click", () => {
          state.detective.caseFilter = "all";
          state.detective.caseIdx = 0;
          saveState();
          renderDetectiveScreen();
        });
        return;
      }

      const idx = ((state.detective.caseIdx % list.length) + list.length) % list.length;
      const item = list[idx];
      const existing = state.detective.caseResults[item.id];
      const labels = DATA.detective.designLabels;

      ws.innerHTML = `
        <div class="card">
          <div class="card-head">
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
              <span class="badge badge-teal">Vụ án ${idx + 1} / ${list.length}</span>
              <span class="badge badge-gold">${escapeHTML(item.grade)}</span>
              <span class="badge badge-green">Đúng ${rightCount}/${solvedCount || 0}</span>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <select id="det-filter-sel" class="select-input" style="padding:6px 10px;font-size:0.88rem;">
                <option value="all" ${filter === "all" ? "selected" : ""}>Tất cả (32)</option>
                <option value="unsolved" ${filter === "unsolved" ? "selected" : ""}>Chưa giải</option>
                <option value="wrong" ${filter === "wrong" ? "selected" : ""}>Làm sai để ôn lại</option>
              </select>
              <button class="btn btn-outline btn-sm" id="det-prev">←</button>
              <button class="btn btn-outline btn-sm" id="det-next">→</button>
            </div>
          </div>

          <div class="scenario-box">${escapeHTML(item.scenario)}</div>

          <p class="field-label">Đây là thiết kế nghiên cứu nào?</p>
          <div class="choice-grid">
            ${item.options
              .map((opt) => {
                let cls = "";
                if (existing) {
                  if (opt === item.answer) cls = "correct";
                  else if (opt === existing.picked && !existing.correct) cls = "wrong";
                }
                return `<button class="choice-btn ${cls}" data-det-opt="${escapeHTML(opt)}" ${
                  existing ? "disabled" : ""
                }>${escapeHTML(labels[opt] || opt)}</button>`;
              })
              .join("")}
          </div>

          ${
            existing
              ? `
                <div class="info-banner ${existing.correct ? "info-green" : "info-coral"}" style="margin-top:14px;">
                  <strong>${existing.correct ? "Phá án chính xác! 🕵️‍♀️" : "Chưa trúng — đáp án đúng là: " + escapeHTML(labels[item.answer])}</strong>
                  <p style="margin:6px 0 0;"><strong>Vì sao đúng:</strong> ${escapeHTML(item.whyCorrect)}</p>
                </div>
                <div class="info-banner info-teal">
                  <strong>Vì sao các lựa chọn kia chưa đúng:</strong>
                  <ul class="why-wrong-list">
                    ${Object.keys(item.whyWrong)
                      .map((wk) => `<li><strong>${escapeHTML(labels[wk] || wk)}:</strong> ${escapeHTML(item.whyWrong[wk])}</li>`)
                      .join("")}
                  </ul>
                </div>
                <div style="display:flex;gap:10px;flex-wrap:wrap;">
                  <button class="btn btn-coral" id="det-go-next">Vụ án tiếp theo →</button>
                  <button class="btn btn-outline btn-sm" id="det-retry-one">Làm lại vụ này</button>
                </div>
              `
              : ""
          }
        </div>
      `;

      document.getElementById("det-filter-sel").addEventListener("change", (e) => {
        state.detective.caseFilter = e.target.value;
        state.detective.caseIdx = 0;
        saveState();
        renderDetectiveScreen();
      });
      document.getElementById("det-prev").addEventListener("click", () => {
        state.detective.caseIdx = (idx - 1 + list.length) % list.length;
        saveState();
        renderDetectiveScreen();
      });
      document.getElementById("det-next").addEventListener("click", () => {
        state.detective.caseIdx = (idx + 1) % list.length;
        saveState();
        renderDetectiveScreen();
      });

      ws.querySelectorAll("[data-det-opt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const picked = btn.dataset.detOpt;
          state.detective.caseResults[item.id] = { picked, correct: picked === item.answer };
          saveState();
          markActivityToday();
          renderDetectiveScreen();
        });
      });

      const goNext = document.getElementById("det-go-next");
      if (goNext) {
        goNext.addEventListener("click", () => {
          state.detective.caseIdx = (idx + 1) % list.length;
          saveState();
          renderDetectiveScreen();
        });
      }
      const retryBtn = document.getElementById("det-retry-one");
      if (retryBtn) {
        retryBtn.addEventListener("click", () => {
          delete state.detective.caseResults[item.id];
          saveState();
          renderDetectiveScreen();
        });
      }
      return;
    }

    // VÒNG 2: BẮT LỖI NÓI QUÁ (12 câu)
    const ocs = DATA.detective.overclaims;
    const oIdx = ((state.detective.ocIdx % ocs.length) + ocs.length) % ocs.length;
    const oc = ocs[oIdx];
    const res = state.detective.ocResults[oc.id];
    const ocRight = Object.values(state.detective.ocResults).filter((r) => r.correct).length;

    ws.innerHTML = `
      <div class="card">
        <div class="card-head">
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <span class="badge badge-coral">Vòng Bắt lỗi nói quá • ${oIdx + 1} / ${ocs.length}</span>
            <span class="badge badge-green">Bắt trúng ${ocRight}/${Object.keys(state.detective.ocResults).length}</span>
          </div>
          <div style="display:flex;gap:6px;">
            <button class="btn btn-outline btn-sm" id="oc-prev">←</button>
            <button class="btn btn-outline btn-sm" id="oc-next">→</button>
          </div>
        </div>

        <p class="muted small-text">Cẩn thận các bẫy kinh điển: <strong>tương quan ≠ nhân quả</strong>, <strong>p &gt; .05 ≠ giống nhau</strong>, <strong>mẫu 1 trường ≠ khái quát hết</strong>!</p>

        <div class="scenario-box">
          <strong>Câu kết luận cần soi:</strong>
          <p style="margin:6px 0 4px;"><em>"${escapeHTML(oc.claimEn)}"</em></p>
          <small class="muted">(${escapeHTML(oc.claimVi)})</small>
        </div>

        <div class="choice-grid">
          ${oc.options
            .map((opt, i) => {
              let cls = "";
              if (res) {
                if (i === oc.answer) cls = "correct";
                else if (i === res.picked && !res.correct) cls = "wrong";
              }
              return `<button class="choice-btn ${cls}" data-oc-opt="${i}" ${res ? "disabled" : ""}>${escapeHTML(opt)}</button>`;
            })
            .join("")}
        </div>

        ${
          res
            ? `
              <div class="info-banner ${res.correct ? "info-green" : "info-coral"}" style="margin-top:14px;">
                <strong>${res.correct ? "Mắt tinh quá chị ơi! 🎯" : "Đáp án đúng: " + escapeHTML(oc.options[oc.answer])}</strong>
                <p style="margin:6px 0 0;">${escapeHTML(oc.explain)}</p>
              </div>
              <div class="info-banner info-teal">
                <strong>Câu viết lại thận trọng (Hedged B2):</strong>
                <p style="margin:6px 0 8px;"><em>${escapeHTML(oc.hedgedEn)}</em></p>
                <button class="btn btn-outline btn-sm" id="oc-speak-hedge">🔊 Nghe câu viết lại</button>
              </div>
              <div style="display:flex;gap:10px;">
                <button class="btn btn-coral" id="oc-gonext">Câu tiếp theo →</button>
                <button class="btn btn-outline btn-sm" id="oc-retry">Làm lại</button>
              </div>
            `
            : ""
        }
      </div>
    `;

    document.getElementById("oc-prev").addEventListener("click", () => {
      state.detective.ocIdx = (oIdx - 1 + ocs.length) % ocs.length;
      saveState();
      renderDetectiveScreen();
    });
    document.getElementById("oc-next").addEventListener("click", () => {
      state.detective.ocIdx = (oIdx + 1) % ocs.length;
      saveState();
      renderDetectiveScreen();
    });
    ws.querySelectorAll("[data-oc-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const picked = Number(btn.dataset.ocOpt);
        state.detective.ocResults[oc.id] = { picked, correct: picked === oc.answer };
        saveState();
        markActivityToday();
        renderDetectiveScreen();
      });
    });
    const spkH = document.getElementById("oc-speak-hedge");
    if (spkH) spkH.addEventListener("click", () => speakText(oc.hedgedEn));
    const gn = document.getElementById("oc-gonext");
    if (gn) {
      gn.addEventListener("click", () => {
        state.detective.ocIdx = (oIdx + 1) % ocs.length;
        saveState();
        renderDetectiveScreen();
      });
    }
    const rt = document.getElementById("oc-retry");
    if (rt) {
      rt.addEventListener("click", () => {
        delete state.detective.ocResults[oc.id];
        saveState();
        renderDetectiveScreen();
      });
    }
  }

  /* ============ SCREEN 5: PHÒNG BẢO VỆ ============ */
  let activeQA = null;
  let qaRevealed = false;
  let qaTimerSec = 60;
  let qaTimerInterval = null;

  // MediaRecorder state (session clips)
  let mediaRecorder = null;
  let mediaStream = null;
  let recordChunks = [];
  let isRecording = false;
  let recSeconds = 0;
  let recTimerInterval = null;
  let recordedClips = [];

  // Presentation 15' / Q&A 10' Timer state
  let presMode = "present"; // "present" | "qa"
  let presElapsed = 0;
  let presRunning = false;
  let presInterval = null;
  let presHitMilestones = {};

  // 30-second script timer
  let s30Remaining = 30;
  let s30Interval = null;

  function pickWeightedQA(excludeId) {
    const list = DATA.defense.qa.filter((q) => q.id !== excludeId);
    const pool = [];
    list.forEach((item) => {
      const score = state.stage.qaScores[item.id];
      // Câu yếu xuất hiện nhiều gấp 5 lần câu tự tin!
      const weight = score === "weak" ? 6 : !score ? (item.core ? 4 : 3) : score === "ok" ? 2 : 1;
      for (let i = 0; i < weight; i++) pool.push(item);
    });
    return pool[Math.floor(Math.random() * pool.length)] || DATA.defense.qa[0];
  }

  function stopQATimer() {
    if (qaTimerInterval) {
      clearInterval(qaTimerInterval);
      qaTimerInterval = null;
    }
  }

  function stopS30Timer() {
    if (s30Interval) {
      clearInterval(s30Interval);
      s30Interval = null;
    }
  }

  function renderStageScreen() {
    stopQATimer();
    stopS30Timer();
    document.querySelectorAll("#stage-tabs .tab-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.stageMode === state.stage.mode);
    });
    const ws = document.getElementById("stage-workspace");
    if (!ws) return;

    // TAB A: HỎI ĐÁP 60 GIÂY VỚI THẦY CÚ
    if (state.stage.mode === "qa") {
      if (!activeQA) activeQA = pickWeightedQA();
      const qa = activeQA;
      const weakCnt = Object.values(state.stage.qaScores).filter((v) => v === "weak").length;
      const strongCnt = Object.values(state.stage.qaScores).filter((v) => v === "strong").length;
      const curStatus = state.stage.qaScores[qa.id];

      ws.innerHTML = `
        <div class="card">
          <div class="card-head">
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
              <span class="badge badge-teal">${escapeHTML(qa.tag)}</span>
              ${qa.core ? '<span class="badge badge-gold">Câu trọng tâm</span>' : '<span class="badge badge-teal">Mở rộng</span>'}
              <span class="badge badge-green">Tự tin: ${strongCnt}/${DATA.defense.qa.length}</span>
              ${weakCnt ? `<span class="badge badge-coral">Cần ôn kỹ: ${weakCnt}</span>` : ""}
            </div>
            <select id="qa-jump-select" class="select-input" style="max-width:250px;padding:6px 10px;font-size:0.86rem;">
              ${DATA.defense.qa
                .map((item, idx) => {
                  const st = state.stage.qaScores[item.id];
                  const mark = st === "strong" ? "✓ " : st === "weak" ? "⚠ " : "";
                  return `<option value="${item.id}" ${item.id === qa.id ? "selected" : ""}>${mark}${idx + 1}. ${escapeHTML(
                    item.q.slice(0, 40)
                  )}...</option>`;
                })
                .join("")}
            </select>
          </div>

          <div class="owl-prompt-row">
            <span class="owl-avatar img-slot" data-fallback="🦉"><img src="assets/owl-think.png" alt="Thầy Cú hỏi" class="asset-img" /></span>
            <div>
              <h2 style="font-size:1.22rem;">"${escapeHTML(qa.q)}"</h2>
              <p class="muted">${escapeHTML(qa.qVi)}</p>
            </div>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:16px;">
            <button class="btn btn-teal" id="qa-speak-btn">🔊 Thầy Cú đọc câu hỏi</button>
            <span class="qa-timer-pill ${qaTimerSec <= 10 ? "low" : ""}" id="qa-clock">⏱ ${formatMMSS(qaTimerSec)}</span>
            <button class="btn btn-coral btn-sm" id="qa-start-60">Bắt đầu 60s</button>
            <button class="btn btn-outline btn-sm" id="qa-reset-60">Đặt lại</button>
          </div>

          ${
            !qaRevealed
              ? `
                <div class="info-banner info-teal">
                  Nói to bằng tiếng Anh trong 60 giây theo công thức 3 bước: <strong>1. Câu ngắn</strong> → <strong>2. Lý do</strong> → <strong>3. Ví dụ lớp 6</strong>.
                </div>
                <div style="display:flex;gap:10px;flex-wrap:wrap;">
                  <button class="btn btn-coral btn-lg" id="qa-reveal-btn">Mở đáp án mẫu B2</button>
                  <button class="btn btn-outline" id="qa-skip-btn">Đổi câu khác ↻</button>
                </div>
              `
              : `
                <div class="model-answer-grid">
                  <div class="ma-part"><strong>1. Câu ngắn (Short answer)</strong>${escapeHTML(qa.short)}</div>
                  <div class="ma-part p2"><strong>2. Lý do (Reason)</strong>${escapeHTML(qa.reason)}</div>
                  <div class="ma-part p3"><strong>3. Ví dụ đề tài lớp 6 (Example)</strong>${escapeHTML(qa.example)}</div>
                </div>
                <button class="btn btn-outline btn-sm" id="qa-speak-ans" style="margin-bottom:12px;">🔊 Nghe trọn đáp án mẫu</button>

                <p class="field-label">Tự chấm để câu yếu quay lại nhiều hơn ${
                  curStatus ? `(Mức trước: ${curStatus === "weak" ? "Chưa vững" : curStatus === "ok" ? "Tạm ổn" : "Tự tin"})` : ""
                }:</p>
                <div class="srs-actions">
                  <button class="srs-btn srs-forgot" data-qa-rate="weak">Chưa vững<small>Ưu tiên hỏi lại nhiều</small></button>
                  <button class="srs-btn srs-fuzzy" data-qa-rate="ok">Tạm ổn<small>Ôn thêm sau</small></button>
                  <button class="srs-btn srs-good" data-qa-rate="strong">Tự tin ✓<small>Đã nói trôi chảy</small></button>
                </div>
              `
          }
        </div>
      `;
      initImageFallbacks(ws);

      document.getElementById("qa-jump-select").addEventListener("change", (e) => {
        activeQA = DATA.defense.qa.find((x) => x.id === e.target.value) || activeQA;
        qaRevealed = false;
        qaTimerSec = 60;
        renderStageScreen();
      });

      document.getElementById("qa-speak-btn").addEventListener("click", () => speakText(qa.q));

      const clockEl = document.getElementById("qa-clock");
      document.getElementById("qa-start-60").addEventListener("click", () => {
        stopQATimer();
        if (qaTimerSec <= 0) qaTimerSec = 60;
        speakText(qa.q);
        qaTimerInterval = setInterval(() => {
          qaTimerSec -= 1;
          if (clockEl) {
            clockEl.textContent = `⏱ ${formatMMSS(qaTimerSec)}`;
            clockEl.classList.toggle("low", qaTimerSec <= 10);
          }
          if (qaTimerSec <= 0) {
            stopQATimer();
            playChime();
            showToast("Hết 60 giây! Mở đáp án mẫu đối chiếu nhé.");
          }
        }, 1000);
      });

      document.getElementById("qa-reset-60").addEventListener("click", () => {
        stopQATimer();
        qaTimerSec = 60;
        if (clockEl) {
          clockEl.textContent = "⏱ 01:00";
          clockEl.classList.remove("low");
        }
      });

      const revBtn = document.getElementById("qa-reveal-btn");
      if (revBtn) {
        revBtn.addEventListener("click", () => {
          qaRevealed = true;
          renderStageScreen();
        });
      }
      const skipBtn = document.getElementById("qa-skip-btn");
      if (skipBtn) {
        skipBtn.addEventListener("click", () => {
          activeQA = pickWeightedQA(qa.id);
          qaRevealed = false;
          qaTimerSec = 60;
          renderStageScreen();
        });
      }

      const spkAns = document.getElementById("qa-speak-ans");
      if (spkAns) {
        spkAns.addEventListener("click", () => speakText(`${qa.short} ${qa.reason} ${qa.example}`));
      }

      ws.querySelectorAll("[data-qa-rate]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.stage.qaScores[qa.id] = btn.dataset.qaRate;
          saveState();
          markActivityToday();
          activeQA = pickWeightedQA(qa.id);
          qaRevealed = false;
          qaTimerSec = 60;
          showToast(
            btn.dataset.qaRate === "weak"
              ? "Đã đánh dấu ưu tiên — câu này sẽ quay lại sớm!"
              : "Đã lưu mức tự tin — sang câu tiếp theo!"
          );
          renderStageScreen();
        });
      });
      return;
    }

    // TAB B: GHI ÂM NGHE LẠI (MediaRecorder an toàn)
    if (state.stage.mode === "record") {
      const supported =
        typeof navigator !== "undefined" &&
        navigator.mediaDevices &&
        typeof navigator.mediaDevices.getUserMedia === "function" &&
        typeof window.MediaRecorder !== "undefined";

      ws.innerHTML = `
        <div class="card">
          <h3>🎙 Ghi âm tự nghe lại giọng nói của mình</h3>
          <p class="muted">Nghe lại 1 lần giúp chị chỉnh tốc độ, ngữ điệu và nhận ra mình nói rõ hơn mình tưởng rất nhiều!</p>
          ${
            !supported
              ? `<div class="info-banner info-gold">Trình duyệt hiện tại chưa hỗ trợ ghi âm MediaRecorder (hoặc mở qua file:// bị trình duyệt giới hạn mic). Chị có thể dùng app Ghi âm (Voice Memos) trên điện thoại song song với Đồng hồ 15' và Hỏi đáp ở đây — mọi tính năng khác vẫn chạy bình thường!</div>`
              : `
                <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:14px 0;">
                  <button class="btn ${isRecording ? "btn-coral" : "btn-teal"} btn-lg" id="btn-rec-toggle">
                    ${isRecording ? "⏹ Dừng ghi âm" : "● Bắt đầu ghi âm"}
                  </button>
                  <span class="qa-timer-pill ${isRecording ? "low" : ""}" id="rec-clock">${
                  isRecording ? "🔴 Đang ghi " + formatMMSS(recSeconds) : "Sẵn sàng"
                }</span>
                </div>
                <div id="rec-error-msg" class="info-banner info-gold hidden"></div>
              `
          }

          <h4 style="margin-top:16px;">Bản ghi trong phiên này (${recordedClips.length})</h4>
          <div id="rec-clips-list">
            ${
              recordedClips.length === 0
                ? '<p class="muted small-text">Chưa có bản ghi nào. Bấm "Bắt đầu ghi âm" để thử nói đoạn mở đầu 30 giây nhé!</p>'
                : recordedClips
                    .map(
                      (c, i) => `
                      <div class="clip-item">
                        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                          <strong>Bản ghi #${recordedClips.length - i} (${escapeHTML(c.time)} • ${formatMMSS(c.duration)})</strong>
                          <button class="btn btn-ghost-danger btn-sm" data-del-clip="${c.id}">Xoá</button>
                        </div>
                        <audio controls src="${c.url}"></audio>
                      </div>
                    `
                    )
                    .join("")
            }
          </div>
        </div>
      `;

      const recBtn = document.getElementById("btn-rec-toggle");
      if (recBtn) {
        recBtn.addEventListener("click", () => {
          if (isRecording) stopRecording();
          else startRecording();
        });
      }
      ws.querySelectorAll("[data-del-clip]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.delClip;
          const found = recordedClips.find((x) => x.id === id);
          if (found) {
            try {
              URL.revokeObjectURL(found.url);
            } catch (e) {
              // ignore
            }
          }
          recordedClips = recordedClips.filter((x) => x.id !== id);
          renderStageScreen();
        });
      });
      return;
    }

    // TAB C: ĐỒNG HỒ THUYẾT TRÌNH 15' (14 SLIDE) & Q&A 10–15'
    if (state.stage.mode === "timer") {
      const cfg = DATA.defense.timerModes[presMode];
      const remaining = Math.max(0, cfg.totalSeconds - presElapsed);
      const pct = Math.min(100, Math.round((presElapsed / cfg.totalSeconds) * 100));
      if (!state.stage.selfChecks) state.stage.selfChecks = {};

      ws.innerHTML = `
        <div class="card">
          <div class="pill-group" style="margin-bottom:14px;">
            <button class="pill-btn ${presMode === "present" ? "active" : ""}" data-pmode="present">${escapeHTML(DATA.defense.timerModes.present.name)}</button>
            <button class="pill-btn ${presMode === "qa" ? "active" : ""}" data-pmode="qa">${escapeHTML(DATA.defense.timerModes.qa.name)}</button>
          </div>

          <div class="big-clock" id="pres-big-clock">${formatMMSS(presElapsed)}</div>
          <p style="text-align:center;" class="muted" id="pres-rem-label">Còn lại: <strong>${formatMMSS(
            remaining
          )}</strong> / ${formatMMSS(cfg.totalSeconds)}</p>

          <div class="progress-bar-wrap">
            <div id="pres-prog-fill" class="progress-bar-fill" style="width:${pct}%"></div>
          </div>

          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin:14px 0;">
            <button class="btn ${presRunning ? "btn-gold" : "btn-coral"} btn-lg" id="pres-toggle-btn">
              ${presRunning ? "⏸ Tạm dừng" : presElapsed > 0 ? "▶ Tiếp tục" : "▶ Bắt đầu bấm giờ"}
            </button>
            <button class="btn btn-outline" id="pres-reset-btn">↺ Đặt lại 00:00</button>
          </div>

          <h4 style="margin-top:16px;">Các mốc báo tự động (có chuông nhẹ):</h4>
          <div class="milestone-list" id="pres-milestones">
            ${cfg.milestones
              .map((m) => {
                const hit = presElapsed >= m.at;
                return `
                  <div class="milestone-item ${hit ? "hit" : ""}">
                    <span><strong>${escapeHTML(m.label)}</strong> — ${escapeHTML(m.note)}</span>
                    <span>${hit ? "🔔 Đã tới" : "Chờ"}</span>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>

        <div class="card">
          <div class="info-banner info-teal">
            <strong>Về Rubric 2:</strong> ${escapeHTML(DATA.defense.rubric2Note || "")}
          </div>
          <h3 class="subhead">${escapeHTML(DATA.defense.rubric2Table.title)}</h3>
          <div class="table-wrap" style="margin-bottom:18px;">
            <table class="clean-table">
              <thead><tr>${DATA.defense.rubric2Table.headers.map((h) => `<th>${escapeHTML(h)}</th>`).join("")}</tr></thead>
              <tbody>${DATA.defense.rubric2Table.rows.map((r) => `<tr>${r.map((c) => `<td>${escapeHTML(c)}</td>`).join("")}</tr>`).join("")}</tbody>
            </table>
          </div>
          <h3 class="subhead">${escapeHTML(DATA.defense.selfChecklistTitle || "Checklist gợi ý của app, không phải Rubric 2 chính thức")}</h3>
          <ul class="checklist">
            ${(DATA.defense.selfChecklist || [])
              .map((item) => {
                const checked = !!state.stage.selfChecks[item.id];
                return `
                  <li class="check-item ${checked ? "done" : ""}">
                    <label>
                      <input type="checkbox" data-self-chk="${escapeHTML(item.id)}" ${checked ? "checked" : ""} />
                      <span>${escapeHTML(item.label)}</span>
                    </label>
                  </li>
                `;
              })
              .join("")}
          </ul>
        </div>
      `;

      ws.querySelectorAll("[data-self-chk]").forEach((cb) => {
        cb.addEventListener("change", () => {
          if (!state.stage.selfChecks) state.stage.selfChecks = {};
          state.stage.selfChecks[cb.dataset.selfChk] = cb.checked;
          saveState();
          renderStageScreen();
        });
      });

      ws.querySelectorAll("[data-pmode]").forEach((btn) => {
        btn.addEventListener("click", () => {
          stopPresTimer();
          presMode = btn.dataset.pmode;
          presElapsed = 0;
          presHitMilestones = {};
          renderStageScreen();
        });
      });

      document.getElementById("pres-toggle-btn").addEventListener("click", () => {
        if (presRunning) {
          stopPresTimer();
          renderStageScreen();
        } else {
          startPresTimer();
          renderStageScreen();
        }
      });

      document.getElementById("pres-reset-btn").addEventListener("click", () => {
        stopPresTimer();
        presElapsed = 0;
        presHitMilestones = {};
        renderStageScreen();
      });
      return;
    }

    // TAB D: BÀI NÓI 30 GIÂY — CHE DẦN TỪ (100% → 60% → 30% → 0%)
    const scripts = DATA.defense.scripts30s;
    const sc = scripts.find((s) => s.id === state.stage.scriptId) || scripts[0];
    const level = state.stage.fadeLevel;

    const tokens = sc.text.split(/\s+/);
    const renderedWords = tokens
      .map((word, idx) => {
        let visible = true;
        if (level === 60) {
          // Ẩn ~40% từ (ổn định theo vị trí)
          visible = idx % 5 !== 1 && idx % 5 !== 3;
        } else if (level === 30) {
          // Giữ lại ~30% từ neo (mỗi 3–4 từ giữ 1 từ)
          visible = idx % 3 === 0;
        } else if (level === 0) {
          visible = false;
        }
        if (visible) {
          return `<span class="fade-word">${escapeHTML(word)}</span>`;
        }
        return `<span class="fade-blank" title="Chạm để hé xem">${escapeHTML(word)}</span>`;
      })
      .join(" ");

    ws.innerHTML = `
      <div class="card">
        <div class="pill-group" style="margin-bottom:12px;">
          ${scripts
            .map(
              (s) =>
                `<button class="pill-btn ${s.id === sc.id ? "active" : ""}" data-sc-pick="${s.id}">${escapeHTML(
                  s.title
                )}</button>`
            )
            .join("")}
        </div>

        <div class="info-banner info-teal">
          <strong>Mạch ý tiếng Việt:</strong> ${escapeHTML(sc.viCue)}
        </div>

        <p class="field-label">Chọn mức hiện chữ (giảm dần để thuộc lòng tự nhiên):</p>
        <div class="pill-group" style="margin-bottom:14px;">
          ${[100, 60, 30, 0]
            .map(
              (lv) =>
                `<button class="pill-btn ${level === lv ? "active" : ""}" data-fade-lv="${lv}">Hiện ${lv}%</button>`
            )
            .join("")}
        </div>

        <div class="fading-text" id="fading-text-box">${renderedWords}</div>
        <p class="small-text muted">Mẹo: Ở mức 60%, 30%, 0%, chị có thể chạm vào từng ô che xanh để hé xem đúng từ bị quên!</p>

        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:12px;">
          <button class="btn btn-teal" id="s30-speak">🔊 Nghe mẫu</button>
          <span class="qa-timer-pill" id="s30-clock">⏱ 00:30</span>
          <button class="btn btn-coral btn-sm" id="s30-start">Bấm 30 giây nói thử</button>
        </div>
      </div>
    `;

    ws.querySelectorAll("[data-sc-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.stage.scriptId = btn.dataset.scPick;
        saveState();
        renderStageScreen();
      });
    });

    ws.querySelectorAll("[data-fade-lv]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.stage.fadeLevel = Number(btn.dataset.fadeLv);
        saveState();
        renderStageScreen();
      });
    });

    ws.querySelectorAll(".fade-blank").forEach((el) => {
      el.addEventListener("click", () => el.classList.toggle("peeked"));
    });

    document.getElementById("s30-speak").addEventListener("click", () => speakText(sc.text));
    document.getElementById("s30-start").addEventListener("click", () => {
      stopS30Timer();
      s30Remaining = 30;
      const cl = document.getElementById("s30-clock");
      if (cl) {
        cl.textContent = "⏱ 00:30";
        cl.classList.remove("low");
      }
      s30Interval = setInterval(() => {
        s30Remaining -= 1;
        if (cl) {
          cl.textContent = `⏱ ${formatMMSS(s30Remaining)}`;
          cl.classList.toggle("low", s30Remaining <= 5);
        }
        if (s30Remaining <= 0) {
          stopS30Timer();
          playChime();
          markActivityToday();
          showToast("Hết 30 giây! Quá gọn gàng luôn chị ơi!");
        }
      }, 1000);
    });
  }

  async function startRecording() {
    const errBox = document.getElementById("rec-error-msg");
    try {
      mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      recordChunks = [];
      mediaRecorder = new MediaRecorder(mediaStream);
      mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) recordChunks.push(e.data);
      };
      mediaRecorder.onstop = () => {
        const blob = new Blob(recordChunks, { type: mediaRecorder.mimeType || "audio/webm" });
        const url = URL.createObjectURL(blob);
        const now = new Date();
        const hhmm = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
        recordedClips.unshift({ id: String(Date.now()), url, time: hhmm, duration: recSeconds });
        if (mediaStream) {
          mediaStream.getTracks().forEach((t) => t.stop());
          mediaStream = null;
        }
        isRecording = false;
        clearInterval(recTimerInterval);
        markActivityToday();
        if (currentScreen === "stage" && state.stage.mode === "record") renderStageScreen();
      };
      mediaRecorder.start();
      isRecording = true;
      recSeconds = 0;
      clearInterval(recTimerInterval);
      recTimerInterval = setInterval(() => {
        recSeconds += 1;
        const cl = document.getElementById("rec-clock");
        if (cl) cl.textContent = `🔴 Đang ghi ${formatMMSS(recSeconds)}`;
      }, 1000);
      renderStageScreen();
    } catch (err) {
      isRecording = false;
      if (errBox) {
        errBox.classList.remove("hidden");
        errBox.textContent =
          "Trình duyệt chưa cấp quyền Micro (hoặc mở qua file:// không bật mic được). Không sao cả — chị cứ bấm ghi âm bằng điện thoại hoặc cấp quyền Micro trong cài đặt trình duyệt nhé!";
      } else {
        showToast("Không truy cập được Micro — không ảnh hưởng các phần học khác!");
      }
    }
  }

  function stopRecording() {
    try {
      if (mediaRecorder && mediaRecorder.state !== "inactive") {
        mediaRecorder.stop();
      }
    } catch (e) {
      isRecording = false;
      clearInterval(recTimerInterval);
      renderStageScreen();
    }
  }

  function startPresTimer() {
    if (presRunning) return;
    presRunning = true;
    const cfg = DATA.defense.timerModes[presMode];
    presInterval = setInterval(() => {
      presElapsed += 1;
      cfg.milestones.forEach((m) => {
        if (presElapsed >= m.at && !presHitMilestones[m.at]) {
          presHitMilestones[m.at] = true;
          playChime();
          showToast(`🔔 ${m.label}: ${m.note}`);
          if (currentScreen === "stage" && state.stage.mode === "timer") renderStageScreen();
        }
      });
      if (presElapsed >= cfg.totalSeconds) {
        stopPresTimer();
        markActivityToday();
        if (currentScreen === "stage" && state.stage.mode === "timer") renderStageScreen();
        return;
      }
      // Cập nhật đồng hồ mượt mà không re-render toàn bộ DOM mỗi giây
      const clk = document.getElementById("pres-big-clock");
      const rem = document.getElementById("pres-rem-label");
      const fill = document.getElementById("pres-prog-fill");
      if (clk) clk.textContent = formatMMSS(presElapsed);
      if (rem) {
        rem.innerHTML = `Còn lại: <strong>${formatMMSS(cfg.totalSeconds - presElapsed)}</strong> / ${formatMMSS(
          cfg.totalSeconds
        )}`;
      }
      if (fill) fill.style.width = `${Math.min(100, Math.round((presElapsed / cfg.totalSeconds) * 100))}%`;
    }, 1000);
  }

  function stopPresTimer() {
    presRunning = false;
    if (presInterval) {
      clearInterval(presInterval);
      presInterval = null;
    }
  }

  /* ============ SCREEN 6: VÒNG NHẬN XÉT W-L-S ============ */
  function buildWLSSpeech() {
    const w = DATA.circle.bank.find((x) => x.id === state.circle.selW) || DATA.circle.bank[0];
    const l = DATA.circle.bank.find((x) => x.id === state.circle.selL) || DATA.circle.bank[10];
    const s = DATA.circle.bank.find((x) => x.id === state.circle.selS) || DATA.circle.bank[20];
    const name = (state.circle.presenterName || "").trim();
    const opener = name ? `Thank you, ${name}, for a really helpful session. ` : "Thank you for a really helpful session. ";
    return `${opener}${w.en} ${l.en} ${s.en}`;
  }

  function copyTextSafe(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast("Đã copy lời nhận xét!"))
        .catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast("Đã copy lời nhận xét!");
    } catch (e) {
      showToast("Chị bôi đen đoạn chữ để copy nhé!");
    }
  }

  function renderCircleScreen() {
    const ws = document.getElementById("circle-workspace");
    if (!ws) return;

    const lensFilter = state.circle.lensFilter || "all";
    const speech = buildWLSSpeech();
    const words = speech.split(/\s+/).filter(Boolean).length;
    const estSec = Math.round((words / 115) * 60); // tốc độ nói B2 thoải mái ~115 từ/phút

    const wItems = DATA.circle.bank.filter((x) => x.type === "W" && (lensFilter === "all" || x.lens === lensFilter));
    const lItems = DATA.circle.bank.filter((x) => x.type === "L" && (lensFilter === "all" || x.lens === lensFilter));
    const sItems = DATA.circle.bank.filter((x) => x.type === "S" && (lensFilter === "all" || x.lens === lensFilter));

    ws.innerHTML = `
      <div class="info-banner info-gold">
        💛 <strong>Nhắc nhỏ cho Pinky:</strong> Khi nhận xét nhóm bạn theo khung <strong>W–L–S</strong> (What worked – what we Learned – small Suggestion), <strong>KHÔNG cần đặt câu hỏi làm khó bạn</strong>! Chỉ cần 3 câu chân thành (30–45 giây) là đã ghi điểm tương tác rất tốt.
      </div>

      <!-- BẢN GHÉP HOÀN CHỈNH -->
      <div class="card">
        <div class="card-head">
          <div>
            <h2>Lời nhận xét đã ghép (~${estSec} giây • ${words} từ)</h2>
            <p class="muted small-text">Chọn 1 câu W + 1 câu L + 1 câu S bên dưới để đổi ý ngay lập tức</p>
          </div>
          <button class="btn btn-outline btn-sm" id="wls-random">🎲 Ghép ngẫu nhiên</button>
        </div>

        <div style="margin-bottom:10px;">
          <label for="wls-presenter-inp" class="field-label">Tên nhóm / tên bạn thuyết trình (không bắt buộc):</label>
          <input type="text" id="wls-presenter-inp" class="text-input" placeholder="VD: Group 3 / Lan..." value="${escapeHTML(
            state.circle.presenterName || ""
          )}" />
        </div>

        <div class="wls-preview" id="wls-preview-box">${escapeHTML(speech)}</div>

        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button class="btn btn-teal" id="wls-speak">🔊 Nghe mẫu</button>
          <button class="btn btn-coral" id="wls-copy">📋 Copy lời</button>
          <button class="btn btn-gold" id="wls-bigscreen">🔍 Màn hình chữ to (nhìn trong lớp)</button>
        </div>
      </div>

      <!-- LỌC THEO 5 LĂNG KÍNH RUBRIC 5 -->
      <div class="card">
        <h3>5 lăng kính Rubric 5 (chọn để lọc ngân hàng 30 câu)</h3>
        <div class="pill-scroll" style="margin-top:10px;">
          <button class="class-pill ${lensFilter === "all" ? "active" : ""}" data-lens="all">Tất cả 5 lăng kính (30 câu)</button>
          ${DATA.circle.lenses
            .map(
              (ln) =>
                `<button class="class-pill ${lensFilter === ln.id ? "active" : ""}" data-lens="${ln.id}">${escapeHTML(
                  ln.vi
                )}</button>`
            )
            .join("")}
        </div>
        ${
          lensFilter !== "all"
            ? `<p class="small-text muted">Cụm mở chuẩn Rubric 5: <strong>"${escapeHTML(
                DATA.circle.lenses.find((x) => x.id === lensFilter).en
              )}, ..."</strong></p>`
            : ""
        }

        <div class="two-col" style="margin-top:12px;">
          <div>
            <h3 class="subhead">1. W — What worked (Điểm nhóm làm tốt)</h3>
            ${wItems
              .map(
                (it) => `
                <button class="wls-bank-item ${state.circle.selW === it.id ? "selected" : ""}" data-pick-w="${it.id}">
                  <span class="en-line">${escapeHTML(it.en)}</span>
                  <span class="vi-line">${escapeHTML(it.vi)}</span>
                </button>
              `
              )
              .join("")}
          </div>

          <div>
            <h3 class="subhead">2. L — What we Learned (Điều mình học được)</h3>
            ${lItems
              .map(
                (it) => `
                <button class="wls-bank-item ${state.circle.selL === it.id ? "selected" : ""}" data-pick-l="${it.id}">
                  <span class="en-line">${escapeHTML(it.en)}</span>
                  <span class="vi-line">${escapeHTML(it.vi)}</span>
                </button>
              `
              )
              .join("")}
          </div>
        </div>

        <div style="margin-top:14px;">
          <h3 class="subhead">3. S — Small Suggestion (Gợi ý nhỏ xây dựng)</h3>
          <div class="two-col">
            ${sItems
              .map(
                (it) => `
                <button class="wls-bank-item ${state.circle.selS === it.id ? "selected" : ""}" data-pick-s="${it.id}">
                  <span class="en-line">${escapeHTML(it.en)}</span>
                  <span class="vi-line">${escapeHTML(it.vi)}</span>
                </button>
              `
              )
              .join("")}
          </div>
        </div>
      </div>

      <!-- CÔNG THỨC CỨU NGUY KHI BỊ HỎI MÀ CHƯA CHẮC -->
      <div class="card">
        <h3>🛟 Công thức khi bị hỏi mà chưa chắc: Trang → Rào đón → Mời</h3>
        <p class="muted small-text">Không cần biết hết mọi câu trả lời trong lớp seminar — bám đúng 3 bước này luôn tự tin và chuẩn học thuật!</p>
        <div class="rescue-grid">
          ${DATA.circle.rescueFormula
            .map(
              (r) => `
              <div class="rescue-step">
                <strong>${escapeHTML(r.step)}</strong>
                <p class="small-text" style="margin:4px 0 8px;">${escapeHTML(r.vi)}</p>
                <p style="font-weight:700;color:var(--teal-dark);margin-bottom:8px;">"${escapeHTML(r.en)}"</p>
                <button class="btn btn-outline btn-sm" data-rescue-speak="${escapeHTML(r.en)}">🔊 Nghe câu mẫu</button>
              </div>
            `
            )
            .join("")}
        </div>
      </div>
    `;

    // Bind events
    const pInp = document.getElementById("wls-presenter-inp");
    if (pInp) {
      pInp.addEventListener("input", () => {
        state.circle.presenterName = pInp.value;
        saveState();
        const box = document.getElementById("wls-preview-box");
        if (box) box.textContent = buildWLSSpeech();
      });
    }

    document.getElementById("wls-speak").addEventListener("click", () => speakText(buildWLSSpeech()));
    document.getElementById("wls-copy").addEventListener("click", () => copyTextSafe(buildWLSSpeech()));
    document.getElementById("wls-bigscreen").addEventListener("click", () => {
      const text = buildWLSSpeech();
      document.getElementById("mbig-body").textContent = text;
      openModal("modal-bigtext");
    });

    document.getElementById("wls-random").addEventListener("click", () => {
      const wsAll = DATA.circle.bank.filter((x) => x.type === "W");
      const lsAll = DATA.circle.bank.filter((x) => x.type === "L");
      const ssAll = DATA.circle.bank.filter((x) => x.type === "S");
      state.circle.selW = wsAll[Math.floor(Math.random() * wsAll.length)].id;
      state.circle.selL = lsAll[Math.floor(Math.random() * lsAll.length)].id;
      state.circle.selS = ssAll[Math.floor(Math.random() * ssAll.length)].id;
      saveState();
      renderCircleScreen();
    });

    ws.querySelectorAll("[data-lens]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.circle.lensFilter = btn.dataset.lens;
        saveState();
        renderCircleScreen();
      });
    });

    ws.querySelectorAll("[data-pick-w]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.circle.selW = btn.dataset.pickW;
        saveState();
        renderCircleScreen();
      });
    });
    ws.querySelectorAll("[data-pick-l]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.circle.selL = btn.dataset.pickL;
        saveState();
        renderCircleScreen();
      });
    });
    ws.querySelectorAll("[data-pick-s]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.circle.selS = btn.dataset.pickS;
        saveState();
        renderCircleScreen();
      });
    });
    ws.querySelectorAll("[data-rescue-speak]").forEach((btn) => {
      btn.addEventListener("click", () => speakText(btn.dataset.rescueSpeak));
    });
  }

  /* ============ MODALS: SCIENCE, BACKUP, BIGTEXT ============ */
  function openModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove("hidden");
  }

  function closeModal(id) {
    if (id === "modal-15m") {
      clearFlow15Timer();
      stopSpeaking();
    }
    const el = document.getElementById(id);
    if (el) el.classList.add("hidden");
  }

  function renderScienceModal() {
    const body = document.getElementById("msci-body");
    if (!body) return;
    body.innerHTML =
      DATA.learningScience
        .map(
          (item) => `
          <div class="predict-box">
            <strong>${escapeHTML(item.name)}</strong>
            <span class="badge badge-teal" style="margin-left:6px;">${escapeHTML(item.cite)}</span>
            <p style="margin:6px 0 4px;">${escapeHTML(item.how)}</p>
            <p class="small-text" style="color:var(--teal);margin:0;"><strong>Trong ứng dụng này:</strong> ${escapeHTML(
              item.inApp
            )}</p>
          </div>
        `
        )
        .join("") +
      `<div class="ai-rule-banner" style="margin-bottom:0;"><strong>Liêm chính học thuật:</strong> ${escapeHTML(
        DATA.meta.aiRule
      )}</div>`;
  }

  function exportProgressJSON() {
    try {
      const payload = {
        app: "RMAL Cu Da Lat",
        exportedAt: new Date().toISOString(),
        state
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `rmal-cu-dalat-tiendo-${todayISO()}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      document.getElementById("backup-status").textContent = "Đã tải xuống file JSON tiến độ thành công!";
      showToast("Đã xuất file tiến độ JSON!");
    } catch (e) {
      document.getElementById("backup-status").textContent = "Không xuất được file trên trình duyệt này.";
    }
  }

  function importProgressJSON(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ""));
        const importedState = parsed && parsed.state ? parsed.state : parsed;
        if (!importedState || typeof importedState !== "object" || !importedState.cards) {
          throw new Error("invalid");
        }
        state = mergeDeep(createDefaultState(), importedState);
        saveState();
        buildCardsQueue();
        document.getElementById("backup-status").textContent = "Khôi phục tiến độ thành công! Đã cập nhật toàn bộ dữ liệu.";
        showToast("Đã nhập tiến độ JSON thành công!");
        navigateTo(currentScreen);
      } catch (e) {
        document.getElementById("backup-status").textContent = "File JSON không đúng định dạng của RMAL Cú Đà Lạt.";
        showToast("File JSON không hợp lệ.");
      }
    };
    reader.readAsText(file);
  }

  /* ============ KHỞI TẠO & GẮN SỰ KIỆN TOÀN CỤC ============ */
  function bindGlobalEvents() {
    // Điều hướng
    document.querySelectorAll("[data-screen]").forEach((btn) => {
      btn.addEventListener("click", () => navigateTo(btn.dataset.screen));
    });

    // Đóng modal
    document.querySelectorAll("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", () => closeModal(el.dataset.closeModal));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        ["modal-15m", "modal-science", "modal-backup", "modal-bigtext", "modal-create-card", "modal-ask-claude", "modal-mobile-more"].forEach(closeModal);
      }
    });

    // Topbar modals
    document.getElementById("btn-why-method").addEventListener("click", () => {
      renderScienceModal();
      openModal("modal-science");
    });
    document.getElementById("btn-backup").addEventListener("click", () => {
      document.getElementById("backup-status").textContent = "";
      openModal("modal-backup");
    });

    // Backup modal buttons
    document.getElementById("btn-export-json").addEventListener("click", exportProgressJSON);
    document.getElementById("input-import-json").addEventListener("change", (e) => {
      importProgressJSON(e.target.files[0]);
      e.target.value = "";
    });
    document.getElementById("btn-reset-all").addEventListener("click", () => {
      if (window.confirm("Chị có chắc muốn xoá toàn bộ tiến độ học trên máy này không?")) {
        state = createDefaultState();
        saveState();
        buildCardsQueue();
        closeModal("modal-backup");
        navigateTo("home");
        showToast("Đã đặt lại toàn bộ tiến độ.");
      }
    });

    // Bigtext modal controls
    document.getElementById("btn-bigtext-speak").addEventListener("click", () => speakText(buildWLSSpeech()));
    document.getElementById("btn-bigtext-copy").addEventListener("click", () => copyTextSafe(buildWLSSpeech()));

    // Home controls
    document.getElementById("btn-start-15m").addEventListener("click", open15MinFlow);
    document.getElementById("toggle-busy-mode").addEventListener("change", (e) => {
      state.busyMode = e.target.checked;
      saveState();
      renderScheduleSection();
      showToast(state.busyMode ? "Đã bật chế độ Ngày bận 15 phút!" : "Đã chuyển về lịch buổi tối đầy đủ.");
    });
    document.getElementById("home-day-select").addEventListener("change", (e) => {
      selectedScheduleDate = e.target.value;
      renderScheduleSection();
    });

    // Abstract textarea
    const absTa = document.getElementById("abstract-textarea");
    absTa.addEventListener("input", () => {
      state.abstractDraft = absTa.value;
      saveState();
      updateAbstractCounter();
    });
    document.getElementById("btn-clear-abstract").addEventListener("click", () => {
      if (!absTa.value.trim()) return;
      if (window.confirm("Xoá bản nháp Abstract đang dán trong khung đếm từ?")) {
        absTa.value = "";
        state.abstractDraft = "";
        saveState();
        updateAbstractCounter();
      }
    });

    // Ear controls
    document.getElementById("voice-select").addEventListener("change", (e) => {
      state.ear.voiceName = e.target.value;
      saveState();
      speakText("Hello! Ready to practice Research Methods.");
    });
    document.querySelectorAll("#speed-pills .pill-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.ear.speed = Number(btn.dataset.speed);
        saveState();
        renderEarScreen();
      });
    });
    document.querySelectorAll("#ear-mode-tabs .tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopSpeaking();
        state.ear.mode = btn.dataset.earMode;
        earAnswered = false;
        earHintShown = false;
        earLectureRevealed = false;
        saveState();
        renderEarScreen();
      });
    });

    // Cards controls
    document.getElementById("cards-class-filter").addEventListener("change", (e) => {
      state.cards.filter = e.target.value;
      saveState();
      buildCardsQueue();
      renderCardsScreen();
    });
    document.getElementById("btn-cards-view-toggle").addEventListener("click", () => {
      cardsBrowseMode = !cardsBrowseMode;
      renderCardsScreen();
    });

    // Detective tabs
    document.querySelectorAll("#detective-tabs .tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.detective.mode = btn.dataset.detMode;
        saveState();
        renderDetectiveScreen();
      });
    });

    // Stage tabs
    document.querySelectorAll("#stage-tabs .tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopSpeaking();
        state.stage.mode = btn.dataset.stageMode;
        saveState();
        renderStageScreen();
      });
    });

    // SpeechSynthesis async voices
    if (ttsAvailable && typeof window.speechSynthesis.onvoiceschanged !== "undefined") {
      window.speechSynthesis.onvoiceschanged = populateVoiceSelect;
    }
  }

  window.RMAL_BRIDGE = {
    getState: () => state,
    saveState, mergeDeep, escapeHTML, normalizeText, todayISO, formatDateVN,
    showToast, playChime, openModal, closeModal, navigateTo, speakText, stopSpeaking,
    copyTextSafe, markActivityToday, initImageFallbacks, buildCardsQueue, renderCardsScreen,
    getAllFlashcards: () => { syncCustomCards(); return DATA.flashcards; },
    getCurrentScreen: () => currentScreen
  };

  function init() {
    initImageFallbacks(document);
    bindGlobalEvents();
    populateVoiceSelect();
    buildCardsQueue();
    renderHome();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
