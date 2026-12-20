/* RMAL Cú Đà Lạt v2 — Core: State v2, Langbiang XP/Confetti, Sổ Cornell, Menu Bôi chọn, Tạo thẻ & Hỏi Claude */
(function () {
  "use strict";

  function B() {
    return window.RMAL_BRIDGE;
  }

  /* ============ 1. KHỞI TẠO STATE V2 AN TOÀN (LƯU CHUNG TRONG STATE) ============ */
  function createDefaultV2() {
    return {
      lessons: {
        selectedClass: 9,
        activeModuleIdx: 0,
        brainDumpMode: false,
        progress: {},       // { [modId]: { guess, confidence, recheckPicked, recheckCorrect, selfExplain, cardCreated, completed, hypercorrected, hyperFixed } }
        brainDumps: {},     // { [classNum]: { text, revealed, checkedPoints: {} } }
        hyperQueue: []      // [ { id, classNum, modId, q, options, answerIdx, explainVi, guess, fixed } ]
      },
      notebook: {
        selectedClass: 9,
        rows: [
          {
            id: "nb-seed-1",
            classNum: 9,
            cue: "Mixed Methods ≠ ghép đại",
            notes: "Bắt buộc có Rationale (5 lý do Greene: T-C-D-I-E) và Integration ở 3 tầng (Design, Method, Interpretation).",
            proposal: "? Kiểm tra xem sau này có thể mở rộng đề tài lớp 6 thêm 6 phỏng vấn HS không (Explanatory sequential)."
          },
          {
            id: "nb-seed-2",
            classNum: 4,
            cue: "Why ANCOVA (not t-test)?",
            notes: "2 lớp 6 nguyên vẹn (intact classes) có thể lệch trình độ đầu vào → dùng pre-test làm covariate để so sánh công bằng hơn.",
            proposal: "Dùng câu này cho phần Q&A bảo vệ 27/12!"
          }
        ]
      },
      customCards: [],      // [ { id, classNum, term, ipa, vi, explain, example, isCloze, clozeSentence, clozeWord, createdAt } ]
      userQuestions: [],    // [ { id, classNum, q, a, status, reviews, createdAt } ]
      transcriptDraft: "",
      studioTab: "questions", // "questions" | "transcript"
      seminar: {
        topicId: "sem-prop-1",
        completedTopics: [],
        sessions: {}        // { [topicId]: { turnIdx, history: [...], finished } }
      },
      climb: {
        xp: 0,
        combo: 0,
        bestCombo: 0,
        badges: [],
        bossWins: 0,
        bossBestPct: 0,
        xpLog: []           // [ { date, pts, reason } ]
      }
    };
  }

  let mergedV2 = null;
  function ensureV2() {
    const bridge = B();
    const st = bridge.getState();
    if (mergedV2 && st.v2 === mergedV2) return mergedV2;
    if (!st.v2 || typeof st.v2 !== "object") {
      st.v2 = createDefaultV2();
      mergedV2 = st.v2;
      bridge.saveState();
      return st.v2;
    }
    const def = createDefaultV2();
    st.v2 = bridge.mergeDeep(def, st.v2);
    mergedV2 = st.v2;
    if (!Array.isArray(st.v2.notebook.rows)) st.v2.notebook.rows = def.notebook.rows;
    if (!Array.isArray(st.v2.customCards)) st.v2.customCards = [];
    if (!Array.isArray(st.v2.userQuestions)) st.v2.userQuestions = [];
    if (!Array.isArray(st.v2.lessons.hyperQueue)) st.v2.lessons.hyperQueue = [];
    if (!Array.isArray(st.v2.seminar.completedTopics)) st.v2.seminar.completedTopics = [];
    if (!Array.isArray(st.v2.climb.badges)) st.v2.climb.badges = [];
    if (!Array.isArray(st.v2.climb.xpLog)) st.v2.climb.xpLog = [];
    return st.v2;
  }

  /* ============ 2. LANGBIANG XP, COMBO, HUY HIỆU & CONFETTI ============ */
  function launchConfetti(count) {
    const layer = document.getElementById("confetti-layer");
    if (!layer) return;
    const colors = ["#e46653", "#e7b542", "#125861", "#1e7d53", "#ff9b85", "#4fb3bf"];
    const total = count || 36;
    for (let i = 0; i < total; i++) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = `${(Math.random() * 0.45).toFixed(2)}s`;
      piece.style.animationDuration = `${(1.6 + Math.random() * 1.1).toFixed(2)}s`;
      piece.style.transform = `rotate(${Math.floor(Math.random() * 360)}deg)`;
      layer.appendChild(piece);
      setTimeout(() => {
        if (piece.parentNode) piece.parentNode.removeChild(piece);
      }, 3000);
    }
  }

  function showOwlCheerToast(msg, withConfetti) {
    if (withConfetti) launchConfetti(32);
    B().playChime();
    B().showToast(`🦉 ${msg}`);
  }

  function checkAndUnlockBadges() {
    const v2 = ensureV2();
    const c = v2.climb;
    const newlyUnlocked = [];
    function grant(id) {
      if (!c.badges.includes(id)) {
        c.badges.push(id);
        const def = (window.SEMINAR_DATA && SEMINAR_DATA.badges || []).find((b) => b.id === id);
        if (def) newlyUnlocked.push(def);
      }
    }

    if (c.xp >= 30) grant("b-first");
    if (c.bestCombo >= 5) grant("b-combo5");
    if (v2.lessons.hyperQueue.some((h) => h.fixed)) grant("b-hyper");
    if (v2.notebook.rows.length >= 5) grant("b-cornell");
    if (v2.customCards.length >= 3) grant("b-cards");
    if (v2.seminar.completedTopics.length >= 1) grant("b-seminar");

    // Kiểm tra Class 9 hoàn thành >= 4 mẩu
    const c9 = (window.LESSONS_DATA || []).find((l) => l.classNum === 9);
    if (c9) {
      const c9Done = c9.modules.filter((m) => v2.lessons.progress[m.id] && v2.lessons.progress[m.id].completed).length;
      if (c9Done >= 4) grant("b-c9");
    }

    if (c.bossWins >= 1) grant("b-boss");

    // Đỉnh Langbiang
    const allMods = (window.LESSONS_DATA || []).reduce((acc, l) => acc + l.modules.length, 0);
    const doneMods = Object.values(v2.lessons.progress).filter((p) => p && p.completed).length;
    if (c.xp >= 500 || (c.bossWins >= 1 && allMods > 0 && doneMods / allMods >= 0.5)) {
      grant("b-summit");
    }

    if (newlyUnlocked.length) {
      B().saveState();
      const first = newlyUnlocked[0];
      showOwlCheerToast(`Mở khoá huy hiệu mới: ${first.icon} ${first.title}!`, true);
    }
  }

  function awardActiveRecallXP(points, reason, isCorrect) {
    const v2 = ensureV2();
    const c = v2.climb;
    if (isCorrect === false) {
      c.combo = 0;
      B().saveState();
      renderHomeClimbMini();
      return;
    }
    if (points <= 0) return;

    c.combo = (c.combo || 0) + 1;
    if (c.combo > (c.bestCombo || 0)) c.bestCombo = c.combo;

    // Combo bonus nhẹ khi nhớ liên tiếp >= 3
    const comboBonus = c.combo >= 5 ? 5 : c.combo >= 3 ? 2 : 0;
    const totalPts = points + comboBonus;
    c.xp = (c.xp || 0) + totalPts;
    c.xpLog.unshift({
      date: B().todayISO(),
      pts: totalPts,
      reason: comboBonus > 0 ? `${reason} (Combo ×${c.combo} +${comboBonus})` : reason
    });
    if (c.xpLog.length > 40) c.xpLog.length = 40;

    B().markActivityToday();
    B().saveState();
    checkAndUnlockBadges();
    renderHomeClimbMini();

    if (c.combo > 0 && c.combo % 5 === 0) {
      showOwlCheerToast(`Combo ×${c.combo}! +${totalPts} điểm leo đỉnh Langbiang!`, true);
    }
  }

  function renderHomeClimbMini() {
    const el = document.getElementById("home-climb-banner");
    if (!el) return;
    const v2 = ensureV2();
    const c = v2.climb;
    const allMods = (window.LESSONS_DATA || []).reduce((acc, l) => acc + l.modules.length, 0);
    const doneMods = Object.values(v2.lessons.progress).filter((p) => p && p.completed).length;
    const hyperOpen = v2.lessons.hyperQueue.filter((h) => !h.fixed).length;
    const pct = Math.min(100, Math.round((c.xp / 500) * 100));

    el.innerHTML = `
      <div class="climb-mini-left">
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <span class="badge badge-teal">🏔️ Đỉnh Langbiang: ${c.xp} điểm Tự nhớ</span>
          ${c.combo >= 2 ? `<span class="badge badge-coral">🔥 Combo ×${c.combo}</span>` : ""}
          <span class="badge badge-gold">🏅 ${c.badges.length}/${(SEMINAR_DATA.badges || []).length} huy hiệu</span>
          ${hyperOpen > 0 ? `<span class="badge badge-coral">⚡ ${hyperOpen} câu cần sửa sớm</span>` : ""}
        </div>
        <div class="progress-bar-wrap" style="margin:8px 0 4px;">
          <div class="progress-bar-fill" style="width:${Math.max(4, pct)}%;"></div>
        </div>
        <small class="muted">Đã học ${doneMods}/${allMods} mẩu bài • Chỉ cộng điểm khi TỰ NHỚ / TỰ NÓI • Nghỉ 1 ngày không bị phạt!</small>
      </div>
      <div class="climb-mini-actions">
        <button class="btn btn-teal btn-sm" id="home-mini-climb-btn">Xem bản đồ núi</button>
        <button class="btn btn-outline btn-sm" id="home-mini-boss-btn">⚔️ Trận Trùm</button>
      </div>
    `;
    const btnClimb = document.getElementById("home-mini-climb-btn");
    if (btnClimb) btnClimb.addEventListener("click", () => B().navigateTo("climb"));
    const btnBoss = document.getElementById("home-mini-boss-btn");
    if (btnBoss) {
      btnBoss.addEventListener("click", () => {
        B().navigateTo("climb");
        if (window.RMAL_V2_SCREENS && window.RMAL_V2_SCREENS.startBossBattle) {
          window.RMAL_V2_SCREENS.startBossBattle();
        }
      });
    }
  }

  /* ============ 3. SỔ GHI CHÉP CORNELL (MỞ ĐƯỢC Ở MỌI MÀN HÌNH) ============ */
  let nbSearchQuery = "";
  let lastFocusedNbInput = null;

  function nowHHMM() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  }

  function openNotebook(classNumOpt) {
    const v2 = ensureV2();
    if (classNumOpt !== undefined && classNumOpt !== null) {
      v2.notebook.selectedClass = classNumOpt;
      B().saveState();
    }
    const drawer = document.getElementById("notebook-drawer");
    if (drawer) drawer.classList.remove("hidden");
    renderNotebook();
  }

  function closeNotebook() {
    const drawer = document.getElementById("notebook-drawer");
    if (drawer) drawer.classList.add("hidden");
  }

  function addNoteRow(classNum, cue, notes, proposal) {
    const v2 = ensureV2();
    const row = {
      id: "nb-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
      classNum: classNum === "all" ? 0 : Number(classNum || 0),
      cue: cue || "",
      notes: notes || "",
      proposal: proposal || ""
    };
    v2.notebook.rows.unshift(row);
    B().saveState();
    checkAndUnlockBadges();
    return row;
  }

  function renderNotebook() {
    const v2 = ensureV2();
    const sel = document.getElementById("nb-class-select");
    const container = document.getElementById("nb-rows-container");
    if (!sel || !container) return;

    sel.value = String(v2.notebook.selectedClass);
    const filterVal = String(v2.notebook.selectedClass);
    const q = B().normalizeText(nbSearchQuery);

    const rows = v2.notebook.rows.filter((r) => {
      if (!q && filterVal !== "all" && String(r.classNum) !== filterVal) return false;
      if (q) {
        return B().normalizeText(`${r.cue} ${r.notes} ${r.proposal} class ${r.classNum}`).includes(q);
      }
      return true;
    });

    if (!rows.length) {
      container.innerHTML = `
        <div class="info-banner info-teal" style="text-align:center;">
          Chưa có dòng ghi chép nào cho mục này. Bấm <strong>"+ Thêm dòng Cornell"</strong> hoặc bôi chọn chữ bất kỳ trong bài để ghi nhanh!
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <div class="cornell-header-row">
        <span>1. Từ khoá / Câu hỏi</span>
        <span>2. Ghi chép bài học</span>
        <span>3. ? Chưa rõ &amp; Dùng cho Proposal</span>
      </div>
      ${rows
        .map(
          (r) => `
          <div class="cornell-row" data-nb-row="${B().escapeHTML(r.id)}">
            <div class="cornell-row-meta">
              <span class="badge badge-teal">${r.classNum === 0 ? "Chung / Proposal" : "Class " + r.classNum}</span>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button class="btn btn-outline btn-sm" data-nb-makecard="${B().escapeHTML(r.id)}" title="Tạo thẻ nhớ từ dòng này (Từ khoá → Ghi chép)">🃏 Tạo thẻ</button>
                <button class="btn btn-ghost-danger btn-sm" data-nb-del="${B().escapeHTML(r.id)}" title="Xoá dòng">🗑</button>
              </div>
            </div>
            <div class="cornell-cols">
              <div class="cornell-col">
                <label class="cornell-mob-label">1. Từ khoá / Câu hỏi</label>
                <textarea class="text-area cornell-ta" rows="3" data-nb-field="cue" data-nb-id="${B().escapeHTML(r.id)}" placeholder="Thuật ngữ, câu hỏi gợi nhớ...">${B().escapeHTML(r.cue)}</textarea>
              </div>
              <div class="cornell-col">
                <label class="cornell-mob-label">2. Ghi chép</label>
                <textarea class="text-area cornell-ta" rows="3" data-nb-field="notes" data-nb-id="${B().escapeHTML(r.id)}" placeholder="Ý chính, ví dụ lớp 6...">${B().escapeHTML(r.notes)}</textarea>
              </div>
              <div class="cornell-col">
                <label class="cornell-mob-label">3. ? &amp; Dùng cho Proposal</label>
                <textarea class="text-area cornell-ta" rows="3" data-nb-field="proposal" data-nb-id="${B().escapeHTML(r.id)}" placeholder="? giờ:phút nghe lạc, ý áp dụng cho đề tài...">${B().escapeHTML(r.proposal)}</textarea>
              </div>
            </div>
          </div>
        `
        )
        .join("")}
    `;

    container.querySelectorAll(".cornell-ta").forEach((ta) => {
      ta.addEventListener("focus", () => {
        lastFocusedNbInput = ta;
      });
      ta.addEventListener("input", () => {
        const id = ta.dataset.nbId;
        const field = ta.dataset.nbField;
        const target = v2.notebook.rows.find((x) => x.id === id);
        if (target) {
          target[field] = ta.value;
          B().saveState();
        }
      });
    });

    container.querySelectorAll("[data-nb-del]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.nbDel;
        v2.notebook.rows = v2.notebook.rows.filter((x) => x.id !== id);
        B().saveState();
        renderNotebook();
        B().showToast("Đã xoá dòng ghi chép.");
      });
    });

    container.querySelectorAll("[data-nb-makecard]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const row = v2.notebook.rows.find((x) => x.id === btn.dataset.nbMakecard);
        if (!row) return;
        if (!row.cue.trim() && !row.notes.trim()) {
          B().showToast("Hãy nhập Từ khoá và Ghi chép trước khi tạo thẻ nhé!");
          return;
        }
        openCreateCardModal({
          mode: "manual",
          classNum: row.classNum || 9,
          term: row.cue.trim() || row.notes.trim().slice(0, 60),
          vi: row.notes.trim().slice(0, 120) || "Ghi chép của chị",
          explain: row.notes.trim(),
          example: row.proposal.trim()
        });
      });
    });
  }

  function insertTimestampIntoNotebook() {
    const v2 = ensureV2();
    const stamp = `? ${nowHHMM()} `;
    if (lastFocusedNbInput && document.body.contains(lastFocusedNbInput)) {
      const ta = lastFocusedNbInput;
      const start = ta.selectionStart || ta.value.length;
      const end = ta.selectionEnd || ta.value.length;
      ta.value = ta.value.slice(0, start) + stamp + ta.value.slice(end);
      ta.focus();
      ta.selectionStart = ta.selectionEnd = start + stamp.length;
      const row = v2.notebook.rows.find((x) => x.id === ta.dataset.nbId);
      if (row) {
        row[ta.dataset.nbField] = ta.value;
        B().saveState();
      }
      B().showToast(`Đã chèn mốc "${stamp.trim()}"!`);
      return;
    }
    // Nếu chưa focus ô nào → tạo ngay dòng mới có sẵn mốc ? giờ:phút
    const cNum = v2.notebook.selectedClass === "all" ? 9 : Number(v2.notebook.selectedClass);
    addNoteRow(cNum, "Nghe lạc trên lớp", "", `${stamp}— `);
    renderNotebook();
    B().showToast(`Đã tạo dòng mới với mốc "${stamp.trim()}"!`);
  }

  function exportNotebookTxt() {
    const v2 = ensureV2();
    const lines = [
      "RMAL CÚ ĐÀ LẠT — SỔ GHI CHÉP CORNELL",
      `Xuất ngày: ${B().formatDateVN(B().todayISO())}`,
      "============================================================",
      ""
    ];
    const sorted = v2.notebook.rows.slice().sort((a, b) => a.classNum - b.classNum);
    sorted.forEach((r, idx) => {
      const cls = r.classNum === 0 ? "Chung / Proposal" : `Class ${r.classNum}`;
      lines.push(`[#${idx + 1} — ${cls}]`);
      lines.push(`1. Từ khoá / Câu hỏi: ${r.cue || "(trống)"}`);
      lines.push(`2. Ghi chép: ${r.notes || "(trống)"}`);
      lines.push(`3. ? & Dùng cho Proposal: ${r.proposal || "(trống)"}`);
      lines.push("------------------------------------------------------------");
    });
    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `rmal-so-cornell-${B().todayISO()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    B().showToast("Đã xuất Sổ Cornell ra file .txt!");
  }

  function printNotebook() {
    const v2 = ensureV2();
    const printBox = document.getElementById("print-notebook-area");
    if (printBox) {
      const sorted = v2.notebook.rows.slice().sort((a, b) => a.classNum - b.classNum);
      printBox.innerHTML = `
        <h1>RMAL Cú Đà Lạt — Sổ ghi chép Cornell (${B().formatDateVN(B().todayISO())})</h1>
        <table class="print-cornell-table">
          <thead>
            <tr><th>Class</th><th>Từ khoá / Câu hỏi</th><th>Ghi chép</th><th>? &amp; Dùng cho Proposal</th></tr>
          </thead>
          <tbody>
            ${sorted
              .map(
                (r) => `
                <tr>
                  <td>${r.classNum === 0 ? "Chung" : "C" + r.classNum}</td>
                  <td>${B().escapeHTML(r.cue)}</td>
                  <td>${B().escapeHTML(r.notes)}</td>
                  <td>${B().escapeHTML(r.proposal)}</td>
                </tr>
              `
              )
              .join("")}
          </tbody>
        </table>
      `;
    }
    window.print();
  }

  /* ============ 4. MENU NỔI KHI BÔI CHỌN CHỮ (DESKTOP + ĐIỆN THOẠI) ============ */
  let currentSelectedText = "";
  let selectionTimer = null;

  function getActiveClassNum() {
    const v2 = ensureV2();
    const scr = B().getCurrentScreen();
    if (scr === "learn") return v2.lessons.selectedClass || 9;
    if (scr === "map") return B().getState().map.selectedClass || 9;
    return v2.notebook.selectedClass === "all" ? 9 : Number(v2.notebook.selectedClass || 9);
  }

  function hideSelectionPopover() {
    const pop = document.getElementById("selection-popover");
    if (pop) pop.classList.add("hidden");
  }

  function checkSelectionAndShowPopover() {
    const pop = document.getElementById("selection-popover");
    if (!pop) return;
    const sel = window.getSelection ? window.getSelection() : null;
    if (!sel || sel.isCollapsed) {
      hideSelectionPopover();
      return;
    }
    const text = sel.toString().trim().replace(/\s+/g, " ");
    if (!text || text.length < 2) {
      hideSelectionPopover();
      return;
    }
    // Bỏ qua nếu đang bôi chọn trong input/textarea của sổ ghi hoặc modal
    const anchor = sel.anchorNode && sel.anchorNode.nodeType === 3 ? sel.anchorNode.parentElement : sel.anchorNode;
    if (anchor && (anchor.closest("input, textarea") || anchor.closest("#selection-popover") || anchor.closest("#notebook-drawer"))) {
      return;
    }

    currentSelectedText = text.slice(0, 320);
    const preview = document.getElementById("sel-preview-text");
    if (preview) {
      preview.textContent = currentSelectedText.length > 44 ? `"${currentSelectedText.slice(0, 44)}…"` : `"${currentSelectedText}"`;
    }

    pop.classList.remove("hidden");

    // Định vị thông minh: desktop đặt gần vùng chọn, mobile neo cố định gọn gàng phía trên thanh điều hướng
    const isMobile = window.innerWidth <= 760;
    if (isMobile) {
      pop.classList.add("mobile-docked");
      pop.style.left = "";
      pop.style.top = "";
    } else {
      pop.classList.remove("mobile-docked");
      try {
        const rect = sel.getRangeAt(0).getBoundingClientRect();
        const popW = Math.min(420, window.innerWidth - 24);
        let left = rect.left + rect.width / 2 - popW / 2;
        left = Math.max(12, Math.min(left, window.innerWidth - popW - 12));
        let top = rect.top - 64;
        if (top < 66) top = rect.bottom + 10;
        pop.style.left = `${Math.round(left)}px`;
        pop.style.top = `${Math.round(top)}px`;
      } catch (e) {
        pop.classList.add("mobile-docked");
      }
    }
  }

  /* ============ 5. TỰ TẠO THẺ NHỚ (THỦ CÔNG / ĐỤC LỖ / HÀNG LOẠT / SỬA) ============ */
  let cardModalState = {
    mode: "manual", // "manual" | "cloze" | "bulk"
    editId: null,
    classNum: 9,
    term: "",
    ipa: "",
    vi: "",
    explain: "",
    example: "",
    clozeSentence: "",
    clozeWord: ""
  };

  function openCreateCardModal(preset) {
    cardModalState = Object.assign(
      {
        mode: "manual",
        editId: null,
        classNum: getActiveClassNum() || 9,
        term: "",
        ipa: "",
        vi: "",
        explain: "",
        example: "",
        clozeSentence: "",
        clozeWord: ""
      },
      preset || {}
    );
    B().openModal("modal-create-card");
    renderCreateCardModal();
  }

  function addCustomCard(cardObj) {
    const v2 = ensureV2();
    const id = cardObj.id || "uc-" + Date.now() + "-" + Math.floor(Math.random() * 1000);
    const full = {
      id,
      classNum: Number(cardObj.classNum) || 9,
      term: String(cardObj.term || "").trim(),
      ipa: String(cardObj.ipa || "").trim(),
      vi: String(cardObj.vi || "").trim(),
      explain: String(cardObj.explain || "").trim() || String(cardObj.vi || "").trim(),
      example: String(cardObj.example || "").trim() || "Thẻ tự tạo của Pinky.",
      isCustom: true,
      isCloze: !!cardObj.isCloze,
      clozeSentence: String(cardObj.clozeSentence || "").trim(),
      clozeWord: String(cardObj.clozeWord || "").trim(),
      createdAt: B().todayISO()
    };

    const existingIdx = v2.customCards.findIndex((c) => c.id === id);
    if (existingIdx >= 0) {
      v2.customCards[existingIdx] = full;
    } else {
      v2.customCards.unshift(full);
    }
    B().saveState();
    B().buildCardsQueue();
    checkAndUnlockBadges();
    if (B().getCurrentScreen() === "cards") B().renderCardsScreen();
    return full;
  }

  function deleteCustomCard(cardId) {
    const v2 = ensureV2();
    v2.customCards = v2.customCards.filter((c) => c.id !== cardId);
    const st = B().getState();
    if (st.cards && st.cards.srs && st.cards.srs[cardId]) {
      delete st.cards.srs[cardId];
    }
    B().saveState();
    B().buildCardsQueue();
    if (B().getCurrentScreen() === "cards") B().renderCardsScreen();
    B().showToast("Đã xoá thẻ tự tạo.");
  }

  function renderCreateCardModal() {
    const body = document.getElementById("mcc-body");
    const title = document.getElementById("mcc-title");
    if (!body) return;
    const s = cardModalState;
    if (title) {
      title.textContent = s.editId ? "Chỉnh sửa thẻ tự tạo" : "Tự tạo thẻ nhớ mới (vào chung lịch ôn giãn cách)";
    }

    const classOpts = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
      .map((n) => `<option value="${n}" ${Number(s.classNum) === n ? "selected" : ""}>Class ${n}</option>`)
      .join("");

    body.innerHTML = `
      ${
        !s.editId
          ? `
            <div class="tab-bar" style="margin-bottom:14px;">
              <button class="tab-btn ${s.mode === "manual" ? "active" : ""}" data-mcc-mode="manual">✏️ Nhập tay</button>
              <button class="tab-btn ${s.mode === "cloze" ? "active" : ""}" data-mcc-mode="cloze">🔲 Thẻ đục lỗ</button>
              <button class="tab-btn ${s.mode === "bulk" ? "active" : ""}" data-mcc-mode="bulk">📋 Nhập hàng loạt</button>
            </div>
          `
          : ""
      }

      <div style="margin-bottom:10px;">
        <label class="field-label" for="mcc-class">Thuộc buổi học:</label>
        <select id="mcc-class" class="select-input">${classOpts}</select>
      </div>

      ${
        s.mode === "manual"
          ? `
            <div style="display:flex;flex-direction:column;gap:10px;">
              <div>
                <label class="field-label" for="mcc-term">Mặt trước (Thuật ngữ / Câu hỏi):</label>
                <input id="mcc-term" class="text-input" value="${B().escapeHTML(s.term)}" placeholder="VD: hypercorrection effect" />
              </div>
              <div>
                <label class="field-label" for="mcc-ipa">Phiên âm IPA (không bắt buộc):</label>
                <input id="mcc-ipa" class="text-input" value="${B().escapeHTML(s.ipa)}" placeholder="VD: /ˌhaɪpəkəˈrekʃn/" />
              </div>
              <div>
                <label class="field-label" for="mcc-vi">Mặt sau — Nghĩa tiếng Việt ngắn:</label>
                <input id="mcc-vi" class="text-input" value="${B().escapeHTML(s.vi)}" placeholder="VD: hiệu ứng siêu sửa lỗi" />
              </div>
              <div>
                <label class="field-label" for="mcc-explain">Giải thích dễ hiểu:</label>
                <textarea id="mcc-explain" class="text-area" rows="2" placeholder="Giải thích ngắn gọn bằng lời của chị...">${B().escapeHTML(s.explain)}</textarea>
              </div>
              <div>
                <label class="field-label" for="mcc-example">Ví dụ lớp 6 / liên hệ đề tài:</label>
                <input id="mcc-example" class="text-input" value="${B().escapeHTML(s.example)}" placeholder="VD: Khi rất chắc mà đoán sai, não sẽ nhớ sửa sâu hơn." />
              </div>
              <button class="btn btn-coral full-w" id="mcc-save-manual">✓ ${s.editId ? "Lưu thay đổi" : "Lưu vào bộ Thẻ nhớ"}</button>
            </div>
          `
          : s.mode === "cloze"
          ? `
            <div style="display:flex;flex-direction:column;gap:10px;">
              <div class="info-banner info-teal" style="margin:0;">
                <strong>Cách tạo thẻ đục lỗ:</strong> Gõ cả câu rồi bọc từ cần che trong <code>{{...}}</code> — VD: <em>ANCOVA uses the pre-test as a {{covariate}} to adjust post-test scores.</em>
              </div>
              <div>
                <label class="field-label" for="mcc-cloze-sent">Câu có từ cần đục lỗ (bọc trong {{...}}):</label>
                <textarea id="mcc-cloze-sent" class="text-area" rows="3" placeholder="VD: My Grade 6 study uses a {{quasi-experimental}} design with two intact classes.">${B().escapeHTML(
                  s.clozeSentence || (s.term ? `In RMAL, {{${s.term}}} is a key concept.` : "")
                )}</textarea>
              </div>
              <div>
                <label class="field-label" for="mcc-cloze-vi">Nghĩa tiếng Việt / Gợi ý giải thích:</label>
                <input id="mcc-cloze-vi" class="text-input" value="${B().escapeHTML(s.vi)}" placeholder="VD: thiết kế bán thực nghiệm (không chia ngẫu nhiên từng HS)" />
              </div>
              <div>
                <label class="field-label" for="mcc-cloze-ex">Ví dụ lớp 6 (tuỳ chọn):</label>
                <input id="mcc-cloze-ex" class="text-input" value="${B().escapeHTML(s.example)}" placeholder="VD: Dùng 2 lớp 6 nguyên vẹn..." />
              </div>
              <button class="btn btn-coral full-w" id="mcc-save-cloze">✓ Tạo thẻ đục lỗ</button>
            </div>
          `
          : `
            <div style="display:flex;flex-direction:column;gap:10px;">
              <div class="info-banner info-gold" style="margin:0;">
                <strong>Nhập nhanh hàng loạt:</strong> Dán mỗi dòng theo dạng <code>thuật ngữ - nghĩa tiếng Việt</code> (cũng nhận dấu <code>:</code> hoặc <code>—</code>).
              </div>
              <textarea id="mcc-bulk-ta" class="text-area" rows="7" placeholder="pragmatism - thuyết thực dụng (nền của Mixed Methods)
triangulation - tam giác hoá kiểm chứng chéo
thick description - mô tả dày giải mã ngữ cảnh văn hoá"></textarea>
              <div id="mcc-bulk-preview" class="muted small-text">Chưa có dòng nào được nhận diện.</div>
              <button class="btn btn-coral full-w" id="mcc-save-bulk">✓ Tạo tất cả thẻ vào lịch ôn</button>
            </div>
          `
      }
    `;

    body.querySelectorAll("[data-mcc-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        cardModalState.mode = btn.dataset.mccMode;
        cardModalState.classNum = Number(document.getElementById("mcc-class").value);
        renderCreateCardModal();
      });
    });

    const saveManual = document.getElementById("mcc-save-manual");
    if (saveManual) {
      saveManual.addEventListener("click", () => {
        const term = document.getElementById("mcc-term").value.trim();
        const vi = document.getElementById("mcc-vi").value.trim();
        if (!term || !vi) {
          B().showToast("Chị nhập đủ Mặt trước và Nghĩa tiếng Việt nhé!");
          return;
        }
        addCustomCard({
          id: s.editId || undefined,
          classNum: Number(document.getElementById("mcc-class").value),
          term,
          ipa: document.getElementById("mcc-ipa").value.trim(),
          vi,
          explain: document.getElementById("mcc-explain").value.trim() || vi,
          example: document.getElementById("mcc-example").value.trim()
        });
        B().closeModal("modal-create-card");
        B().showToast(s.editId ? "Đã cập nhật thẻ nhớ!" : `Đã thêm thẻ "${term}" vào lịch ôn giãn cách!`);
      });
    }

    const saveCloze = document.getElementById("mcc-save-cloze");
    if (saveCloze) {
      saveCloze.addEventListener("click", () => {
        const raw = document.getElementById("mcc-cloze-sent").value.trim();
        const m = raw.match(/\{\{([^}]+)\}\}/);
        if (!m) {
          B().showToast("Hãy bọc từ cần che trong dấu {{từ khoá}} nhé!");
          return;
        }
        const word = m[1].trim();
        const blanked = raw.replace(/\{\{([^}]+)\}\}/g, "______");
        const cleanFull = raw.replace(/\{\{([^}]+)\}\}/g, "$1");
        const vi = document.getElementById("mcc-cloze-vi").value.trim() || `Từ cần điền: ${word}`;
        addCustomCard({
          id: s.editId || undefined,
          classNum: Number(document.getElementById("mcc-class").value),
          term: blanked,
          ipa: "Thẻ đục lỗ",
          vi: `${word} — ${vi}`,
          explain: cleanFull,
          example: document.getElementById("mcc-cloze-ex").value.trim() || "Tự nhớ từ còn thiếu rồi bấm 🔊 nghe lại cả câu!",
          isCloze: true,
          clozeSentence: cleanFull,
          clozeWord: word
        });
        B().closeModal("modal-create-card");
        B().showToast(`Đã tạo thẻ đục lỗ cho "${word}"!`);
      });
    }

    const bulkTa = document.getElementById("mcc-bulk-ta");
    const bulkPrev = document.getElementById("mcc-bulk-preview");
    function parseBulkLines(raw) {
      return raw
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean)
        .map((l) => {
          const m = l.match(/^(.+?)\s*(?:-|–|—|:|\|)\s*(.+)$/);
          if (!m) return null;
          return { term: m[1].trim(), vi: m[2].trim() };
        })
        .filter((x) => x && x.term && x.vi);
    }
    if (bulkTa && bulkPrev) {
      bulkTa.addEventListener("input", () => {
        const items = parseBulkLines(bulkTa.value);
        bulkPrev.textContent = items.length
          ? `Nhận diện hợp lệ: ${items.length} thẻ sẵn sàng thêm!`
          : "Mỗi dòng cần có dạng: thuật ngữ - nghĩa (dùng dấu -, —, : hoặc |).";
      });
    }
    const saveBulk = document.getElementById("mcc-save-bulk");
    if (saveBulk && bulkTa) {
      saveBulk.addEventListener("click", () => {
        const items = parseBulkLines(bulkTa.value);
        if (!items.length) {
          B().showToast("Chưa nhận diện được dòng 'term - nghĩa' hợp lệ nào!");
          return;
        }
        const cls = Number(document.getElementById("mcc-class").value);
        items.forEach((it) => {
          addCustomCard({
            classNum: cls,
            term: it.term,
            vi: it.vi,
            explain: it.vi,
            example: `Nhập hàng loạt cho Class ${cls}`
          });
        });
        B().closeModal("modal-create-card");
        B().showToast(`Đã tạo thành công ${items.length} thẻ mới vào lịch ôn!`);
      });
    }
  }

  /* ============ 6. NÚT "HỎI THÊM CLAUDE" (BUILD PROMPT THÔNG MINH) ============ */
  function openAskClaudeModal() {
    B().openModal("modal-ask-claude");
    renderAskClaudeModal();
  }

  function renderAskClaudeModal() {
    const body = document.getElementById("mac-body");
    if (!body) return;
    const v2 = ensureV2();
    const clsNum = getActiveClassNum() || 9;
    const lesson = (window.LESSONS_DATA || []).find((l) => l.classNum === clsNum);
    const notesForClass = v2.notebook.rows.filter((r) => r.classNum === clsNum || r.classNum === 0);
    const hyperOpen = v2.lessons.hyperQueue.filter((h) => !h.fixed);
    const userQs = v2.userQuestions.filter((q) => q.classNum === clsNum || q.status !== "strong");

    body.innerHTML = `
      <div class="ai-rule-banner" style="margin-bottom:12px;">
        <strong>Nhắc nhỏ liêm chính học thuật:</strong> Prompt tự động dặn Claude CHỈ giải thích, cho ví dụ lớp 6 và hỏi gặng giúp chị hiểu sâu — KHÔNG viết hộ bài nộp của môn.
      </div>

      <div style="margin-bottom:10px;">
        <label class="field-label" for="mac-class-sel">Chọn bài đang học để đính kèm ngữ cảnh:</label>
        <select id="mac-class-sel" class="select-input">
          ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
            .map((n) => {
              const l = (window.LESSONS_DATA || []).find((x) => x.classNum === n);
              return `<option value="${n}" ${n === clsNum ? "selected" : ""}>Class ${n}${l ? " — " + B().escapeHTML(l.title) : ""}</option>`;
            })
            .join("")}
        </select>
      </div>

      <div class="mac-checks">
        <label class="check-item"><input type="checkbox" id="mac-inc-lesson" checked /><span>Kèm tóm tắt bài đang học (${lesson ? "Class " + clsNum : ""})</span></label>
        <label class="check-item"><input type="checkbox" id="mac-inc-notes" checked /><span>Kèm Sổ Cornell (${notesForClass.length} dòng liên quan)</span></label>
        <label class="check-item"><input type="checkbox" id="mac-inc-hyper" checked /><span>Kèm câu "chắc chắn mà sai ⚡" (${hyperOpen.length}) &amp; câu tự hỏi chưa chắc (${userQs.length})</span></label>
        <label class="check-item"><input type="checkbox" id="mac-inc-proposal" checked /><span>Kèm tóm tắt đề tài lớp 6 của chị để lấy ví dụ sát thực tế</span></label>
      </div>

      <div style="margin:10px 0;">
        <label class="field-label" for="mac-custom-q">Điều chị đang thắc mắc thêm (gõ tự do):</label>
        <input id="mac-custom-q" class="text-input" placeholder="VD: Em vẫn hơi lẫn giữa Action Research và Quasi-experiment, giảng giúp em thật dễ hiểu..." />
      </div>

      <label class="field-label" for="mac-preview">Prompt sẵn sàng để dán vào Claude:</label>
      <textarea id="mac-preview" class="text-area" rows="10" readonly></textarea>

      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;">
        <button class="btn btn-coral" id="mac-copy-btn">📋 Sao chép Prompt để dán vào Claude</button>
        <button class="btn btn-outline" data-close-modal="modal-ask-claude">Đóng</button>
      </div>
    `;

    function rebuildPrompt() {
      const cNum = Number(document.getElementById("mac-class-sel").value);
      const l = (window.LESSONS_DATA || []).find((x) => x.classNum === cNum);
      const incLesson = document.getElementById("mac-inc-lesson").checked;
      const incNotes = document.getElementById("mac-inc-notes").checked;
      const incHyper = document.getElementById("mac-inc-hyper").checked;
      const incProp = document.getElementById("mac-inc-proposal").checked;
      const customQ = document.getElementById("mac-custom-q").value.trim();

      const parts = [
        "Tôi là giáo viên tiếng Anh THCS (dạy lớp 6), đang học môn Research Methods in Applied Linguistics (RMAL — ĐH Đà Lạt, trình độ tiếng Anh B2).",
        "QUY TẮC: Hãy đóng vai trợ giảng kiên nhẫn — giải thích rõ bằng tiếng Việt kèm câu tiếng Anh B2 ngắn và ví dụ lớp 6, hỏi ngược lại tôi 1–2 câu để kiểm tra hiểu bài. KHÔNG viết hộ bài nộp (proposal/abstract/AB) để tôn trọng quy định AI của môn.",
        ""
      ];

      if (incLesson && l) {
        parts.push(`=== BÀI ĐANG HỌC: Class ${l.classNum} — ${l.title} (${l.titleVi}) ===`);
        parts.push(`Tài liệu môn: ${l.readings}`);
        const activeMod = l.modules[v2.lessons.activeModuleIdx];
        if (cNum === v2.lessons.selectedClass && activeMod) {
          parts.push(`Mẩu đang mở: ${activeMod.title}`);
        }
        parts.push("");
      }

      if (incProp && window.DATA && DATA.proposalSummary) {
        parts.push("=== ĐỀ TÀI LỚP 6 CỦA TÔI (để liên hệ ví dụ) ===");
        parts.push(`Đề tài: ${DATA.proposalSummary.title}`);
        parts.push(`Thiết kế: ${DATA.proposalSummary.design} | Phân tích: ${DATA.proposalSummary.analysis}`);
        parts.push("");
      }

      if (incNotes) {
        const relNotes = v2.notebook.rows.filter((r) => r.classNum === cNum || r.classNum === 0);
        if (relNotes.length) {
          parts.push("=== GHI CHÉP CORNELL CỦA TÔI ===");
          relNotes.slice(0, 8).forEach((r, i) => {
            parts.push(`${i + 1}. [${r.cue || "Ghi chú"}] ${r.notes} ${r.proposal ? "| ?: " + r.proposal : ""}`);
          });
          parts.push("");
        }
      }

      if (incHyper) {
        const hOpen = v2.lessons.hyperQueue.filter((h) => !h.fixed);
        const qWeak = v2.userQuestions.filter((q) => q.classNum === cNum || q.status !== "strong");
        if (hOpen.length || qWeak.length) {
          parts.push("=== CÁC CHỖ TÔI HAY NHẦM / CHƯA HIỂU RÕ ===");
          hOpen.slice(0, 5).forEach((h) => {
            parts.push(`- [Chắc chắn mà sai ⚡ - C${h.classNum}] Câu hỏi: ${h.q} (Tôi từng đoán: "${h.guess}")`);
          });
          qWeak.slice(0, 5).forEach((q) => {
            parts.push(`- [Câu tôi tự đặt - C${q.classNum}] ${q.q}`);
          });
          parts.push("");
        }
      }

      parts.push("=== CÂU HỎI CỤ THỂ CỦA TÔI LÚC NÀY ===");
      parts.push(
        customQ ||
          "Hãy giúp tôi gỡ rối những điểm tôi dễ nhầm ở trên bằng ngôn ngữ thật dễ hiểu, so sánh bằng ví dụ lớp 6 và cho tôi 2 câu hỏi nhanh để tự kiểm tra lại!"
      );

      document.getElementById("mac-preview").value = parts.join("\n");
    }

    ["mac-class-sel", "mac-inc-lesson", "mac-inc-notes", "mac-inc-hyper", "mac-inc-proposal"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("change", rebuildPrompt);
    });
    const cq = document.getElementById("mac-custom-q");
    if (cq) cq.addEventListener("input", rebuildPrompt);

    document.getElementById("mac-copy-btn").addEventListener("click", () => {
      const txt = document.getElementById("mac-preview").value;
      B().copyTextSafe(txt);
    });
    body.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => B().closeModal(btn.dataset.closeModal));
    });

    rebuildPrompt();
  }

  /* ============ 7. CẬP NHẬT SUMMARY TRONG MODAL SAO LƯU / KHÔI PHỤC ============ */
  function renderBackupSummary() {
    const box = document.getElementById("backup-v2-summary");
    if (!box) return;
    const v2 = ensureV2();
    const st = B().getState();
    const doneMods = Object.values(v2.lessons.progress).filter((p) => p && p.completed).length;
    const srsCount = Object.keys((st.cards && st.cards.srs) || {}).length;
    box.innerHTML = `
      <div class="info-banner info-teal" style="margin-bottom:12px;">
        <strong>Bản sao lưu JSON sẽ lưu trọn bộ dữ liệu:</strong>
        <ul class="keypoint-list" style="margin-top:6px;">
          <li>📖 Tiến độ bài học: <strong>${doneMods}</strong> mẩu đã hoàn thành • ⚡ ${v2.lessons.hyperQueue.length} mốc Hypercorrection</li>
          <li>📓 Sổ ghi chép Cornell: <strong>${v2.notebook.rows.length}</strong> dòng ghi chép</li>
          <li>🃏 Thẻ nhớ: <strong>${v2.customCards.length}</strong> thẻ tự tạo + <strong>${srsCount}</strong> thẻ đã có lịch ôn giãn cách</li>
          <li>❓ Ngân hàng câu tự đặt: <strong>${v2.userQuestions.length}</strong> câu • 🦉 Seminar: <strong>${v2.seminar.completedTopics.length}</strong> chủ đề</li>
          <li>🏔️ Leo đỉnh Langbiang: <strong>${v2.climb.xp}</strong> điểm Tự nhớ • <strong>${v2.climb.badges.length}</strong> huy hiệu</li>
        </ul>
      </div>
    `;
  }

  /* ============ 8. GẮN SỰ KIỆN TOÀN CỤC CHO CORE V2 ============ */
  function bindV2CoreEvents() {
    // Mở/đóng Sổ Cornell
    const btnNb = document.getElementById("btn-open-notebook");
    const fabNb = document.getElementById("fab-notebook");
    const nbClose = document.getElementById("nb-close");
    const nbBackdrop = document.getElementById("nb-backdrop");
    if (btnNb) btnNb.addEventListener("click", () => openNotebook(getActiveClassNum()));
    if (fabNb) fabNb.addEventListener("click", () => openNotebook(getActiveClassNum()));
    if (nbClose) nbClose.addEventListener("click", closeNotebook);
    if (nbBackdrop) nbBackdrop.addEventListener("click", closeNotebook);

    const nbClassSel = document.getElementById("nb-class-select");
    if (nbClassSel) {
      nbClassSel.addEventListener("change", (e) => {
        const v2 = ensureV2();
        v2.notebook.selectedClass = e.target.value === "all" ? "all" : Number(e.target.value);
        B().saveState();
        renderNotebook();
      });
    }

    const nbSearch = document.getElementById("nb-search-input");
    if (nbSearch) {
      nbSearch.addEventListener("input", (e) => {
        nbSearchQuery = e.target.value;
        renderNotebook();
      });
    }

    const nbAdd = document.getElementById("nb-btn-add-row");
    if (nbAdd) {
      nbAdd.addEventListener("click", () => {
        const v2 = ensureV2();
        const cNum = v2.notebook.selectedClass === "all" ? 9 : Number(v2.notebook.selectedClass);
        addNoteRow(cNum, "", "", "");
        renderNotebook();
      });
    }

    const nbTs = document.getElementById("nb-btn-timestamp");
    if (nbTs) nbTs.addEventListener("click", insertTimestampIntoNotebook);

    const nbExp = document.getElementById("nb-btn-export-txt");
    if (nbExp) nbExp.addEventListener("click", exportNotebookTxt);

    const nbPrint = document.getElementById("nb-btn-print");
    if (nbPrint) nbPrint.addEventListener("click", printNotebook);

    const nbClaude = document.getElementById("nb-btn-ask-claude");
    if (nbClaude) {
      nbClaude.addEventListener("click", () => {
        closeNotebook();
        openAskClaudeModal();
      });
    }

    // Nút Hỏi thêm Claude trên topbar
    const btnClaude = document.getElementById("btn-ask-claude");
    if (btnClaude) btnClaude.addEventListener("click", openAskClaudeModal);

    // Nút Tạo thẻ / Nhập hàng loạt trên màn hình Thẻ nhớ
    const btnCardNew = document.getElementById("btn-card-new");
    if (btnCardNew) btnCardNew.addEventListener("click", () => openCreateCardModal({ mode: "manual" }));
    const btnCardBulk = document.getElementById("btn-card-bulk");
    if (btnCardBulk) btnCardBulk.addEventListener("click", () => openCreateCardModal({ mode: "bulk" }));

    // Nút Học một bài ngay trên Hero trang chủ
    const btnGoLearn = document.getElementById("btn-go-learn-main");
    if (btnGoLearn) btnGoLearn.addEventListener("click", () => B().navigateTo("learn"));

    // Mobile "Tất cả phòng" menu
    const btnMobMore = document.getElementById("btn-mobile-more");
    if (btnMobMore) {
      btnMobMore.addEventListener("click", () => {
        const body = document.getElementById("mmm-body");
        if (body) {
          const items = [
            { sc: "home", ic: "🏠", label: "Hôm nay" },
            { sc: "learn", ic: "📖", label: "Học một bài (Chính)" },
            { sc: "seminar", ic: "🦉", label: "Seminar Thầy Cú" },
            { sc: "climb", ic: "🏔️", label: "Leo đỉnh Langbiang" },
            { sc: "studio", ic: "❓", label: "Tự hỏi & Dán bản ghi" },
            { sc: "cards", ic: "🃏", label: "Thẻ nhớ giãn cách" },
            { sc: "map", ic: "🗺️", label: "Bản đồ trước buổi" },
            { sc: "ear", ic: "🎧", label: "Luyện tai học thuật" },
            { sc: "detective", ic: "🔍", label: "Thám tử thiết kế" },
            { sc: "stage", ic: "🎤", label: "Phòng bảo vệ 27/12" },
            { sc: "circle", ic: "💬", label: "Vòng nhận xét W-L-S" }
          ];
          body.innerHTML = `
            <div class="mob-menu-grid">
              ${items
                .map(
                  (it) => `
                  <button class="btn btn-outline mob-menu-item" data-mob-jump="${it.sc}">
                    <span>${it.ic}</span><span>${it.label}</span>
                  </button>
                `
                )
                .join("")}
            </div>
            <div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap;">
              <button class="btn btn-teal full-w" id="mmm-open-nb">📓 Mở Sổ ghi chép Cornell</button>
              <button class="btn btn-coral full-w" id="mmm-open-claude">🤖 Hỏi thêm Claude</button>
            </div>
          `;
          body.querySelectorAll("[data-mob-jump]").forEach((b) => {
            b.addEventListener("click", () => {
              B().closeModal("modal-mobile-menu");
              B().navigateTo(b.dataset.mobJump);
            });
          });
          document.getElementById("mmm-open-nb").addEventListener("click", () => {
            B().closeModal("modal-mobile-menu");
            openNotebook(getActiveClassNum());
          });
          document.getElementById("mmm-open-claude").addEventListener("click", () => {
            B().closeModal("modal-mobile-menu");
            openAskClaudeModal();
          });
        }
        B().openModal("modal-mobile-menu");
      });
    }

    // Menu bôi chọn chữ (Selection Popover — Desktop + Mobile)
    document.addEventListener("mouseup", () => {
      clearTimeout(selectionTimer);
      selectionTimer = setTimeout(checkSelectionAndShowPopover, 40);
    });
    document.addEventListener("selectionchange", () => {
      clearTimeout(selectionTimer);
      selectionTimer = setTimeout(checkSelectionAndShowPopover, 260);
    });

    const actNote = document.getElementById("sel-act-note");
    if (actNote) {
      actNote.addEventListener("click", () => {
        if (!currentSelectedText) return;
        const cNum = getActiveClassNum();
        addNoteRow(cNum, currentSelectedText.slice(0, 65), currentSelectedText, "");
        hideSelectionPopover();
        if (window.getSelection) window.getSelection().removeAllRanges();
        B().showToast(`Đã ghi vào Sổ Cornell (Class ${cNum})!`);
      });
    }

    const actCard = document.getElementById("sel-act-card");
    if (actCard) {
      actCard.addEventListener("click", () => {
        if (!currentSelectedText) return;
        const txt = currentSelectedText;
        hideSelectionPopover();
        if (window.getSelection) window.getSelection().removeAllRanges();
        openCreateCardModal({
          mode: txt.split(" ").length >= 6 ? "cloze" : "manual",
          classNum: getActiveClassNum(),
          term: txt,
          clozeSentence: txt.includes(" ") ? txt : `In RMAL, {{${txt}}} means...`
        });
      });
    }

    const actQ = document.getElementById("sel-act-question");
    if (actQ) {
      actQ.addEventListener("click", () => {
        if (!currentSelectedText) return;
        const v2 = ensureV2();
        const cNum = getActiveClassNum();
        v2.userQuestions.unshift({
          id: "uq-" + Date.now(),
          classNum: cNum,
          q: `Why / How does "${currentSelectedText.slice(0, 120)}" work in RMAL?`,
          a: `Trích từ bài Class ${cNum}: ${currentSelectedText}`,
          status: "review",
          reviews: 0,
          createdAt: B().todayISO()
        });
        B().saveState();
        hideSelectionPopover();
        if (window.getSelection) window.getSelection().removeAllRanges();
        B().showToast("Đã thêm vào Ngân hàng Tự hỏi để hỏi lại chị sau!");
      });
    }

    const actSpeak = document.getElementById("sel-act-speak");
    if (actSpeak) {
      actSpeak.addEventListener("click", () => {
        if (!currentSelectedText) return;
        B().speakText(currentSelectedText);
      });
    }

    const actClose = document.getElementById("sel-act-close");
    if (actClose) {
      actClose.addEventListener("click", () => {
        hideSelectionPopover();
        if (window.getSelection) window.getSelection().removeAllRanges();
      });
    }

    // Escape đóng thêm drawer & modals v2
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeNotebook();
        hideSelectionPopover();
        ["modal-create-card", "modal-ask-claude", "modal-mobile-menu"].forEach((id) => B().closeModal(id));
      }
    });
  }

  /* Expose Core API cho app.js và app-v2-screens.js */
  window.RMAL_V2_CORE = {
    createDefaultV2,
    ensureV2,
    awardActiveRecallXP,
    checkAndUnlockBadges,
    launchConfetti,
    showOwlCheerToast,
    renderHomeClimbMini,
    openNotebook,
    closeNotebook,
    addNoteRow,
    openCreateCardModal,
    addCustomCard,
    deleteCustomCard,
    openAskClaudeModal,
    renderBackupSummary,
    getActiveClassNum
  };

  window.RMAL_V2_HOOKS = window.RMAL_V2_HOOKS || {};
  window.RMAL_V2_HOOKS.onActiveRecall = awardActiveRecallXP;
  window.RMAL_V2_HOOKS.onOpenBackup = renderBackupSummary;
  window.RMAL_V2_HOOKS.onHomeRendered = renderHomeClimbMini;
  window.RMAL_V2_HOOKS.openEditCustomCard = function (card) {
    openCreateCardModal({
      mode: card.isCloze ? "cloze" : "manual",
      editId: card.id,
      classNum: card.classNum,
      term: card.term,
      ipa: card.ipa,
      vi: card.vi,
      explain: card.explain,
      example: card.example,
      clozeSentence: card.clozeSentence && card.clozeWord ? card.clozeSentence.replace(card.clozeWord, `{{${card.clozeWord}}}`) : ""
    });
  };
  window.RMAL_V2_HOOKS.deleteCustomCard = deleteCustomCard;

  function initV2Core() {
    if (!window.RMAL_BRIDGE) return;
    ensureV2();
    bindV2CoreEvents();
    renderHomeClimbMini();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initV2Core);
  } else {
    initV2Core();
  }
})();
