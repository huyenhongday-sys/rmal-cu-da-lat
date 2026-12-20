/* Video chú cú: chỉ để chào và khen. File nào chưa có thì không hiện gì. */
(function () {
  "use strict";
  let box = null;
  const seen = {};
  function close() { if (box) { box.remove(); box = null; } }
  function play(name, once) {
    const key = "rmal_video_" + name, today = new Date().toDateString();
    try { if (once && localStorage.getItem(key) === today) return; } catch (e) {}
    if (once && seen[name]) return;
    close();
    const wrap = document.createElement("div");
    wrap.className = "video-pop hidden";
    wrap.innerHTML = '<video playsinline muted src="assets/video/v-' + name + '.mp4"></video>' +
      '<div class="video-bar"><button type="button" data-v="sound">🔊 Tiếng</button><button type="button" data-v="x">Bỏ qua ✕</button></div>';
    const v = wrap.querySelector("video");
    v.addEventListener("loadeddata", () => {
      wrap.classList.remove("hidden");
      seen[name] = true;
      try { localStorage.setItem(key, today); } catch (e) {}
      v.play().catch(() => {});
    });
    v.addEventListener("ended", close);
    v.addEventListener("error", close);
    wrap.querySelector('[data-v="x"]').addEventListener("click", close);
    wrap.querySelector('[data-v="sound"]').addEventListener("click", () => { v.muted = !v.muted; });
    document.body.appendChild(wrap);
    box = wrap;
  }
  window.RMAL_VIDEO = { play };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-screen]");
    if (!b) return;
    const map = { ear: "listen", stage: "stage", climb: "summit" };
    if (map[b.dataset.screen]) play(map[b.dataset.screen], true);
  });
  const layer = document.getElementById("confetti-layer");
  let last = 0;
  if (layer) new MutationObserver(() => {
    if (layer.childElementCount && Date.now() - last > 20000) { last = Date.now(); play("cheer"); }
  }).observe(layer, { childList: true });
  play("welcome", true);
})();
