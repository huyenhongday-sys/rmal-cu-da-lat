// Gắn nút "Dịch" và "IPA" sau mọi câu tiếng Anh có trong VI_MAP.
// Chữ trên nút và bản dịch vẽ bằng CSS (::before/::after) nên textContent của trang không đổi.
(function () {
  const VI = window.VI_MAP || {}, IPA = window.IPA_MAP || {};
  const norm = (s) => String(s).replace(/\s+/g, " ").replace(/^[^A-Za-z0-9(\[\/]+|[^A-Za-z0-9.?!)\]\/…]+$/g, "").trim();
  const byKey = new Map(Object.entries(VI).map(([en, vi]) => [norm(en), vi]));
  const ipaOf = (s) =>
    (s.match(/[A-Za-z][A-Za-z'\-]*/g) || [])
      .map((w) => IPA[w.toLowerCase().replace(/^['\-]+|['\-]+$/g, "")] || w)
      .join(" ");

  // câu web tự ghép lúc chạy: lấy nghĩa đã có sẵn trong data.js
  byKey.set(norm("Thank you for a really helpful session."), "Cảm ơn nhóm về buổi trình bày rất bổ ích.");
  (function walk(v) {
    if (!v || typeof v !== "object") return;
    if (v.before !== undefined && v.answer && v.vi) byKey.set(norm(`${v.before}${v.answer}${v.after || ""}`), v.vi);
    if (v.claimEn && v.claimVi) byKey.set(norm(v.claimEn), v.claimVi);
    Object.values(v).forEach(walk);
  })(typeof DATA !== "undefined" ? DATA : null);

  const style = document.createElement("style");
  style.textContent = `
    .tr-btn{display:inline-block;margin:0 0 0 6px;padding:0 8px;border:1px solid #2f5d62;border-radius:999px;
      font:600 12px/1.7 system-ui,sans-serif;color:#2f5d62;background:#fff;cursor:pointer;vertical-align:middle;
      font-style:normal;text-transform:none;letter-spacing:0}
    .tr-btn::before{content:attr(data-label)}
    .tr-btn[aria-pressed="true"]{background:#2f5d62;color:#fff}
    .tr-out{display:block;margin:4px 0;padding:4px 10px;border-left:3px solid #d9775f;background:#fff8ee;
      color:#3b3b3b;font:400 14px/1.5 system-ui,sans-serif;text-align:left;font-style:normal;text-transform:none}
    .tr-out::before{content:attr(data-text)}`;
  document.head.appendChild(style);

  function button(label, value, after) {
    const b = document.createElement("span");
    b.className = "tr-btn";
    b.setAttribute("role", "button");
    b.tabIndex = 0;
    b.dataset.label = label;
    b.setAttribute("aria-label", label);
    let out = null;
    const toggle = (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (out) {
        out.remove();
        out = null;
      } else {
        out = document.createElement("span");
        out.className = "tr-out";
        out.dataset.text = value;
        after().after(out);
      }
      b.setAttribute("aria-pressed", String(!!out));
    };
    b.addEventListener("click", toggle);
    b.addEventListener("keydown", (e) => (e.key === "Enter" || e.key === " ") && toggle(e));
    return b;
  }

  // đoạn ghép từ nhiều câu: dịch được khi mọi câu đều đã có
  function bySentence(text) {
    const parts = text.split(/(?<=[.?!])\s+/);
    if (parts.length < 2) return;
    const out = parts.map((p) => byKey.get(norm(p)));
    return out.every(Boolean) ? out.join(" ") : undefined;
  }

  const SKIP = "script,style,select,option,textarea,input,.tr-btn,.tr-out";
  function decorate(el) {
    if (el.querySelector(":scope > .tr-wrap") || el.closest(SKIP)) return;
    delete el.dataset.tr; // nội dung đã bị thay thì gắn lại
    const text = norm(el.textContent);
    if (/^Class \d+$/.test(text)) return;
    // nhãn ngắn trên nút chuyển mục thì không gắn, cho đỡ rối
    if (el.closest("button,[role=tab],nav,header") && text.split(" ").length < 4) return;
    const vi = byKey.get(text) || bySentence(text);
    // bỏ qua nếu nghĩa đã trùng chữ gốc, hoặc phần tử cha đã được gắn
    if (!vi || norm(vi) === text || el.parentElement.closest("[data-tr]")) return;
    el.dataset.tr = "1";
    let last;
    const viBtn = button("Dịch", vi, () => last);
    const ipaBtn = button("IPA", "/" + ipaOf(text) + "/", () => last);
    const wrap = document.createElement("span");
    wrap.className = "tr-wrap";
    wrap.append(viBtn, ipaBtn);
    el.append(wrap);
    last = wrap;
  }

  let queued = false;
  function scan() {
    queued = false;
    const root = document.body;
    const all = root.querySelectorAll("*");
    for (const el of all) if (el.textContent.length < 1500) decorate(el);
  }
  new MutationObserver(() => {
    if (!queued) {
      queued = true;
      setTimeout(scan, 80);
    }
  }).observe(document.body, { childList: true, subtree: true });
  scan();
})();
