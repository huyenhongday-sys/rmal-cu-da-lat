/* RMAL Cú Đà Lạt v2 — 4 Màn hình tương tác: Học một bài, Seminar Thầy Cú, Tự hỏi & Bản ghi, Leo đỉnh Langbiang */
(function () {
  "use strict";

  function B() {
    return window.RMAL_BRIDGE;
  }
  function C() {
    return window.RMAL_V2_CORE;
  }

  /* ============================================================================
     MÀN HÌNH A: HỌC MỘT BÀI (LUỒNG CHÍNH — 10 CLASS, 49 MẨU, 5 BƯỚC + ĐỔ NÃO)
     ============================================================================ */
  let activeHyperItemId = null;
  let hyperReviewPicked = null;

  function renderDiagramHTML(diag) {
    if (!diag || !diag.items) return "";
    const type = diag.type || "flow";
    const itemsHtml = diag.items
      .map((it, idx) => {
        const arrow = type === "flow" && idx < diag.items.length - 1 ? '<div class="diag-arrow" aria-hidden="true">→</div>' : "";
        return `
          <div class="diag-node tone-${B().escapeHTML(it.tone || "teal")}">
            <strong>${B().escapeHTML(it.label)}</strong>
            <small>${B().escapeHTML(it.sub)}</small>
          </div>
          ${arrow}
        `;
      })
      .join("");
    return `
      <div class="lesson-diagram diag-${B().escapeHTML(type)}">
        <div class="diag-title">📐 ${B().escapeHTML(diag.title || "Sơ đồ tóm tắt")}</div>
        <div class="diag-body">${itemsHtml}</div>
      </div>
    `;
  }

  function renderLearnScreen() {
    const v2 = C().ensureV2();
    const lessons = window.LESSONS_DATA || [];
    const tabsEl = document.getElementById("learn-class-tabs");
    const hyperEl = document.getElementById("learn-hyper-banner");
    const ws = document.getElementById("learn-workspace");
    if (!tabsEl || !ws || !lessons.length) return;

    const selClass = v2.lessons.selectedClass || 9;
    const lesson = lessons.find((l) => l.classNum === selClass) || lessons[0];

    // 1. Class tabs with progress
    tabsEl.innerHTML = lessons
      .map((l) => {
        const done = l.modules.filter((m) => v2.lessons.progress[m.id] && v2.lessons.progress[m.id].completed).length;
        const allDone = done === l.modules.length;
        const badge = allDone ? "✓" : `${done}/${l.modules.length}`;
        return `
          <button class="class-pill ${l.classNum === lesson.classNum ? "active" : ""}" data-learn-cls="${l.classNum}">
            Class ${l.classNum} <span class="pill-count">${badge}</span>
          </button>
        `;
      })
      .join("");

    tabsEl.querySelectorAll("[data-learn-cls]").forEach((btn) => {
      btn.addEventListener("click", () => {
        B().stopSpeaking();
        v2.lessons.selectedClass = Number(btn.dataset.learnCls);
        v2.lessons.activeModuleIdx = 0;
        v2.lessons.brainDumpMode = false;
        B().saveState();
        renderLearnScreen();
      });
    });

    // 2. Hypercorrection early review banner (⚡ câu chắc chắn mà sai!)
    const openHypers = v2.lessons.hyperQueue.filter((h) => !h.fixed);
    if (hyperEl) {
      if (!openHypers.length) {
        hyperEl.classList.add("hidden");
        hyperEl.innerHTML = "";
      } else {
        hyperEl.classList.remove("hidden");
        const activeH = openHypers.find((h) => h.id === activeHyperItemId);
        if (activeH) {
          hyperEl.innerHTML = `
            <div class="card hyper-review-card">
              <div class="card-head">
                <div>
                  <span class="badge badge-coral">⚡ Ôn sửa sớm — Hypercorrection (Butterfield &amp; Metcalfe, 2001)</span>
                  <h3 style="margin-top:6px;">Class ${activeH.classNum}: Hỏi lại câu chị từng rất chắc nhưng sai</h3>
                </div>
                <button class="btn btn-ghost btn-sm" id="hyper-close-btn">Đóng</button>
              </div>
              <p class="small-text muted">Lần trước chị chọn <strong>Chắc chắn</strong> với câu đoán: <em>"${B().escapeHTML(activeH.guess || "...")}"</em></p>
              <div class="scenario-box"><strong>${B().escapeHTML(activeH.q)}</strong></div>
              <div class="choice-grid">
                ${activeH.options
                  .map((opt, i) => {
                    let cls = "";
                    if (hyperReviewPicked !== null) {
                      if (i === activeH.answerIdx) cls = "correct";
                      else if (i === hyperReviewPicked && i !== activeH.answerIdx) cls = "wrong";
                    }
                    return `<button class="choice-btn ${cls}" data-hyper-opt="${i}" ${hyperReviewPicked !== null ? "disabled" : ""}>${B().escapeHTML(opt)}</button>`;
                  })
                  .join("")}
              </div>
              ${
                hyperReviewPicked !== null
                  ? `
                    <div class="info-banner ${hyperReviewPicked === activeH.answerIdx ? "info-green" : "info-coral"}" style="margin-top:12px;">
                      <strong>${hyperReviewPicked === activeH.answerIdx ? "⚡ Tuyệt vời! Chị đã sửa sâu lỗi này (+15 điểm Tự nhớ)!" : "Chưa trúng — xem kỹ lại nhé:"}</strong>
                      <p style="margin:4px 0 0;">${B().escapeHTML(activeH.explainVi)}</p>
                    </div>
                    <button class="btn btn-teal btn-sm" id="hyper-done-btn">${hyperReviewPicked === activeH.answerIdx ? "Hoàn tất & quay lại bài" : "Thử lại sau"}</button>
                  `
                  : ""
              }
            </div>
          `;
          document.getElementById("hyper-close-btn").addEventListener("click", () => {
            activeHyperItemId = null;
            hyperReviewPicked = null;
            renderLearnScreen();
          });
          hyperEl.querySelectorAll("[data-hyper-opt]").forEach((btn) => {
            btn.addEventListener("click", () => {
              hyperReviewPicked = Number(btn.dataset.hyperOpt);
              if (hyperReviewPicked === activeH.answerIdx) {
                activeH.fixed = true;
                B().saveState();
                C().awardActiveRecallXP(15, `Sửa lỗi Hypercorrection ⚡ (Class ${activeH.classNum})`, true);
              } else {
                C().awardActiveRecallXP(0, "Ôn Hypercorrection chưa đúng", false);
              }
              renderLearnScreen();
            });
          });
          const doneBtn = document.getElementById("hyper-done-btn");
          if (doneBtn) {
            doneBtn.addEventListener("click", () => {
              activeHyperItemId = null;
              hyperReviewPicked = null;
              renderLearnScreen();
            });
          }
        } else {
          hyperEl.innerHTML = `
            <div class="info-banner info-coral" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
              <div>
                <strong>⚡ Có ${openHypers.length} câu "Chắc chắn mà sai" (Hypercorrection) cần hỏi lại sớm!</strong>
                <div class="small-text">Ôn lại ngay khi não còn "giật mình" sẽ giúp chị nhớ cực sâu.</div>
              </div>
              <button class="btn btn-coral btn-sm" id="btn-open-first-hyper">⚡ Hỏi lại ngay</button>
            </div>
          `;
          document.getElementById("btn-open-first-hyper").addEventListener("click", () => {
            activeHyperItemId = openHypers[0].id;
            hyperReviewPicked = null;
            renderLearnScreen();
          });
        }
      }
    }

    // 3. Class Header + Module Stepper
    const modCount = lesson.modules.length;
    const doneCount = lesson.modules.filter((m) => v2.lessons.progress[m.id] && v2.lessons.progress[m.id].completed).length;
    const isBrainDump = !!v2.lessons.brainDumpMode;
    const mIdx = Math.max(0, Math.min(modCount - 1, v2.lessons.activeModuleIdx || 0));
    const mod = lesson.modules[mIdx];

    const headerHtml = `
      <div class="card">
        <div class="card-head">
          <div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:4px;">
              <span class="badge badge-teal">Class ${lesson.classNum} • ${B().escapeHTML(lesson.date)}</span>
              <span class="badge badge-green">Hoàn thành ${doneCount}/${modCount} mẩu</span>
            </div>
            <h2>${B().escapeHTML(lesson.title)}</h2>
            <p class="muted small-text" style="margin-bottom:4px;"><strong>${B().escapeHTML(lesson.titleVi)}</strong> — ${B().escapeHTML(lesson.goalVi)}</p>
            <p class="small-text muted" style="margin:0;">📚 Nguồn: ${B().escapeHTML(lesson.readings)}</p>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn btn-outline btn-sm" id="learn-open-nb">📓 Sổ Cornell C${lesson.classNum}</button>
            <button class="btn btn-outline btn-sm" id="learn-open-claude">🤖 Hỏi Claude</button>
            <button class="btn btn-ghost btn-sm" id="learn-jump-map">🗺️ Bản đồ 3'</button>
          </div>
        </div>

        <div class="module-stepper">
          ${lesson.modules
            .map((m, i) => {
              const pr = v2.lessons.progress[m.id] || {};
              const hyperMark = pr.hypercorrected ? "⚡" : "";
              const doneMark = pr.completed ? "✓ " : "";
              const active = !isBrainDump && i === mIdx;
              return `
                <button class="mod-step-btn ${active ? "active" : ""} ${pr.completed ? "done" : ""}" data-mod-idx="${i}">
                  ${doneMark}${hyperMark}Mẩu ${i + 1}
                </button>
              `;
            })
            .join("")}
          <button class="mod-step-btn mod-dump-btn ${isBrainDump ? "active" : ""}" id="btn-enter-braindump">
            🧠 Đổ não cuối bài
          </button>
        </div>
      </div>
    `;

    // 4A. CHẾ ĐỘ ĐỔ NÃO CUỐI BÀI (ẨN TOÀN BỘ NỘI DUNG BÀI HỌC!)
    if (isBrainDump) {
      const bd = v2.lessons.brainDumps[lesson.classNum] || { text: "", revealed: false, checkedPoints: {} };
      const checkedCount = Object.values(bd.checkedPoints || {}).filter(Boolean).length;
      ws.innerHTML = `
        ${headerHtml}
        <div class="card">
          <div class="card-head">
            <div>
              <span class="badge badge-coral">🧠 Đổ não cuối Class ${lesson.classNum} — Đã ẩn toàn bộ nội dung bài!</span>
              <h2 style="margin-top:6px;">Không nhìn lại bài — viết hết những ý chính chị nhớ được</h2>
            </div>
            <button class="btn btn-outline btn-sm" id="bd-back-mod">← Quay lại các mẩu</button>
          </div>
          <p class="muted small-text">Thực hành gợi nhớ chủ động (Roediger &amp; Karpicke, 2006): viết ra bằng tiếng Việt hay tiếng Anh đều được, rồi mới mở ý chính để đối chiếu.</p>

          <textarea id="learn-bd-ta" class="text-area" rows="7" placeholder="Gõ mọi khái niệm, thuật ngữ, ví dụ lớp 6 chị nhớ được từ Class ${lesson.classNum}...">${B().escapeHTML(bd.text)}</textarea>

          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;">
            <button class="btn btn-coral" id="learn-bd-toggle">
              ${bd.revealed ? "Ẩn ý chính để đổ não tiếp" : "Mở đối chiếu ý chính (+25 điểm Tự nhớ)"}
            </button>
          </div>

          ${
            bd.revealed
              ? `
                <div class="info-banner info-green" style="margin-top:16px;">
                  <strong>Đối chiếu ý chính Class ${lesson.classNum} (đã tick nhớ được ${checkedCount}/${lesson.brainDumpKeyPoints.length} ý):</strong>
                  <ul class="checklist compact" style="margin-top:8px;">
                    ${lesson.brainDumpKeyPoints
                      .map((kp, i) => {
                        const ck = !!(bd.checkedPoints && bd.checkedPoints[i]);
                        return `
                          <li>
                            <label class="check-item ${ck ? "done" : ""}">
                              <input type="checkbox" data-bd-kp="${i}" ${ck ? "checked" : ""} />
                              <span>${B().escapeHTML(kp)}</span>
                            </label>
                          </li>
                        `;
                      })
                      .join("")}
                  </ul>
                </div>
                <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px;">
                  <button class="btn btn-teal" id="bd-go-seminar">🦉 Luyện nói Seminar chủ đề này →</button>
                  ${lesson.classNum < 10 ? `<button class="btn btn-outline" id="bd-next-class">Sang Class ${lesson.classNum + 1} →</button>` : ""}
                </div>
              `
              : ""
          }
        </div>
      `;

      bindLearnHeaderButtons(lesson);
      document.getElementById("bd-back-mod").addEventListener("click", () => {
        v2.lessons.brainDumpMode = false;
        B().saveState();
        renderLearnScreen();
      });
      const ta = document.getElementById("learn-bd-ta");
      ta.addEventListener("input", () => {
        if (!v2.lessons.brainDumps[lesson.classNum]) v2.lessons.brainDumps[lesson.classNum] = { text: "", revealed: false, checkedPoints: {} };
        v2.lessons.brainDumps[lesson.classNum].text = ta.value;
        B().saveState();
      });
      document.getElementById("learn-bd-toggle").addEventListener("click", () => {
        const cur = v2.lessons.brainDumps[lesson.classNum] || { text: "", revealed: false, checkedPoints: {} };
        if (!cur.revealed && cur.text.trim().length < 15) {
          B().showToast("Thử gõ ít nhất 1–2 câu chị nhớ được trước khi mở đối chiếu nhé!");
          return;
        }
        const firstReveal = !cur.revealed && !cur.xpAwarded;
        cur.revealed = !cur.revealed;
        if (firstReveal) {
          cur.xpAwarded = true;
          C().awardActiveRecallXP(25, `Đổ não cuối Class ${lesson.classNum}`, true);
          C().launchConfetti(28);
        }
        v2.lessons.brainDumps[lesson.classNum] = cur;
        B().saveState();
        renderLearnScreen();
      });
      ws.querySelectorAll("[data-bd-kp]").forEach((cb) => {
        cb.addEventListener("change", () => {
          const cur = v2.lessons.brainDumps[lesson.classNum];
          if (!cur.checkedPoints) cur.checkedPoints = {};
          cur.checkedPoints[cb.dataset.bdKp] = cb.checked;
          B().saveState();
          cb.closest(".check-item").classList.toggle("done", cb.checked);
        });
      });
      const goSem = document.getElementById("bd-go-seminar");
      if (goSem) {
        goSem.addEventListener("click", () => {
          const matchTopic = (SEMINAR_DATA.topics || []).find((t) => t.classNum === lesson.classNum);
          if (matchTopic) v2.seminar.topicId = matchTopic.id;
          B().saveState();
          B().navigateTo("seminar");
        });
      }
      const nextCls = document.getElementById("bd-next-class");
      if (nextCls) {
        nextCls.addEventListener("click", () => {
          v2.lessons.selectedClass = lesson.classNum + 1;
          v2.lessons.activeModuleIdx = 0;
          v2.lessons.brainDumpMode = false;
          B().saveState();
          renderLearnScreen();
        });
      }
      return;
    }

    // 4B. CHẾ ĐỘ HỌC TỪNG MẨU (5 BƯỚC: a → b → c → d → e)
    const prog = v2.lessons.progress[mod.id] || {
      guess: "",
      confidence: "",
      pretestSubmitted: false,
      recheckPicked: null,
      recheckCorrect: false,
      guessMatch: "", // "right" | "wrong"
      selfExplain: "",
      selfExplainSaved: false,
      cardCreated: false,
      completed: false,
      hypercorrected: false
    };

    const confLabel = { low: "Đoán mò", mid: "Hơi chắc", high: "Chắc chắn" };

    ws.innerHTML = `
      ${headerHtml}
      <div class="card lesson-mod-card">
        <div class="card-head">
          <div>
            <span class="badge badge-gold">Mẩu ${mIdx + 1}/${modCount} • ~${mod.minutes} phút</span>
            ${prog.hypercorrected ? `<span class="badge badge-coral">⚡ Hypercorrection</span>` : ""}
            ${prog.completed ? `<span class="badge badge-green">✓ Đã xong mẩu này</span>` : ""}
            <h2 style="margin-top:6px;">${B().escapeHTML(mod.title)}</h2>
          </div>
          <span class="small-text muted">💡 Mẹo: bôi chọn bất kỳ chữ nào trong bài để Ghi sổ / Tạo thẻ / Đọc to!</span>
        </div>

        <!-- BƯỚC (a): HỎI TRƯỚC + ĐỘ CHẮC -->
        <div class="step-box step-a">
          <div class="step-badge">Bước (a) — HỎI TRƯỚC (Pretesting)</div>
          <p class="step-q"><strong>${B().escapeHTML(mod.pretest.q)}</strong></p>
          <textarea id="mod-guess-ta" class="text-area" rows="2" placeholder="Gõ suy đoán của chị (tiếng Việt hay tiếng Anh đều được — đoán sai vẫn giúp nhớ sâu hơn!)...">${B().escapeHTML(
            prog.guess
          )}</textarea>

          <div style="margin-top:10px;">
            <span class="field-label">Độ chắc chắn của chị với câu đoán này:</span>
            <div class="conf-group">
              <button class="conf-btn ${prog.confidence === "low" ? "active" : ""}" data-conf="low">🤷 Đoán mò</button>
              <button class="conf-btn ${prog.confidence === "mid" ? "active" : ""}" data-conf="mid">🤔 Hơi chắc</button>
              <button class="conf-btn ${prog.confidence === "high" ? "active" : ""}" data-conf="high">💪 Chắc chắn</button>
            </div>
          </div>

          <div style="margin-top:12px;display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
            <button class="btn btn-coral" id="btn-submit-pretest">
              ${prog.pretestSubmitted ? "Cập nhật câu đoán ✓" : "Gửi câu đoán & Mở bài giảng →"}
            </button>
            ${
              !prog.pretestSubmitted && !window.RMAL_CLASS_MODE
                ? `<button class="btn btn-teal btn-sm" id="btn-peek-module" type="button">👁 Mở xem ngay bài giảng &amp; Tiếng Anh B2 (trên lớp)</button>`
                : ""
            }
          </div>
        </div>

        ${
          prog.pretestSubmitted || prog.peeked || window.RMAL_CLASS_MODE
            ? `
          <!-- BƯỚC (b): BÀI GIẢNG NGẮN + CÂU TIẾNG ANH 🔊 + VÍ DỤ LỚP 6 SONG NGỮ + SƠ ĐỒ CSS -->
          <div class="step-box step-b">
            <div class="step-badge">Bước (b) — BÀI GIẢNG CHI TIẾT &amp; CÂU PHÁT BIỂU SONG NGỮ B2</div>
            <p>${mod.lecture.summaryVi}</p>
            ${(((window.LESSON_EN || {})[mod.id]) || {}).summaryEn ? `<div style="color:var(--teal-dark);font-weight:700;margin-top:4px;">🗣️ ${B().escapeHTML((((window.LESSON_EN || {})[mod.id]) || {}).summaryEn)}</div>` : ""}
            <ul class="keypoint-list">
              ${mod.lecture.bulletsVi.map((b, i) => { const en = ((((window.LESSON_EN || {})[mod.id]) || {}).bulletsEn || [])[i]; return `<li>${b}${en ? `<div style="color:var(--teal-dark);font-weight:700;margin-top:4px;">🗣️ ${B().escapeHTML(en)}</div>` : ""}</li>`; }).join("")}
            </ul>

            <div class="key-en-box">
              <div>
                <div class="badge badge-teal" style="margin-bottom:4px;">Câu định nghĩa học thuật cốt lõi</div>
                <p style="font-weight:700;color:var(--teal-dark);margin-bottom:4px;">"${B().escapeHTML(mod.lecture.keyEn)}"</p>
                <small class="muted">${B().escapeHTML(mod.lecture.keyEnVi)}</small>
              </div>
              <button class="btn btn-teal btn-sm" id="mod-speak-en">🔊 Nghe</button>
            </div>

            ${((((window.LESSON_EN || {})[mod.id]) || {}).extra || []).length ? `
            <h4 style="margin:14px 0 6px;">🎙️ Thầy nói thêm trong buổi học (nói được bằng tiếng Anh)</h4>
            <ul class="keypoint-list">${(((window.LESSON_EN || {})[mod.id]) || {}).extra.map((x) => `<li><strong style="color:var(--teal-dark);">🗣️ ${B().escapeHTML(x.en)}</strong><div>${B().escapeHTML(x.vi)}</div><div class="muted small-text">Ví dụ: <em>${B().escapeHTML(x.exEn || "")}</em><br>${B().escapeHTML(x.exVi || "")}</div></li>`).join("")}</ul>` : ""}

            ${window.renderV3ModuleBilingualBox ? window.renderV3ModuleBilingualBox(mod.id) : ""}

            <div class="info-banner info-gold" style="margin-top:12px;">
              <strong>🏫 Liên hệ nhanh lớp 6 / Đề tài của chị </strong> ${mod.lecture.grade6Example}
              ${(((window.LESSON_EN || {})[mod.id]) || {}).grade6En ? `<div style="color:var(--teal-dark);font-weight:700;margin-top:4px;">🗣️ ${B().escapeHTML((((window.LESSON_EN || {})[mod.id]) || {}).grade6En)}</div>` : ""}
            </div>

            ${renderDiagramHTML(mod.lecture.diagram)}
          </div>

          <!-- BƯỚC (c): HỎI LẠI + SO SÁNH VỚI CÂU ĐOÁN + HYPERCORRECTION ⚡ -->
          <div class="step-box step-c">
            <div class="step-badge">Bước (c) — HỎI LẠI &amp; ĐỐI CHIẾU CÂU ĐOÁN</div>

            <div class="compare-guess-box">
              <div class="small-text">
                <strong>Câu chị đoán ở bước (a)</strong>
                <span class="badge badge-gold" style="margin-left:6px;">Độ chắc: ${confLabel[prog.confidence] || "Chưa chọn"}</span>
                <p style="margin:4px 0 6px;"><em>"${B().escapeHTML(prog.guess)}"</em></p>
                <div class="muted"><strong>Ý cốt lõi:</strong> ${B().escapeHTML(mod.pretest.keyHint)}</div>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
                <span class="small-text" style="align-self:center;">So với ý cốt lõi, lúc đoán chị:</span>
                <button class="btn btn-sm ${prog.guessMatch === "right" ? "btn-green" : "btn-outline"}" data-guess-match="right">✓ Đoán trúng hướng</button>
                <button class="btn btn-sm ${prog.guessMatch === "wrong" ? "btn-coral" : "btn-outline"}" data-guess-match="wrong">✕ Đoán nhầm / thiếu</button>
              </div>
            </div>

            <p class="step-q" style="margin-top:14px;"><strong>Kiểm tra lại ngay:</strong> ${B().escapeHTML(mod.recheck.q)}</p>
            <div class="choice-grid">
              ${mod.recheck.options
                .map((opt, i) => {
                  let cls = "";
                  const showAns = (prog.recheckPicked !== null && prog.recheckPicked !== undefined) || window.RMAL_CLASS_MODE;
                  if (showAns) {
                    if (i === mod.recheck.answerIdx) cls = "correct";
                    else if (prog.recheckPicked === i && i !== mod.recheck.answerIdx) cls = "wrong";
                  }
                  return `<button class="choice-btn ${cls}" data-recheck-opt="${i}" ${
                    prog.recheckPicked !== null && prog.recheckPicked !== undefined ? "disabled" : ""
                  }>${B().escapeHTML(opt)}</button>`;
                })
                .join("")}
            </div>

            ${
              (prog.recheckPicked !== null && prog.recheckPicked !== undefined) || window.RMAL_CLASS_MODE
                ? `
                  <div class="info-banner ${prog.recheckCorrect || window.RMAL_CLASS_MODE ? "info-green" : "info-coral"}" style="margin-top:12px;">
                    <strong>${
                      prog.recheckPicked !== null && prog.recheckPicked !== undefined
                        ? prog.recheckCorrect
                          ? "Chính xác! 🎯 (+15 điểm Tự nhớ)"
                          : "Chưa chính xác — xem giải thích:"
                        : "⚡ Đáp án chuẩn (Chế độ Trên Lớp):"
                    }</strong>
                    <p style="margin:4px 0 0;">${B().escapeHTML(mod.recheck.explainVi)}</p>
                  </div>
                  ${
                    prog.hypercorrected
                      ? `<div class="info-banner info-coral"><strong>⚡ Đã đánh dấu Hypercorrection!</strong> Chị từng chọn <em>Chắc chắn</em> nhưng lại sai — app đã đưa câu này vào danh sách <strong>⚡ hỏi lại sớm</strong> (Butterfield &amp; Metcalfe, 2001) để não sửa thật sâu!</div>`
                      : ""
                  }
                  ${
                    prog.recheckPicked !== null && prog.recheckPicked !== undefined
                      ? `<button class="btn btn-ghost btn-sm" id="btn-recheck-retry">Làm lại câu kiểm tra này</button>`
                      : ""
                  }
                `
                : ""
            }
          </div>

          <!-- BƯỚC (d): TỰ GIẢI THÍCH ("VÌ SAO? CHO VÍ DỤ LỚP CỦA CHỊ") -->
          <div class="step-box step-d">
            <div class="step-badge">Bước (d) — TỰ GIẢI THÍCH (Self-Explanation)</div>
            <p class="step-q"><strong>${B().escapeHTML(mod.selfExplainPrompt)}</strong></p>
            <textarea id="mod-selfexp-ta" class="text-area" rows="3" placeholder="Tự giải thích bằng chính lời của chị và lấy ví dụ lớp 6...">${B().escapeHTML(
              prog.selfExplain || ""
            )}</textarea>
            <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px;align-items:center;">
              <button class="btn btn-teal" id="btn-save-selfexp">
                ${prog.selfExplainSaved ? "✓ Đã lưu tự giải thích" : "Lưu tự giải thích (+12 điểm Tự nhớ)"}
              </button>
              <button class="btn btn-outline btn-sm" id="btn-selfexp-to-nb">📓 Chép vào Sổ Cornell</button>
            </div>
          </div>

          <!-- BƯỚC (e): TẠO THẺ TỪ MẨU NÀY -->
          <div class="step-box step-e">
            <div class="step-badge">Bước (e) — TẠO THẺ NHỚ TỪ MẨU NÀY</div>
            <div class="seed-card-preview">
              <div>
                <strong>${B().escapeHTML(mod.cardSeed.term)}</strong> <span class="muted">${B().escapeHTML(mod.cardSeed.ipa)}</span>
                <div>${B().escapeHTML(mod.cardSeed.vi)} — <span class="small-text muted">${B().escapeHTML(mod.cardSeed.explain)}</span></div>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button class="btn ${prog.cardCreated ? "btn-green" : "btn-gold"} btn-sm" id="btn-quick-seed-card">
                  ${prog.cardCreated ? "✓ Đã có trong Thẻ nhớ" : "⚡ Tạo nhanh thẻ này"}
                </button>
                <button class="btn btn-outline btn-sm" id="btn-edit-seed-card">✏️ Tuỳ chỉnh thẻ</button>
              </div>
            </div>
          </div>

          <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:16px;">
            <button class="btn btn-outline" id="btn-mod-prev" ${mIdx === 0 ? "disabled" : ""}>← Mẩu trước</button>
            ${
              mIdx < modCount - 1
                ? `<button class="btn btn-coral" id="btn-mod-next">Sang Mẩu ${mIdx + 2} →</button>`
                : `<button class="btn btn-coral" id="btn-mod-to-dump">🧠 Xong các mẩu — Vào Đổ não cuối bài →</button>`
            }
          </div>
        `
            : `<div class="info-banner info-teal" style="margin-top:12px;">👆 Gõ câu đoán và chọn độ chắc ở Bước (a) rồi bấm <strong>"Gửi câu đoán &amp; Mở bài giảng"</strong> để mở các bước (b) → (e) nhé!</div>`
        }
      </div>
    `;

    bindLearnHeaderButtons(lesson);

    // Helper lưu tiến độ mẩu
    function saveModProg(patch) {
      const cur = Object.assign(
        {
          guess: "",
          confidence: "",
          pretestSubmitted: false,
          recheckPicked: null,
          recheckCorrect: false,
          guessMatch: "",
          selfExplain: "",
          selfExplainSaved: false,
          cardCreated: false,
          completed: false,
          hypercorrected: false
        },
        v2.lessons.progress[mod.id] || {},
        patch
      );
      if (cur.pretestSubmitted && cur.recheckPicked !== null && cur.recheckPicked !== undefined && cur.selfExplainSaved) {
        cur.completed = true;
      }
      v2.lessons.progress[mod.id] = cur;
      B().saveState();
      return cur;
    }

    function flagHypercorrection(cur) {
      if (cur.confidence !== "high") return;
      cur.hypercorrected = true;
      const hId = `hy-${mod.id}`;
      const existing = v2.lessons.hyperQueue.find((h) => h.id === hId);
      if (!existing) {
        v2.lessons.hyperQueue.unshift({
          id: hId,
          classNum: lesson.classNum,
          modId: mod.id,
          q: mod.recheck.q,
          options: mod.recheck.options,
          answerIdx: mod.recheck.answerIdx,
          explainVi: mod.recheck.explainVi,
          guess: cur.guess,
          fixed: false
        });
      } else {
        existing.fixed = false;
        existing.guess = cur.guess;
      }
      v2.lessons.progress[mod.id] = cur;
      B().saveState();
    }

    // Bind Step (a)
    const guessTa = document.getElementById("mod-guess-ta");
    guessTa.addEventListener("input", () => saveModProg({ guess: guessTa.value }));

    ws.querySelectorAll("[data-conf]").forEach((btn) => {
      btn.addEventListener("click", () => {
        saveModProg({ confidence: btn.dataset.conf });
        ws.querySelectorAll("[data-conf]").forEach((b) => b.classList.toggle("active", b.dataset.conf === btn.dataset.conf));
      });
    });

    document.getElementById("btn-submit-pretest").addEventListener("click", () => {
      const cur = v2.lessons.progress[mod.id] || {};
      const g = (guessTa.value || "").trim();
      if (g.length < 3) {
        B().showToast("Thử gõ vài từ suy đoán của chị trước nhé (đoán sai càng nhớ sâu)!");
        return;
      }
      if (!cur.confidence) {
        B().showToast("Chị chọn 1 mức độ chắc (Đoán mò / Hơi chắc / Chắc chắn) nhé!");
        return;
      }
      const firstTime = !cur.pretestSubmitted;
      saveModProg({ guess: g, pretestSubmitted: true });
      if (firstTime) {
        C().awardActiveRecallXP(5, `Đoán trước Mẩu ${mIdx + 1} (Class ${lesson.classNum})`, true);
      }
      renderLearnScreen();
    });

    const peekBtn = document.getElementById("btn-peek-module");
    if (peekBtn) {
      peekBtn.addEventListener("click", () => {
        saveModProg({ peeked: true });
        renderLearnScreen();
      });
    }

    if (!prog.pretestSubmitted && !prog.peeked && !window.RMAL_CLASS_MODE) return;

    // Bind Step (b)
    const speakEn = document.getElementById("mod-speak-en");
    if (speakEn) speakEn.addEventListener("click", () => B().speakText(mod.lecture.keyEn));
    if (window.bindV3BilingualButtons) window.bindV3BilingualButtons(ws);

    // Bind Step (c) — guess comparison & recheck
    ws.querySelectorAll("[data-guess-match]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.dataset.guessMatch;
        const cur = saveModProg({ guessMatch: val });
        if (val === "wrong" && cur.confidence === "high") {
          flagHypercorrection(cur);
          B().showToast("⚡ Ghi nhận Hypercorrection (chắc chắn mà sai) — app sẽ hỏi lại sớm!");
        }
        renderLearnScreen();
      });
    });

    ws.querySelectorAll("[data-recheck-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const picked = Number(btn.dataset.recheckOpt);
        const correct = picked === mod.recheck.answerIdx;
        const cur = saveModProg({ recheckPicked: picked, recheckCorrect: correct });
        if (correct) {
          C().awardActiveRecallXP(15, `Trả lời đúng Mẩu ${mIdx + 1} (Class ${lesson.classNum})`, true);
        } else {
          C().awardActiveRecallXP(0, "Kiểm tra lại chưa đúng", false);
          if (cur.confidence === "high") {
            flagHypercorrection(cur);
          }
        }
        renderLearnScreen();
      });
    });

    const retryRecheck = document.getElementById("btn-recheck-retry");
    if (retryRecheck) {
      retryRecheck.addEventListener("click", () => {
        saveModProg({ recheckPicked: null, recheckCorrect: false });
        renderLearnScreen();
      });
    }

    // Bind Step (d) — Self-explanation
    const seTa = document.getElementById("mod-selfexp-ta");
    if (seTa) seTa.addEventListener("input", () => saveModProg({ selfExplain: seTa.value }));

    const saveSeBtn = document.getElementById("btn-save-selfexp");
    if (saveSeBtn) {
      saveSeBtn.addEventListener("click", () => {
        const txt = (seTa.value || "").trim();
        if (txt.length < 10) {
          B().showToast("Viết ít nhất 1 câu tự giải thích + ví dụ lớp 6 chị nhé!");
          return;
        }
        const cur = v2.lessons.progress[mod.id] || {};
        const firstSave = !cur.selfExplainSaved;
        saveModProg({ selfExplain: txt, selfExplainSaved: true });
        if (firstSave) {
          C().awardActiveRecallXP(12, `Tự giải thích Mẩu ${mIdx + 1} (Class ${lesson.classNum})`, true);
          B().showToast("✓ Đã lưu tự giải thích (+12 điểm Tự nhớ)!");
        } else {
          B().showToast("✓ Đã cập nhật tự giải thích!");
        }
        renderLearnScreen();
      });
    }

    const seToNb = document.getElementById("btn-selfexp-to-nb");
    if (seToNb) {
      seToNb.addEventListener("click", () => {
        const txt = (seTa.value || "").trim() || mod.lecture.keyEn;
        C().addNoteRow(lesson.classNum, mod.title, txt, mod.lecture.grade6Example);
        B().showToast(`Đã lưu vào Sổ Cornell Class ${lesson.classNum}!`);
      });
    }

    // Bind Step (e) — Create card from module
    const quickCard = document.getElementById("btn-quick-seed-card");
    if (quickCard) {
      quickCard.addEventListener("click", () => {
        C().addCustomCard({
          classNum: lesson.classNum,
          term: mod.cardSeed.term,
          ipa: mod.cardSeed.ipa,
          vi: mod.cardSeed.vi,
          explain: mod.cardSeed.explain,
          example: mod.cardSeed.example
        });
        saveModProg({ cardCreated: true });
        B().showToast(`Đã thêm thẻ "${mod.cardSeed.term}" vào lịch ôn giãn cách!`);
        renderLearnScreen();
      });
    }
    const editSeed = document.getElementById("btn-edit-seed-card");
    if (editSeed) {
      editSeed.addEventListener("click", () => {
        C().openCreateCardModal({
          mode: "manual",
          classNum: lesson.classNum,
          term: mod.cardSeed.term,
          ipa: mod.cardSeed.ipa,
          vi: mod.cardSeed.vi,
          explain: mod.cardSeed.explain,
          example: mod.cardSeed.example
        });
        saveModProg({ cardCreated: true });
      });
    }

    // Next / Prev module
    const prevBtn = document.getElementById("btn-mod-prev");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        B().stopSpeaking();
        v2.lessons.activeModuleIdx = Math.max(0, mIdx - 1);
        B().saveState();
        renderLearnScreen();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
    const nextBtn = document.getElementById("btn-mod-next");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        B().stopSpeaking();
        v2.lessons.activeModuleIdx = Math.min(modCount - 1, mIdx + 1);
        B().saveState();
        renderLearnScreen();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
    const toDump = document.getElementById("btn-mod-to-dump");
    if (toDump) {
      toDump.addEventListener("click", () => {
        B().stopSpeaking();
        v2.lessons.brainDumpMode = true;
        B().saveState();
        renderLearnScreen();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  function bindLearnHeaderButtons(lesson) {
    const v2 = C().ensureV2();
    const ws = document.getElementById("learn-workspace");
    if (!ws) return;
    ws.querySelectorAll("[data-mod-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        B().stopSpeaking();
        v2.lessons.activeModuleIdx = Number(btn.dataset.modIdx);
        v2.lessons.brainDumpMode = false;
        B().saveState();
        renderLearnScreen();
      });
    });
    const dumpBtn = document.getElementById("btn-enter-braindump");
    if (dumpBtn) {
      dumpBtn.addEventListener("click", () => {
        B().stopSpeaking();
        v2.lessons.brainDumpMode = true;
        B().saveState();
        renderLearnScreen();
      });
    }
    const openNb = document.getElementById("learn-open-nb");
    if (openNb) openNb.addEventListener("click", () => C().openNotebook(lesson.classNum));
    const openCl = document.getElementById("learn-open-claude");
    if (openCl) openCl.addEventListener("click", () => C().openAskClaudeModal());
    const jumpMap = document.getElementById("learn-jump-map");
    if (jumpMap) {
      jumpMap.addEventListener("click", () => {
        B().getState().map.selectedClass = lesson.classNum;
        B().saveState();
        B().navigateTo("map");
      });
    }
  }

  /* ============================================================================
     MÀN HÌNH B: SEMINAR VỚI THẦY CÚ (10 CHỦ ĐỀ, HỘI THOẠI CÓ LƯỢT, VOICE/TEXT)
     ============================================================================ */
  let semListening = false;
  let semRecognition = null;
  let semShowHint = false;

  function checkSeminarKeywords(text, kwDefs) {
    const norm = B().normalizeText(text)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d");
    const matched = [];
    const missing = [];
    (kwDefs || []).forEach((kw) => {
      const hit = kw.terms.some((t) => {
        const nt = B().normalizeText(t)
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/đ/g, "d");
        return norm.includes(nt);
      });
      if (hit) matched.push(kw.label);
      else missing.push(kw.label);
    });
    return { matched, missing };
  }

  function renderSeminarScreen() {
    const v2 = C().ensureV2();
    const ws = document.getElementById("seminar-workspace");
    if (!ws || !window.SEMINAR_DATA) return;

    const topics = SEMINAR_DATA.topics;
    const topic = topics.find((t) => t.id === v2.seminar.topicId) || topics[0];
    if (!v2.seminar.sessions[topic.id]) {
      v2.seminar.sessions[topic.id] = { turnIdx: 0, history: [], finished: false };
    }
    const sess = v2.seminar.sessions[topic.id];
    const currentTurn = topic.turns[sess.turnIdx];

    // Chọn biểu cảm Cú dựa theo trạng thái hội thoại
    let owlImg = "assets/owl-wave.png";
    let owlCaption = "Thầy Cú chào chị! Nghe câu hỏi rồi gõ hoặc bấm micro nói nhé.";
    if (sess.finished) {
      owlImg = "assets/owl-cheer.png";
      owlCaption = "Tuyệt vời! Chị đã đi trọn phiên seminar cùng Thầy Cú 🎉";
    } else if (semListening) {
      owlImg = "assets/owl-listen.png";
      owlCaption = "Thầy Cú đang chăm chú lắng nghe chị nói...";
    } else if (sess.turnIdx >= 1) {
      owlImg = "assets/owl-think.png";
      owlCaption = "Thầy Cú đang hỏi gặng sâu hơn (Why? Example? Limitation?)!";
    }

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

    ws.innerHTML = `
      <div class="card">
        <div class="pill-scroll">
          ${topics
            .map((t) => {
              const done = v2.seminar.completedTopics.includes(t.id);
              return `
                <button class="class-pill ${t.id === topic.id ? "active" : ""}" data-sem-topic="${B().escapeHTML(t.id)}">
                  ${done ? "✓ " : ""}${B().escapeHTML(t.tag)}
                </button>
              `;
            })
            .join("")}
        </div>

        <div class="seminar-stage-head">
          <div class="seminar-owl img-slot" data-fallback="🦉">
            <img src="${owlImg}" alt="Thầy Cú" class="asset-img" />
          </div>
          <div style="flex:1;">
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
              <span class="badge badge-teal">${B().escapeHTML(topic.tag)}</span>
              <span class="badge badge-gold">Lượt ${Math.min(sess.turnIdx + 1, topic.turns.length)}/${topic.turns.length}</span>
            </div>
            <h2 style="margin-top:4px;">${B().escapeHTML(topic.title)}</h2>
            <p class="small-text muted" style="margin:0;">${B().escapeHTML(owlCaption)}</p>
          </div>
          <button class="btn btn-outline btn-sm" id="sem-reset-btn">↺ Tập lại chủ đề này</button>
        </div>

        <div class="info-banner info-teal" style="margin:12px 0;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
          <div><strong>Thực chiến trên lớp:</strong> Không cần gõ hết 3 lượt mới thấy đáp án — bấm nút bên phải để xem ngay đáp án mẫu tiếng Anh B2 hoàn chỉnh!</div>
          <button class="btn btn-teal btn-sm" id="sem-peek-model-btn" type="button">${
            sess.peekModel || window.RMAL_CLASS_MODE ? "Ẩn đáp án mẫu B2" : "👁 Xem ngay Đáp án mẫu B2"
          }</button>
        </div>
        ${
          (sess.peekModel || window.RMAL_CLASS_MODE) && !sess.finished
            ? `
              <div class="info-banner info-green" style="margin:0 0 14px;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                  <strong>⚡ Đáp án mẫu Tiếng Anh B2 hoàn chỉnh (sẵn sàng phát biểu trên lớp):</strong>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;">
                    <button class="btn btn-teal btn-sm" data-v3-speak="${B().escapeHTML(topic.modelAnswerEn)}" type="button">🔊 Nghe mẫu B2</button>
                    <button class="btn btn-coral btn-sm" data-v3-big="${B().escapeHTML(topic.modelAnswerEn)}" type="button">🔍 Chữ to</button>
                    <button class="btn btn-outline btn-sm" data-v3-copy="${B().escapeHTML(topic.modelAnswerEn)}" type="button">📋 Copy</button>
                  </div>
                </div>
                <p style="margin:8px 0 4px;font-weight:600;line-height:1.55;">${B().escapeHTML(topic.modelAnswerEn)}</p>
              </div>
            `
            : ""
        }

        <!-- LỊCH SỬ CHAT -->
        <div class="chat-stream" id="sem-chat-stream">
          ${sess.history
            .map(
              (h) => `
              <div class="chat-bubble chat-owl">
                <div class="chat-who">🦉 Thầy Cú • Lượt ${h.turn + 1}</div>
                <p style="font-weight:600;margin-bottom:4px;">${B().escapeHTML(h.owlEn)}</p>
                <small class="muted">${B().escapeHTML(h.owlVi)}</small>
              </div>
              <div class="chat-bubble chat-user">
                <div class="chat-who">👩‍🏫 Chị Hồng</div>
                <p style="margin:0;">${B().escapeHTML(h.userText)}</p>
              </div>
              <div class="chat-feedback">
                <div><strong>Dò từ khoá nhanh:</strong> Đã chạm <strong>${h.matched.length}/${h.matched.length + h.missing.length}</strong> ý khoá.</div>
                ${
                  h.matched.length
                    ? `<div class="kw-pills">${h.matched.map((m) => `<span class="badge badge-green">✓ ${B().escapeHTML(m)}</span>`).join("")}</div>`
                    : ""
                }
                ${
                  h.missing.length
                    ? `<div class="kw-pills" style="margin-top:4px;">${h.missing.map((m) => `<span class="badge badge-gold">○ Nên bổ sung: ${B().escapeHTML(m)}</span>`).join("")}</div>`
                    : ""
                }
              </div>
            `
            )
            .join("")}

          ${
            !sess.finished && currentTurn
              ? `
                <div class="chat-bubble chat-owl current">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                    <span class="chat-who">🦉 Thầy Cú • Lượt ${sess.turnIdx + 1}/${topic.turns.length}</span>
                    <button class="btn btn-outline btn-sm" id="sem-speak-q">🔊 Nghe thầy hỏi</button>
                  </div>
                  <p style="font-weight:700;font-size:1.05rem;margin:6px 0 4px;">${B().escapeHTML(currentTurn.owlMsgEn)}</p>
                  <small class="muted">${B().escapeHTML(currentTurn.owlMsgVi)}</small>
                  ${
                    semShowHint
                      ? `<div class="info-banner info-gold" style="margin:8px 0 0;">💡 ${B().escapeHTML(currentTurn.probeHint)}</div>`
                      : ""
                  }
                </div>
              `
              : ""
          }
        </div>

        ${
          !sess.finished && currentTurn
            ? `
              <div class="chat-composer">
                <textarea id="sem-input-ta" class="text-area" rows="3" placeholder="Gõ câu trả lời tiếng Anh B2 (hoặc tiếng Việt kèm thuật ngữ) của chị tại đây..."></textarea>
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
                  <button class="btn btn-coral" id="sem-send-btn">Gửi câu trả lời →</button>
                  <button class="btn ${semListening ? "btn-gold" : "btn-teal"}" id="sem-voice-btn">
                    ${semListening ? "⏹ Đang nghe... bấm để dừng" : "🎙️ Nói tiếng Anh (Mic)"}
                  </button>
                  <button class="btn btn-outline btn-sm" id="sem-hint-btn">${semShowHint ? "Ẩn gợi ý" : "💡 Gợi ý ý khoá"}</button>
                </div>
                ${
                  !SpeechRec
                    ? `<p class="small-text muted" style="margin:6px 0 0;">Trình duyệt này chưa bật nhận diện giọng nói (SpeechRecognition) — chị cứ gõ trực tiếp hoặc dùng Phòng Bảo vệ để ghi âm nhé.</p>`
                    : ""
                }
              </div>
            `
            : `
              <div class="info-banner info-green" style="margin-top:14px;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                  <strong>🎓 Đáp án mẫu B2 hoàn chỉnh cho chủ đề này:</strong>
                  <button class="btn btn-teal btn-sm" id="sem-speak-model">🔊 Nghe mẫu B2</button>
                </div>
                <p style="margin:8px 0 6px;font-weight:600;">${B().escapeHTML(topic.modelAnswerEn)}</p>
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
                  <button class="btn btn-outline btn-sm" id="sem-save-nb">📓 Lưu đáp án mẫu vào Sổ Cornell</button>
                  <button class="btn btn-coral btn-sm" id="sem-next-topic">Sang chủ đề tiếp theo →</button>
                </div>
              </div>
            `
        }
      </div>
    `;

    B().initImageFallbacks(ws);

    ws.querySelectorAll("[data-sem-topic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopSemMic();
        B().stopSpeaking();
        v2.seminar.topicId = btn.dataset.semTopic;
        semShowHint = false;
        B().saveState();
        renderSeminarScreen();
      });
    });

    document.getElementById("sem-reset-btn").addEventListener("click", () => {
      stopSemMic();
      v2.seminar.sessions[topic.id] = { turnIdx: 0, history: [], finished: false };
      semShowHint = false;
      B().saveState();
      renderSeminarScreen();
    });

    const semPeekBtn = document.getElementById("sem-peek-model-btn");
    if (semPeekBtn) {
      semPeekBtn.addEventListener("click", () => {
        sess.peekModel = !(sess.peekModel || window.RMAL_CLASS_MODE);
        if (window.RMAL_CLASS_MODE && !sess.peekModel && window.setV3ClassMode) {
          window.setV3ClassMode(false);
        }
        B().saveState();
        renderSeminarScreen();
      });
    }
    if (window.bindV3BilingualButtons) window.bindV3BilingualButtons(ws);

    const speakQ = document.getElementById("sem-speak-q");
    if (speakQ && currentTurn) speakQ.addEventListener("click", () => B().speakText(currentTurn.owlMsgEn));

    const hintBtn = document.getElementById("sem-hint-btn");
    if (hintBtn) {
      hintBtn.addEventListener("click", () => {
        semShowHint = !semShowHint;
        renderSeminarScreen();
      });
    }

    const sendBtn = document.getElementById("sem-send-btn");
    const ta = document.getElementById("sem-input-ta");
    if (sendBtn && ta && currentTurn) {
      sendBtn.addEventListener("click", () => {
        stopSemMic();
        const ans = ta.value.trim();
        if (ans.length < 4) {
          B().showToast("Chị gõ hoặc nói ít nhất vài từ trả lời Thầy Cú nhé!");
          return;
        }
        const check = checkSeminarKeywords(ans, currentTurn.keywords);
        sess.history.push({
          turn: sess.turnIdx,
          owlEn: currentTurn.owlMsgEn,
          owlVi: currentTurn.owlMsgVi,
          userText: ans,
          matched: check.matched,
          missing: check.missing
        });
        C().awardActiveRecallXP(10 + check.matched.length * 3, `Trả lời Seminar (${topic.tag})`, true);

        if (sess.turnIdx + 1 < topic.turns.length) {
          sess.turnIdx += 1;
        } else {
          sess.finished = true;
          if (!v2.seminar.completedTopics.includes(topic.id)) {
            v2.seminar.completedTopics.push(topic.id);
          }
          C().awardActiveRecallXP(20, `Hoàn thành Seminar: ${topic.tag}`, true);
          C().showOwlCheerToast("Xuất sắc! Chị đã hoàn thành trọn buổi Seminar với Thầy Cú!", true);
        }
        semShowHint = false;
        B().saveState();
        renderSeminarScreen();
      });
    }

    const voiceBtn = document.getElementById("sem-voice-btn");
    if (voiceBtn && ta) {
      voiceBtn.addEventListener("click", () => {
        if (!SpeechRec) {
          B().showToast("Trình duyệt không hỗ trợ SpeechRecognition — chị gõ trực tiếp nhé!");
          return;
        }
        if (semListening) {
          stopSemMic();
          renderSeminarScreen();
          return;
        }
        try {
          semRecognition = new SpeechRec();
          semRecognition.lang = "en-GB";
          semRecognition.continuous = false;
          semRecognition.interimResults = false;
          semListening = true;
          renderSeminarScreen();
          const freshTa = document.getElementById("sem-input-ta");
          semRecognition.onresult = (ev) => {
            const said = ev.results && ev.results[0] && ev.results[0][0] ? ev.results[0][0].transcript : "";
            if (said && freshTa) {
              freshTa.value = (freshTa.value ? freshTa.value + " " : "") + said;
            }
          };
          semRecognition.onerror = () => {
            B().showToast("Không nghe rõ từ micro — chị thử lại hoặc gõ trực tiếp nhé.");
          };
          semRecognition.onend = () => {
            semListening = false;
            const curVal = document.getElementById("sem-input-ta") ? document.getElementById("sem-input-ta").value : "";
            renderSeminarScreen();
            const restored = document.getElementById("sem-input-ta");
            if (restored && curVal) restored.value = curVal;
          };
          semRecognition.start();
        } catch (e) {
          semListening = false;
          B().showToast("Không mở được micro trên trình duyệt này.");
        }
      });
    }

    const speakModel = document.getElementById("sem-speak-model");
    if (speakModel) speakModel.addEventListener("click", () => B().speakText(topic.modelAnswerEn));

    const saveNb = document.getElementById("sem-save-nb");
    if (saveNb) {
      saveNb.addEventListener("click", () => {
        C().addNoteRow(topic.classNum, `Seminar: ${topic.title}`, topic.modelAnswerEn, "Dùng luyện nói B2 cho lớp / bảo vệ 27/12");
        B().showToast(`Đã lưu đáp án mẫu vào Sổ Cornell Class ${topic.classNum}!`);
      });
    }

    const nextTopicBtn = document.getElementById("sem-next-topic");
    if (nextTopicBtn) {
      nextTopicBtn.addEventListener("click", () => {
        const idx = topics.findIndex((t) => t.id === topic.id);
        v2.seminar.topicId = topics[(idx + 1) % topics.length].id;
        B().saveState();
        renderSeminarScreen();
      });
    }
  }

  function stopSemMic() {
    semListening = false;
    if (semRecognition) {
      try {
        semRecognition.stop();
      } catch (e) {
        // ignore
      }
      semRecognition = null;
    }
  }

  /* ============================================================================
     MÀN HÌNH C: TỰ ĐẶT CÂU HỎI & DÁN BẢN GHI (OFFLINE)
     ============================================================================ */
  let qPracticePool = [];
  let qPracticeIdx = 0;
  let qPracticeRevealed = false;
  let qPracticeActive = false;

  let trAnalysisResult = null; // { highlightedHTML, matchedCards, clozeItems, suggestions }
  let trClozeAnswers = {};

  function renderStudioScreen() {
    const v2 = C().ensureV2();
    document.querySelectorAll("#studio-tabs .tab-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.studioTab === v2.studioTab);
    });
    const ws = document.getElementById("studio-workspace");
    if (!ws) return;

    if (v2.studioTab === "transcript") {
      renderTranscriptTab(ws);
    } else {
      renderSelfQuestionTab(ws);
    }
  }

  function buildInterleavedQuestionPool() {
    const v2 = C().ensureV2();
    const mine = v2.userQuestions.map((u) => Object.assign({ isMine: true }, u));
    const built = (SEMINAR_DATA.builtInQuestions || []).map((b) => Object.assign({ isMine: false }, b));
    // Trộn xen kẽ câu của chị và câu có sẵn!
    const out = [];
    const maxLen = Math.max(mine.length, built.length);
    for (let i = 0; i < maxLen; i++) {
      if (mine[i]) out.push(mine[i]);
      if (built[i]) out.push(built[i]);
    }
    qPracticePool = out;
    qPracticeIdx = 0;
    qPracticeRevealed = false;
  }

  function renderSelfQuestionTab(ws) {
    const v2 = C().ensureV2();
    const frames = SEMINAR_DATA.questionFrames || [];
    const myQs = v2.userQuestions;

    if (qPracticeActive) {
      if (!qPracticePool.length) buildInterleavedQuestionPool();
      const item = qPracticePool[qPracticeIdx % qPracticePool.length];
      ws.innerHTML = `
        <div class="card">
          <div class="card-head">
            <div>
              <span class="badge ${item.isMine ? "badge-coral" : "badge-teal"}">
                ${item.isMine ? "⭐ Câu chị tự đặt" : "📚 Ngân hàng RMAL"} • Class ${item.classNum}
              </span>
              <span class="badge badge-gold">Câu ${(qPracticeIdx % qPracticePool.length) + 1}/${qPracticePool.length} (Trộn xen kẽ)</span>
            </div>
            <button class="btn btn-outline btn-sm" id="qp-exit">← Về danh sách câu hỏi</button>
          </div>

          <div class="scenario-box" style="margin-top:10px;">
            <div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start;">
              <strong style="font-size:1.08rem;">${B().escapeHTML(item.q)}</strong>
              <button class="speak-mini" id="qp-speak" title="Đọc câu hỏi">🔊</button>
            </div>
          </div>

          <textarea id="qp-user-ans" class="text-area" rows="3" placeholder="Tự nhẩm hoặc gõ ý trả lời trước khi mở đáp án..."></textarea>

          ${
            !qPracticeRevealed
              ? `<button class="btn btn-coral" id="qp-reveal" style="margin-top:10px;">Mở đáp án / ghi chú</button>`
              : `
                <div class="info-banner info-teal" style="margin-top:12px;">
                  <strong>Đáp án / Ý chính:</strong>
                  <p style="margin:6px 0 0;">${B().escapeHTML(item.a || "(Chị chưa ghi đáp án — hãy tự chấm dựa trên bài học nhé!)")}</p>
                </div>
                <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px;">
                  <button class="btn btn-outline" id="qp-rate-weak">🔁 Chưa vững — hỏi lại sớm</button>
                  <button class="btn btn-green" id="qp-rate-strong">✓ Đã nhớ chắc (+10 điểm Tự nhớ)</button>
                </div>
              `
          }
        </div>
      `;
      document.getElementById("qp-exit").addEventListener("click", () => {
        qPracticeActive = false;
        renderStudioScreen();
      });
      document.getElementById("qp-speak").addEventListener("click", () => B().speakText(item.q));
      const rev = document.getElementById("qp-reveal");
      if (rev) {
        rev.addEventListener("click", () => {
          qPracticeRevealed = true;
          renderStudioScreen();
        });
      }
      const weak = document.getElementById("qp-rate-weak");
      if (weak) {
        weak.addEventListener("click", () => {
          if (item.isMine) {
            const found = v2.userQuestions.find((x) => x.id === item.id);
            if (found) {
              found.status = "weak";
              found.reviews = (found.reviews || 0) + 1;
            }
          }
          // Đẩy quay lại sau 2 câu để hỏi lại sớm
          qPracticePool.splice(Math.min(qPracticePool.length, qPracticeIdx + 3), 0, item);
          qPracticeIdx += 1;
          qPracticeRevealed = false;
          C().awardActiveRecallXP(0, "Cần ôn lại câu tự hỏi", false);
          B().saveState();
          B().showToast("Đã xếp câu này quay lại sớm!");
          renderStudioScreen();
        });
      }
      const strong = document.getElementById("qp-rate-strong");
      if (strong) {
        strong.addEventListener("click", () => {
          if (item.isMine) {
            const found = v2.userQuestions.find((x) => x.id === item.id);
            if (found) {
              found.status = "strong";
              found.reviews = (found.reviews || 0) + 1;
            }
          }
          qPracticeIdx += 1;
          qPracticeRevealed = false;
          C().awardActiveRecallXP(10, "Tự trả lời câu hỏi xen kẽ", true);
          B().saveState();
          renderStudioScreen();
        });
      }
      return;
    }

    const classOpts = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
      .map((n) => `<option value="${n}" ${n === (v2.lessons.selectedClass || 9) ? "selected" : ""}>Class ${n}</option>`)
      .join("");

    ws.innerHTML = `
      <div class="card">
        <div class="card-head">
          <div>
            <h2>Tự đặt câu hỏi cho chính mình</h2>
            <p class="muted small-text">Câu hỏi của chị sẽ vào ngân hàng và được <strong>hỏi lại xen kẽ</strong> với 12 câu RMAL có sẵn!</p>
          </div>
          <button class="btn btn-coral" id="btn-start-q-practice">▶ Luyện hỏi lại (${myQs.length} câu chị + ${(SEMINAR_DATA.builtInQuestions || []).length} câu mẫu)</button>
        </div>

        <p class="field-label">Chọn nhanh 1 khung câu hỏi gợi ý:</p>
        <div class="frame-chips">
          ${frames
            .map(
              (f, i) => `
              <button class="frame-chip" data-frame-idx="${i}" title="${B().escapeHTML(f.tip)}">
                <strong>${B().escapeHTML(f.label)}</strong>
              </button>
            `
            )
            .join("")}
        </div>

        <div style="display:flex;flex-direction:column;gap:10px;margin-top:12px;">
          <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
            <label class="field-label" for="uq-class-sel" style="margin:0;">Thuộc Class:</label>
            <select id="uq-class-sel" class="select-input">${classOpts}</select>
          </div>
          <input id="uq-q-input" class="text-input" placeholder="Gõ câu hỏi chị muốn tự kiểm tra (VD: How is Action Research different from my Quasi-experiment?)..." />
          <textarea id="uq-a-input" class="text-area" rows="2" placeholder="Ghi nhanh ý đáp án chính để đối chiếu khi được hỏi lại..."></textarea>
          <button class="btn btn-teal" id="uq-add-btn">➕ Lưu câu hỏi vào ngân hàng (+5 điểm Tự nhớ)</button>
        </div>
      </div>

      <div class="card">
        <h3>Ngân hàng câu hỏi của chị (${myQs.length} câu)</h3>
        ${
          !myQs.length
            ? `<p class="muted small-text">Chưa có câu nào. Thử chọn 1 khung phía trên (VD: "How is X different from Y?") hoặc bôi chọn chữ trong bài → "❓ Hỏi lại tôi sau"!</p>`
            : `
              <div style="display:flex;flex-direction:column;gap:10px;">
                ${myQs
                  .map(
                    (item) => `
                    <div class="term-chip">
                      <div style="flex:1;">
                        <span class="badge badge-teal">Class ${item.classNum}</span>
                        <span class="badge ${item.status === "strong" ? "badge-green" : "badge-gold"}">${
                      item.status === "strong" ? "Đã vững ✓" : "Cần hỏi lại"
                    }</span>
                        <strong style="margin-top:4px;">${B().escapeHTML(item.q)}</strong>
                        <small>${B().escapeHTML(item.a || "(Chưa ghi đáp án)")}</small>
                      </div>
                      <div style="display:flex;gap:6px;">
                        <button class="speak-mini" data-uq-speak="${B().escapeHTML(item.q)}" title="Đọc to">🔊</button>
                        <button class="btn btn-ghost-danger btn-sm" data-uq-del="${B().escapeHTML(item.id)}" title="Xoá">🗑</button>
                      </div>
                    </div>
                  `
                  )
                  .join("")}
              </div>
            `
        }
      </div>
    `;

    ws.querySelectorAll("[data-frame-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const f = frames[Number(btn.dataset.frameIdx)];
        const inp = document.getElementById("uq-q-input");
        if (inp && f) {
          inp.value = f.template;
          inp.focus();
        }
      });
    });

    document.getElementById("uq-add-btn").addEventListener("click", () => {
      const q = document.getElementById("uq-q-input").value.trim();
      const a = document.getElementById("uq-a-input").value.trim();
      const cls = Number(document.getElementById("uq-class-sel").value);
      if (q.length < 5) {
        B().showToast("Chị nhập câu hỏi rõ ràng trước khi lưu nhé!");
        return;
      }
      v2.userQuestions.unshift({
        id: "uq-" + Date.now(),
        classNum: cls,
        q,
        a,
        status: "review",
        reviews: 0,
        createdAt: B().todayISO()
      });
      B().saveState();
      C().awardActiveRecallXP(5, `Tự đặt câu hỏi Class ${cls}`, true);
      B().showToast("Đã thêm câu hỏi vào ngân hàng!");
      renderStudioScreen();
    });

    document.getElementById("btn-start-q-practice").addEventListener("click", () => {
      buildInterleavedQuestionPool();
      qPracticeActive = true;
      renderStudioScreen();
    });

    ws.querySelectorAll("[data-uq-speak]").forEach((b) => {
      b.addEventListener("click", () => B().speakText(b.dataset.uqSpeak));
    });
    ws.querySelectorAll("[data-uq-del]").forEach((b) => {
      b.addEventListener("click", () => {
        v2.userQuestions = v2.userQuestions.filter((x) => x.id !== b.dataset.uqDel);
        B().saveState();
        renderStudioScreen();
      });
    });
  }

  /* ---- TAB B: DÁN BẢN GHI OTTER / SLIDE (OFFLINE) ---- */
  function analyzeTranscriptOffline(rawText) {
    const allCards = B().getAllFlashcards();
    // Xây danh sách thuật ngữ đã biết sắp xếp dài nhất trước để khớp chính xác cụm từ
    const termEntries = [];
    allCards.forEach((c) => {
      // Tách nếu term có dạng "a vs. b" hoặc "a (b)"
      const base = c.term.replace(/\([^)]*\)/g, "").trim();
      const variants = [c.term.trim(), base];
      if (/vs\./i.test(base)) {
        base.split(/vs\./i).forEach((p) => variants.push(p.trim()));
      }
      variants.forEach((v) => {
        const clean = v.replace(/[.,;:?!]+$/, "").trim();
        if (clean.length >= 3 && !/^[a-z]{1,2}$/i.test(clean)) {
          termEntries.push({ key: clean, card: c });
        }
      });
    });
    // Loại trùng theo lowercase, ưu tiên chuỗi dài trước
    const seenKeys = new Set();
    const uniqueEntries = termEntries
      .sort((a, b) => b.key.length - a.key.length)
      .filter((e) => {
        const k = e.key.toLowerCase();
        if (seenKeys.has(k)) return false;
        seenKeys.add(k);
        return true;
      });

    // Tìm các thuật ngữ xuất hiện trong đoạn văn
    const lowerRaw = rawText.toLowerCase();
    const matchedEntries = uniqueEntries.filter((e) => {
      const esc = e.key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const re = new RegExp(`\\b${esc}\\b`, "i");
      return re.test(lowerRaw);
    });

    // Tô sáng trong văn bản (tránh lồng HTML bằng placeholder token)
    let work = B().escapeHTML(rawText);
    const tokens = [];
    const matchedCardsMap = new Map();
    matchedEntries.forEach((e) => {
      const esc = B().escapeHTML(e.key).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const re = new RegExp(`\\b(${esc})\\b`, "gi");
      if (re.test(work)) {
        matchedCardsMap.set(e.card.id, e.card);
        work = work.replace(re, (m) => {
          const idx = tokens.length;
          tokens.push(
            `<button type="button" class="tr-term-hl" data-tr-card="${B().escapeHTML(e.card.id)}" title="${B().escapeHTML(
              e.card.vi
            )}">${m}</button>`
          );
          return `@@TRTOK_${idx}@@`;
        });
      }
    });
    tokens.forEach((html, idx) => {
      work = work.replace(`@@TRTOK_${idx}@@`, html);
    });

    // Tạo Quiz đục lỗ tự động từ chính các câu trong bản ghi!
    const sentences = rawText
      .replace(/\s+/g, " ")
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter((s) => s.length >= 25);

    const clozeItems = [];
    const usedAnswers = new Set();
    sentences.forEach((sent, sIdx) => {
      if (clozeItems.length >= 6) return;
      // Tìm 1 thuật ngữ đã nhận diện trong câu này
      const hit = matchedEntries.find((e) => {
        if (usedAnswers.has(e.key.toLowerCase())) return false;
        const esc = e.key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        return new RegExp(`\\b${esc}\\b`, "i").test(sent);
      });
      if (hit) {
        usedAnswers.add(hit.key.toLowerCase());
        const esc = hit.key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const blanked = sent.replace(new RegExp(`\\b${esc}\\b`, "i"), "________");
        // Tạo 3 phương án nhiễu từ thẻ khác
        const distractors = allCards
          .filter((c) => c.id !== hit.card.id && c.term.length <= 36)
          .sort(() => Math.random() - 0.5)
          .slice(0, 3)
          .map((c) => c.term);
        const options = [hit.key].concat(distractors).sort(() => Math.random() - 0.5);
        clozeItems.push({
          id: `trc-${sIdx}`,
          blanked,
          answer: hit.key,
          hintVi: hit.card.vi,
          options
        });
      } else {
        // Fallback: chọn 1 từ học thuật dài >= 7 chữ trong câu nếu chưa có thuật ngữ khớp
        const words = sent.match(/\b[A-Za-z]{7,}\b/g) || [];
        const pick = words.find((w) => !usedAnswers.has(w.toLowerCase()));
        if (pick) {
          usedAnswers.add(pick.toLowerCase());
          const blanked = sent.replace(new RegExp(`\\b${pick}\\b`), "________");
          clozeItems.push({
            id: `trc-${sIdx}`,
            blanked,
            answer: pick,
            hintVi: "Từ học thuật trong đoạn bản ghi chị vừa dán",
            options: null // tự gõ
          });
        }
      }
    });

    // Gợi ý thẻ mới: (a) thuật ngữ học thuật dài chưa có trong deck, (b) thuật ngữ khớp nhưng chưa nhớ chắc
    const stopSet = new Set([
      "however", "therefore", "although", "because", "between", "through", "another", "different", "important",
      "students", "teachers", "research", "studies", "example", "examples", "various", "specific", "general",
      "without", "within", "including", "provide", "provides", "explain", "explains", "using", "based"
    ]);
    const rawWords = rawText.match(/\b[A-Za-z][a-zA-Z-]{6,}\b/g) || [];
    const freq = {};
    rawWords.forEach((w) => {
      const lw = w.toLowerCase();
      if (stopSet.has(lw) || seenKeys.has(lw)) return;
      freq[lw] = (freq[lw] || 0) + 1;
    });
    const newCandidates = Object.keys(freq)
      .sort((a, b) => freq[b] - freq[a])
      .slice(0, 6)
      .map((w) => ({ term: w, count: freq[w], isNew: true }));

    const matchedCards = Array.from(matchedCardsMap.values());
    return {
      highlightedHTML: work.replace(/\n/g, "<br/>"),
      matchedCards,
      clozeItems,
      newCandidates
    };
  }

  function renderTranscriptTab(ws) {
    const v2 = C().ensureV2();
    const samples = SEMINAR_DATA.sampleTranscripts || [];

    ws.innerHTML = `
      <div class="card">
        <h2>Dán bản ghi Otter / nội dung Slide (100% Offline)</h2>
        <p class="muted small-text">Dán chữ tiếng Anh từ Otter hoặc slide giảng viên vào đây → app tự <strong>nhận &amp; tô sáng thuật ngữ RMAL</strong>, <strong>tạo quiz đục lỗ</strong> từ chính đoạn đó và <strong>gợi ý thẻ nhớ</strong>!</p>

        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
          <span class="small-text muted" style="align-self:center;">Thử nhanh đoạn mẫu:</span>
          ${samples
            .map(
              (s) => `<button class="btn btn-outline btn-sm" data-tr-sample="${B().escapeHTML(s.id)}">${B().escapeHTML(s.label)}</button>`
            )
            .join("")}
        </div>

        <textarea id="tr-input-ta" class="text-area" rows="6" placeholder="Dán đoạn transcript Otter hoặc nội dung slide tiếng Anh tại đây...">${B().escapeHTML(
          v2.transcriptDraft || ""
        )}</textarea>

        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px;">
          <button class="btn btn-coral" id="tr-analyze-btn">🔍 Phân tích &amp; Tạo Quiz đục lỗ</button>
          <button class="btn btn-outline btn-sm" id="tr-speak-all">🔊 Đọc đoạn này</button>
          <button class="btn btn-ghost btn-sm" id="tr-clear-btn">Xoá</button>
        </div>
      </div>

      ${
        trAnalysisResult
          ? `
            <!-- 1. TÔ SÁNG THUẬT NGỮ -->
            <div class="card">
              <div class="card-head">
                <div>
                  <h3>1. Thuật ngữ đã nhận diện (${trAnalysisResult.matchedCards.length} thuật ngữ RMAL)</h3>
                  <p class="muted small-text">Chạm vào bất kỳ từ được tô sáng màu vàng/xanh để xem nghĩa tiếng Việt &amp; nghe phát âm!</p>
                </div>
              </div>
              <div class="scenario-box tr-hl-box">${trAnalysisResult.highlightedHTML}</div>
              <div id="tr-term-inspector" class="info-banner info-teal hidden" style="margin-top:10px;"></div>
            </div>

            <!-- 2. QUIZ ĐỤC LỖ TỪ CHÍNH ĐOẠN NÀY -->
            <div class="card">
              <h3>2. Quiz đục lỗ từ chính bản ghi (${trAnalysisResult.clozeItems.length} câu)</h3>
              ${
                !trAnalysisResult.clozeItems.length
                  ? `<p class="muted small-text">Đoạn văn quá ngắn (cần câu từ 25 ký tự trở lên) để tạo câu đục lỗ.</p>`
                  : `
                    <div style="display:flex;flex-direction:column;gap:12px;">
                      ${trAnalysisResult.clozeItems
                        .map((ci, idx) => {
                          const ansState = trClozeAnswers[ci.id];
                          return `
                            <div class="predict-box">
                              <div class="badge badge-teal">Câu ${idx + 1}</div>
                              <p style="margin:6px 0;"><strong>${B().escapeHTML(ci.blanked)}</strong></p>
                              <small class="muted">Gợi ý: ${B().escapeHTML(ci.hintVi)}</small>
                              ${
                                ci.options
                                  ? `
                                    <div class="choice-grid" style="margin-top:8px;">
                                      ${ci.options
                                        .map((opt) => {
                                          let cls = "";
                                          if (ansState) {
                                            if (opt.toLowerCase() === ci.answer.toLowerCase()) cls = "correct";
                                            else if (opt === ansState.picked && !ansState.correct) cls = "wrong";
                                          }
                                          return `<button class="choice-btn ${cls}" data-trc-id="${ci.id}" data-trc-opt="${B().escapeHTML(
                                            opt
                                          )}" ${ansState ? "disabled" : ""}>${B().escapeHTML(opt)}</button>`;
                                        })
                                        .join("")}
                                    </div>
                                  `
                                  : `
                                    <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;">
                                      <input class="text-input" style="max-width:260px;" id="trc-inp-${ci.id}" placeholder="Gõ từ còn thiếu..." ${
                                        ansState ? "disabled" : ""
                                      } value="${ansState ? B().escapeHTML(ansState.picked) : ""}" />
                                      <button class="btn btn-teal btn-sm" data-trc-check="${ci.id}" ${ansState ? "disabled" : ""}>Kiểm tra</button>
                                    </div>
                                  `
                              }
                              ${
                                ansState
                                  ? `<div class="small-text" style="margin-top:6px;color:${ansState.correct ? "var(--green)" : "var(--coral-dark)"};"><strong>${
                                      ansState.correct ? "✓ Chính xác! (+8 điểm Tự nhớ)" : `✕ Đáp án: ${B().escapeHTML(ci.answer)}`
                                    }</strong></div>`
                                  : ""
                              }
                            </div>
                          `;
                        })
                        .join("")}
                    </div>
                  `
              }
            </div>

            <!-- 3. GỢI Ý THẺ NHỚ -->
            <div class="card">
              <h3>3. Gợi ý tạo thẻ nhớ từ bản ghi</h3>
              <div style="display:flex;flex-direction:column;gap:8px;">
                ${trAnalysisResult.matchedCards
                  .slice(0, 6)
                  .map(
                    (c) => `
                    <div class="term-chip">
                      <div>
                        <span class="badge badge-teal">Đã có trong kho • C${c.classNum}</span>
                        <strong>${B().escapeHTML(c.term)}</strong>
                        <small>${B().escapeHTML(c.vi)}</small>
                      </div>
                      <button class="btn btn-outline btn-sm" data-tr-mkcloze="${B().escapeHTML(c.id)}">🔲 Tạo thẻ đục lỗ</button>
                    </div>
                  `
                  )
                  .join("")}
                ${trAnalysisResult.newCandidates
                  .map(
                    (nc) => `
                    <div class="term-chip">
                      <div>
                        <span class="badge badge-gold">Từ học thuật mới (×${nc.count})</span>
                        <strong>${B().escapeHTML(nc.term)}</strong>
                        <small>Chưa có trong bộ thẻ của chị</small>
                      </div>
                      <button class="btn btn-coral btn-sm" data-tr-addnew="${B().escapeHTML(nc.term)}">➕ Tạo thẻ mới</button>
                    </div>
                  `
                  )
                  .join("")}
              </div>
            </div>
          `
          : ""
      }
    `;

    const ta = document.getElementById("tr-input-ta");
    ta.addEventListener("input", () => {
      v2.transcriptDraft = ta.value;
      B().saveState();
    });

    ws.querySelectorAll("[data-tr-sample]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = samples.find((s) => s.id === btn.dataset.trSample);
        if (!found) return;
        v2.transcriptDraft = found.text;
        B().saveState();
        trAnalysisResult = analyzeTranscriptOffline(found.text);
        trClozeAnswers = {};
        renderStudioScreen();
      });
    });

    document.getElementById("tr-analyze-btn").addEventListener("click", () => {
      const txt = ta.value.trim();
      if (txt.length < 15) {
        B().showToast("Hãy dán ít nhất một câu tiếng Anh vào ô trên trước nhé!");
        return;
      }
      trAnalysisResult = analyzeTranscriptOffline(txt);
      trClozeAnswers = {};
      renderStudioScreen();
    });

    document.getElementById("tr-speak-all").addEventListener("click", () => {
      const txt = ta.value.trim();
      if (txt) B().speakText(txt.slice(0, 600));
    });

    document.getElementById("tr-clear-btn").addEventListener("click", () => {
      v2.transcriptDraft = "";
      trAnalysisResult = null;
      trClozeAnswers = {};
      B().saveState();
      renderStudioScreen();
    });

    // Click highlighted term
    ws.querySelectorAll("[data-tr-card]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = B().getAllFlashcards().find((c) => c.id === btn.dataset.trCard);
        const insp = document.getElementById("tr-term-inspector");
        if (!card || !insp) return;
        insp.classList.remove("hidden");
        insp.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <div>
              <strong>${B().escapeHTML(card.term)}</strong> <span class="muted">${B().escapeHTML(card.ipa || "")}</span>
              <div><strong>${B().escapeHTML(card.vi)}</strong> — ${B().escapeHTML(card.explain)}</div>
              <small class="muted">Ví dụ: ${B().escapeHTML(card.example)}</small>
            </div>
            <button class="btn btn-teal btn-sm" id="tr-insp-speak">🔊 Đọc</button>
          </div>
        `;
        document.getElementById("tr-insp-speak").addEventListener("click", () => B().speakText(card.term));
      });
    });

    // Cloze quiz choices
    ws.querySelectorAll("[data-trc-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.trcId;
        const picked = btn.dataset.trcOpt;
        const ci = trAnalysisResult.clozeItems.find((x) => x.id === id);
        if (!ci) return;
        const correct = picked.toLowerCase() === ci.answer.toLowerCase();
        trClozeAnswers[id] = { picked, correct };
        C().awardActiveRecallXP(correct ? 8 : 0, "Quiz đục lỗ từ bản ghi", correct);
        renderStudioScreen();
      });
    });

    ws.querySelectorAll("[data-trc-check]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.trcCheck;
        const inp = document.getElementById(`trc-inp-${id}`);
        const ci = trAnalysisResult.clozeItems.find((x) => x.id === id);
        if (!ci || !inp) return;
        const picked = inp.value.trim();
        const correct = B().normalizeText(picked) === B().normalizeText(ci.answer);
        trClozeAnswers[id] = { picked, correct };
        C().awardActiveRecallXP(correct ? 8 : 0, "Quiz đục lỗ từ bản ghi", correct);
        renderStudioScreen();
      });
    });

    // Create suggested cards
    ws.querySelectorAll("[data-tr-mkcloze]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = B().getAllFlashcards().find((c) => c.id === btn.dataset.trMkcloze);
        if (!card) return;
        C().openCreateCardModal({
          mode: "cloze",
          classNum: card.classNum,
          term: card.term,
          vi: card.vi,
          clozeSentence: `In RMAL, {{${card.term}}} refers to ${card.vi}.`,
          example: card.example
        });
      });
    });
    ws.querySelectorAll("[data-tr-addnew]").forEach((btn) => {
      btn.addEventListener("click", () => {
        C().openCreateCardModal({
          mode: "manual",
          classNum: C().getActiveClassNum(),
          term: btn.dataset.trAddnew
        });
      });
    });
  }

  /* ============================================================================
     MÀN HÌNH D: LEO ĐỈNH LANGBIANG + TRẬN TRÙM INTERLEAVING
     ============================================================================ */
  let bossState = null;

  function buildBossInterleavingDeck() {
    const v2 = C().ensureV2();
    const pool = [];

    // 1. Ưu tiên đưa câu Hypercorrection ⚡ chưa sửa vào đầu!
    v2.lessons.hyperQueue
      .filter((h) => !h.fixed)
      .slice(0, 2)
      .forEach((h) => {
        pool.push({
          tag: `⚡ Hypercorrection • Class ${h.classNum}`,
          q: h.q,
          options: h.options,
          answerIdx: h.answerIdx,
          explain: h.explainVi,
          hyperId: h.id
        });
      });

    // 2. Lấy câu phân biệt thiết kế (Interleaving — Brunmair & Richter 2019!) từ Thám tử
    if (window.DATA && DATA.detective) {
      const labels = DATA.detective.designLabels || {};
      const detPick = DATA.detective.cases.slice().sort(() => Math.random() - 0.5).slice(0, 3);
      detPick.forEach((c) => {
        const opts = c.options.map((k) => labels[k] || k);
        const ansIdx = c.options.indexOf(c.answer);
        pool.push({
          tag: `🔍 Phân biệt Design • ${c.grade}`,
          q: c.scenario,
          options: opts,
          answerIdx: ansIdx >= 0 ? ansIdx : 0,
          explain: c.whyCorrect
        });
      });

      const ocPick = DATA.detective.overclaims.slice().sort(() => Math.random() - 0.5).slice(0, 2);
      ocPick.forEach((oc) => {
        pool.push({
          tag: "⚠ Bắt lỗi nói quá (Overclaim)",
          q: `Soi câu kết luận: "${oc.claimEn}" (${oc.claimVi})`,
          options: oc.options,
          answerIdx: oc.answer,
          explain: oc.explain
        });
      });
    }

    // 3. Lấy câu trộn liên bài từ SEMINAR_DATA.bossExtraQuestions & các bài học
    const extras = (SEMINAR_DATA.bossExtraQuestions || []).slice().sort(() => Math.random() - 0.5);
    extras.forEach((ex) => {
      if (pool.length < 10) {
        pool.push({
          tag: ex.tag,
          q: ex.q,
          options: ex.options,
          answerIdx: ex.answerIdx,
          explain: ex.explain
        });
      }
    });

    return pool.slice(0, 10).sort(() => Math.random() - 0.5);
  }

  function startBossBattle() {
    bossState = {
      deck: buildBossInterleavingDeck(),
      idx: 0,
      right: 0,
      picked: null,
      finished: false
    };
    renderClimbScreen();
  }

  function renderClimbScreen() {
    const v2 = C().ensureV2();
    const ws = document.getElementById("climb-workspace");
    if (!ws || !window.SEMINAR_DATA) return;

    // Nếu đang trong Trận Trùm
    if (bossState) {
      const bs = bossState;
      if (bs.finished) {
        const pct = Math.round((bs.right / bs.deck.length) * 100);
        const won = pct >= 70;
        ws.innerHTML = `
          <div class="card" style="text-align:center;padding:28px;">
            <div class="img-slot" data-fallback="🦉" style="width:120px;height:120px;margin:0 auto 10px;">
              <img src="${won ? "assets/owl-cheer.png" : "assets/owl-think.png"}" alt="Thầy Cú" class="asset-img" />
            </div>
            <span class="badge ${won ? "badge-green" : "badge-gold"}">${won ? "🏆 CHIẾN THẮNG TRẬN TRÙM!" : "💪 SUÝT HẠ ĐƯỢC RỒI!"}</span>
            <h2 style="margin-top:8px;">Chị đúng ${bs.right}/${bs.deck.length} câu (${pct}%)</h2>
            <p class="muted">${
              won
                ? "Phản xạ phân biệt liên bài (Interleaving) của chị quá sắc bén! Đã cộng +40 điểm leo đỉnh Langbiang!"
                : "Đạt từ 70% trở lên để hạ Trận Trùm nhé — mỗi lần trộn đề là một lần não phân biệt thiết kế rõ hơn!"
            }</p>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:14px;">
              <button class="btn btn-coral" id="boss-again">⚔️ Đấu ván trộn đề mới</button>
              <button class="btn btn-teal" id="boss-back">🏔️ Quay lại Bản đồ Langbiang</button>
            </div>
          </div>
        `;
        B().initImageFallbacks(ws);
        document.getElementById("boss-again").addEventListener("click", startBossBattle);
        document.getElementById("boss-back").addEventListener("click", () => {
          bossState = null;
          renderClimbScreen();
        });
        return;
      }

      const q = bs.deck[bs.idx];
      const bossHp = Math.max(0, 100 - Math.round((bs.right / bs.deck.length) * 100));
      ws.innerHTML = `
        <div class="card">
          <div class="card-head">
            <div>
              <span class="badge badge-coral">⚔️ TRẬN TRÙM INTERLEAVING (Brunmair &amp; Richter, 2019)</span>
              <h2 style="margin-top:6px;">Câu ${bs.idx + 1}/${bs.deck.length} • ${B().escapeHTML(q.tag)}</h2>
            </div>
            <button class="btn btn-outline btn-sm" id="boss-quit">Thoát trận</button>
          </div>

          <div style="display:flex;align-items:center;gap:12px;margin:8px 0 14px;">
            <span class="small-text"><strong>HP Trùm Rối Loạn Khái Niệm:</strong> ${bossHp}%</span>
            <div class="progress-bar-wrap" style="flex:1;margin:0;">
              <div class="progress-bar-fill" style="width:${bossHp}%;background:linear-gradient(90deg, var(--coral), var(--gold));"></div>
            </div>
            <span class="badge badge-green">Đúng ${bs.right}</span>
          </div>

          <div class="scenario-box"><strong>${B().escapeHTML(q.q)}</strong></div>

          <div class="choice-grid">
            ${q.options
              .map((opt, i) => {
                let cls = "";
                if (bs.picked !== null) {
                  if (i === q.answerIdx) cls = "correct";
                  else if (i === bs.picked && i !== q.answerIdx) cls = "wrong";
                }
                return `<button class="choice-btn ${cls}" data-boss-opt="${i}" ${bs.picked !== null ? "disabled" : ""}>${B().escapeHTML(opt)}</button>`;
              })
              .join("")}
          </div>

          ${
            bs.picked !== null
              ? `
                <div class="info-banner ${bs.picked === q.answerIdx ? "info-green" : "info-coral"}" style="margin-top:12px;">
                  <strong>${bs.picked === q.answerIdx ? "Đánh trúng điểm yếu! 🎯 (+10 điểm)" : "Trùm phản đòn — ghi nhớ ngay:"}</strong>
                  <p style="margin:4px 0 0;">${B().escapeHTML(q.explain)}</p>
                </div>
                <button class="btn btn-coral" id="boss-next">
                  ${bs.idx + 1 < bs.deck.length ? "Câu tiếp theo →" : "Xem kết quả Trận Trùm →"}
                </button>
              `
              : ""
          }
        </div>
      `;

      document.getElementById("boss-quit").addEventListener("click", () => {
        bossState = null;
        renderClimbScreen();
      });
      ws.querySelectorAll("[data-boss-opt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          bs.picked = Number(btn.dataset.bossOpt);
          const ok = bs.picked === q.answerIdx;
          if (ok) {
            bs.right += 1;
            if (q.hyperId) {
              const foundH = v2.lessons.hyperQueue.find((h) => h.id === q.hyperId);
              if (foundH) foundH.fixed = true;
            }
            C().awardActiveRecallXP(10, `Trận Trùm (${q.tag})`, true);
          } else {
            C().awardActiveRecallXP(0, "Trận Trùm chưa trúng", false);
          }
          renderClimbScreen();
        });
      });
      const nextBtn = document.getElementById("boss-next");
      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          if (bs.idx + 1 < bs.deck.length) {
            bs.idx += 1;
            bs.picked = null;
          } else {
            bs.finished = true;
            const pct = Math.round((bs.right / bs.deck.length) * 100);
            if (pct > (v2.climb.bossBestPct || 0)) v2.climb.bossBestPct = pct;
            if (pct >= 70) {
              v2.climb.bossWins = (v2.climb.bossWins || 0) + 1;
              C().awardActiveRecallXP(40, `Chiến thắng Trận Trùm (${pct}%)`, true);
              C().showOwlCheerToast("Hạ gục Trận Trùm Interleaving! +40 điểm Langbiang!", true);
            }
            B().saveState();
          }
          renderClimbScreen();
        });
      }
      return;
    }

    // BẢN ĐỒ LEO ĐỈNH LANGBIANG
    const c = v2.climb;
    const stations = SEMINAR_DATA.climbStations || [];
    const lessons = window.LESSONS_DATA || [];
    const badges = SEMINAR_DATA.badges || [];
    const activeDaysCount = ((B().getState().streak && B().getState().streak.activeDates) || []).length;
    const altPct = Math.min(100, Math.round((c.xp / 500) * 100));
    const currentAltM = Math.min(2167, 1250 + Math.round((altPct / 100) * (2167 - 1250)));

    ws.innerHTML = `
      <div class="card">
        <div class="climb-hero">
          <div class="climb-owl img-slot" data-fallback="🦉">
            <img src="${altPct >= 80 ? "assets/owl-cheer.png" : "assets/owl-wave.png"}" alt="Cú leo Langbiang" class="asset-img" />
          </div>
          <div style="flex:1;">
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
              <span class="badge badge-teal">🏔️ Độ cao hiện tại: ${currentAltM}m / 2.167m</span>
              <span class="badge badge-coral">⭐ ${c.xp} điểm Tự nhớ</span>
              <span class="badge badge-gold">🔥 Combo: ×${c.combo} (Kỷ lục ×${c.bestCombo})</span>
              <span class="badge badge-green">📅 ${activeDaysCount} ngày đã bước đi</span>
            </div>
            <div class="progress-bar-wrap">
              <div class="progress-bar-fill" style="width:${Math.max(5, altPct)}%;"></div>
            </div>
            <p class="small-text muted" style="margin:6px 0 0;">
              <strong>Luật công bằng khoa học:</strong> Chỉ cộng điểm khi chị <strong>TỰ NHỚ / TỰ NÓI / TỰ GIẢI THÍCH</strong> (không cộng khi chỉ đọc). <strong>Không trừ điểm hay phạt khi nghỉ một ngày</strong> — mệt thì nghỉ, hôm sau bước tiếp từ đúng độ cao đang đứng!
            </p>
          </div>
          <div>
            <button class="btn btn-coral btn-lg" id="btn-launch-boss">⚔️ Đấu Trận Trùm</button>
            <div class="small-text muted" style="text-align:center;margin-top:4px;">Trộn câu liên bài (Interleaving)<br/>Kỷ lục: ${c.bossBestPct}% (${c.bossWins} thắng)</div>
          </div>
        </div>
      </div>

      <!-- BẢN ĐỒ 11 CHẶNG LÊN ĐỈNH LANGBIANG -->
      <div class="card">
        <div class="card-head">
          <div>
            <h2>Bản đồ hành trình lên đỉnh Langbiang (2.167m)</h2>
            <p class="muted small-text">10 chặng = Class 1 → Class 10 • Đỉnh cao nhất = Buổi thuyết trình sáng CN 27/12! Chạm vào chặng để vào học ngay.</p>
          </div>
        </div>

        <div class="langbiang-trail">
          ${stations
            .map((st, idx) => {
              let pct = 0;
              let statusText = "";
              if (st.classNum <= 10) {
                const l = lessons.find((x) => x.classNum === st.classNum);
                const total = l ? l.modules.length : 4;
                const done = l ? l.modules.filter((m) => v2.lessons.progress[m.id] && v2.lessons.progress[m.id].completed).length : 0;
                pct = Math.round((done / total) * 100);
                statusText = `${done}/${total} mẩu`;
              } else {
                pct = altPct;
                statusText = altPct >= 100 ? "ĐÃ CHẠM ĐỈNH 🎉" : `Còn ${Math.max(0, 500 - c.xp)} điểm`;
              }
              const cleared = pct >= 100;
              return `
                <button class="trail-station ${cleared ? "cleared" : ""} ${st.classNum === 11 ? "summit" : ""}" data-trail-cls="${st.classNum}">
                  <div class="trail-alt">${B().escapeHTML(st.alt)}</div>
                  <div class="trail-dot">${cleared ? "✓" : idx + 1}</div>
                  <div class="trail-info">
                    <strong>${B().escapeHTML(st.label)}</strong>
                    <small>${B().escapeHTML(st.sub)}</small>
                    <div class="trail-mini-bar"><span style="width:${pct}%;"></span></div>
                    <span class="small-text muted">${statusText}</span>
                  </div>
                </button>
              `;
            })
            .join("")}
        </div>
      </div>

      <!-- HUY HIỆU & NHẬT KÝ ĐIỂM TỰ NHỚ -->
      <div class="two-col">
        <div class="card">
          <h3>🏅 Huy hiệu Langbiang (${c.badges.length}/${badges.length})</h3>
          <div class="badges-grid">
            ${badges
              .map((b) => {
                const unlocked = c.badges.includes(b.id);
                return `
                  <div class="badge-tile ${unlocked ? "unlocked" : "locked"}">
                    <div class="badge-tile-ic">${b.icon}</div>
                    <div>
                      <strong>${B().escapeHTML(b.title)}</strong>
                      <small>${B().escapeHTML(b.desc)}</small>
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>

        <div class="card">
          <h3>📜 Nhật ký điểm Tự nhớ gần đây</h3>
          ${
            !c.xpLog.length
              ? `<p class="muted small-text">Chưa có điểm nào — vào "Học một bài", trả lời 1 thẻ nhớ hoặc đấu Trận Trùm để ghi những bước chân đầu tiên!</p>`
              : `
                <ul class="xp-log-list">
                  ${c.xpLog
                    .slice(0, 14)
                    .map(
                      (log) => `
                      <li>
                        <span class="badge badge-green">+${log.pts}</span>
                        <span>${B().escapeHTML(log.reason)}</span>
                        <small class="muted">${B().formatDateVN(log.date)}</small>
                      </li>
                    `
                    )
                    .join("")}
                </ul>
              `
          }
        </div>
      </div>
    `;

    B().initImageFallbacks(ws);

    document.getElementById("btn-launch-boss").addEventListener("click", startBossBattle);
    ws.querySelectorAll("[data-trail-cls]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const num = Number(btn.dataset.trailCls);
        if (num <= 10) {
          v2.lessons.selectedClass = num;
          v2.lessons.activeModuleIdx = 0;
          v2.lessons.brainDumpMode = false;
          B().saveState();
          B().navigateTo("learn");
        } else {
          B().navigateTo("stage");
        }
      });
    });
  }

  /* ============ ĐĂNG KÝ HOOKS & SỰ KIỆN CHO 4 MÀN HÌNH V2 ============ */
  window.RMAL_V2_SCREENS = {
    renderLearnScreen,
    renderSeminarScreen,
    renderStudioScreen,
    renderClimbScreen,
    startBossBattle
  };

  window.RMAL_V2_HOOKS = window.RMAL_V2_HOOKS || {};
  window.RMAL_V2_HOOKS.onNavigate = function (screen) {
    stopSemMic();
    if (screen === "learn") renderLearnScreen();
    if (screen === "seminar") renderSeminarScreen();
    if (screen === "studio") renderStudioScreen();
    if (screen === "climb") renderClimbScreen();
  };

  function bindV2ScreensEvents() {
    document.querySelectorAll("#studio-tabs .tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const v2 = C().ensureV2();
        v2.studioTab = btn.dataset.studioTab;
        B().saveState();
        renderStudioScreen();
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindV2ScreensEvents);
  } else {
    bindV2ScreensEvents();
  }
})();
