/* Today's hours + open/closed, map links, sample-note switch. Facts come from js/config.js. */
(function () {
  var S = window.SITE;
    document.getElementById("mapLink").href = S.maps.link;
  var frame = document.getElementById("mapFrame");
  function loadMap() { if (frame.getAttribute("src") === "about:blank") frame.src = S.maps.embed; }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { loadMap(); o.disconnect(); } }, { rootMargin: "300px" }).observe(frame);
  } else loadMap();

  function sgNow() {
    var p = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Singapore", weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23" }).formatToParts(new Date()), o = {};
    p.forEach(function (x) { o[x.type] = x.value; });
    var day = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[o.weekday];
    return { day: day, h: +o.hour + +o.minute / 60 };
  }
  function ampm(h) {
    if (document.documentElement.getAttribute("data-lang") === "zh") return (h === 12 ? "中午" : h > 12 ? "下午" : "上午") + (h > 12 ? h - 12 : h) + "点";
    return (h > 12 ? h - 12 : h) + (h >= 12 ? " pm" : " am"); }
  function render() {
    var n = sgNow(), el = document.getElementById("openState"), hs = document.getElementById("heroState"), t = window.I18N.t, h = S.hours[n.day];
    document.querySelectorAll(".hours tr").forEach(function (r) {
      var on = +r.getAttribute("data-day") === n.day;
      r.classList.toggle("today", on);
      r.querySelector("th").setAttribute("data-today", on ? t("today") : "");
      if (!on) r.querySelector("th").removeAttribute("data-today");
    });
    var open = h && n.h >= h[0] && n.h < h[1];
    if (open) { el.className = "open-state on"; el.textContent = t("open_now") + " · " + t("closes") + ampm(h[1]); }
    else {
      el.className = "open-state off";
      var next = "";
      for (var i = 0; i < 7; i++) {
        var d = (n.day + i) % 7, hh = S.hours[d];
        if (hh && (i > 0 || n.h < hh[0])) { next = " · " + t("opens_at") + (i === 0 ? "" : document.querySelector('tr[data-day="' + d + '"] th').textContent + " ") + ampm(hh[0]); break; }
      }
      el.textContent = t("closed_now") + next;
    }
    hs.textContent = el.textContent; hs.parentNode.className = "status-chip " + (open ? "is-on" : "is-off");
  }
  render();
  window.addEventListener("langchange", render);
})();

/* showroom: scroll-snap track (parallax + scale are CSS scroll-driven), arrows, drag, progress, lightbox */
(function () {
  var track = document.getElementById("track"), cards = [].slice.call(track.querySelectorAll(".card"));
  var fill = document.getElementById("barFill"), count = document.getElementById("count");
  var prev = document.getElementById("prev"), next = document.getElementById("next");
  var drag = null, moved = false;
  function idx() {
    var c = track.scrollLeft + track.clientWidth / 2, best = 0, bd = 1e9;
    cards.forEach(function (k, i) { var d = Math.abs(k.offsetLeft + k.offsetWidth / 2 - c); if (d < bd) { bd = d; best = i; } });
    return best;
  }
  function paint() {
    var max = track.scrollWidth - track.clientWidth;
    fill.style.transform = "scaleX(" + (max > 0 ? Math.min(1, Math.max(0.05, track.scrollLeft / max)) : 1) + ")";
    count.textContent = (idx() + 1) + " / " + cards.length;
  }
  function go(i) {
    i = Math.max(0, Math.min(cards.length - 1, i));
    var k = cards[i];
    track.scrollTo({ left: k.offsetLeft - (track.clientWidth - k.offsetWidth) / 2, behavior: "smooth" });
  }
  track.addEventListener("scroll", function () { requestAnimationFrame(paint); }, { passive: true });
  prev.addEventListener("click", function () { go(idx() - 1); });
  next.addEventListener("click", function () { go(idx() + 1); });
  window.addEventListener("resize", paint);
  /* mouse drag (touch and trackpad scroll natively) */
  track.addEventListener("pointerdown", function (e) {
    if (e.pointerType !== "mouse") return;
    drag = { x: e.clientX, left: track.scrollLeft }; moved = false;
  });
  window.addEventListener("pointermove", function (e) {
    if (!drag) return;
    var dx = e.clientX - drag.x;
    if (Math.abs(dx) > 5) { moved = true; track.classList.add("dragging"); }
    if (moved) track.scrollLeft = drag.left - dx;
  });
  window.addEventListener("pointerup", function () {
    if (!drag) return; drag = null;
    if (moved) { track.classList.remove("dragging"); go(idx()); setTimeout(function () { moved = false; }, 0); }
  });
  /* lightbox */
  var lb = document.getElementById("lb"), img = document.getElementById("lbImg"), cur = 0;
  function show(i) { cur = (i + cards.length) % cards.length; var im = cards[cur].querySelector("img"); img.src = im.currentSrc || im.src; img.alt = im.alt; }
  if (lb && lb.showModal) {
    cards.forEach(function (k, i) { k.querySelector("button").addEventListener("click", function () {
      if (moved) return;
      show(i); lb.showModal();
    }); });
    lb.querySelector(".lb-x").addEventListener("click", function () { lb.close(); });
    lb.querySelector(".lb-p").addEventListener("click", function () { show(cur - 1); });
    lb.querySelector(".lb-n").addEventListener("click", function () { show(cur + 1); });
    lb.addEventListener("close", function () { go(cur); });
    lb.addEventListener("click", function (e) { if (e.target === lb) lb.close(); });
    lb.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") show(cur - 1); if (e.key === "ArrowRight") show(cur + 1); });
    var x0 = null;
    lb.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) { if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1)); x0 = null; });
  }
  paint();
})();
