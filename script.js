/* =========================================================
   ZHANEL · Pitch Deck — slide engine
   navigation: arrow keys · space · buttons · dots · swipe · hash
   ========================================================= */
(function () {
  "use strict";

  var slides  = Array.prototype.slice.call(document.querySelectorAll(".slide"));
  var total   = slides.length;
  var prevBtn = document.getElementById("prev");
  var nextBtn = document.getElementById("next");
  var dotsBox = document.getElementById("dots");
  var counter = document.getElementById("counter");
  var fill    = document.querySelector(".progress__fill");
  var hint    = document.getElementById("hint");

  var current = 0;

  /* ---- build dot indicators ---- */
  var dots = slides.map(function (_, i) {
    var d = document.createElement("button");
    d.className = "dot";
    d.setAttribute("aria-label", "Go to slide " + (i + 1));
    d.addEventListener("click", function () { go(i); });
    dotsBox.appendChild(d);
    return d;
  });

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  /* ---- swap real photos in for placeholders when they exist ---- */
  function loadPhotos() {
    document.querySelectorAll(".photo[data-src]").forEach(function (fig) {
      var src = fig.getAttribute("data-src");
      if (!src) return;
      var img = new Image();
      img.alt = "";
      img.onload = function () { fig.insertBefore(img, fig.firstChild); fig.classList.add("has-img"); };
      img.onerror = function () { /* keep the styled placeholder */ };
      img.src = src;
    });
  }

  /* ---- render current slide ---- */
  function render() {
    slides.forEach(function (s, i) {
      s.classList.toggle("active", i === current);
      s.classList.toggle("exit-left", i < current);
    });
    dots.forEach(function (d, i) { d.classList.toggle("active", i === current); });

    counter.textContent = pad(current + 1) + " / " + pad(total);
    fill.style.width = ((current + 1) / total * 100) + "%";
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === total - 1;

    if (history.replaceState) history.replaceState(null, "", "#slide-" + (current + 1));
    else location.hash = "slide-" + (current + 1);
  }

  function go(i) {
    var n = Math.max(0, Math.min(total - 1, i));
    if (n === current) return;
    current = n;
    render();
  }
  function next() { go(current + 1); }
  function prev() { go(current - 1); }

  /* ---- hide the hint after first interaction ---- */
  var hinted = false;
  function dropHint() { if (!hinted && hint) { hint.classList.add("hide"); hinted = true; } }

  /* ---- controls ---- */
  nextBtn.addEventListener("click", function () { next(); dropHint(); });
  prevBtn.addEventListener("click", function () { prev(); dropHint(); });

  document.addEventListener("keydown", function (e) {
    switch (e.key) {
      case "ArrowRight": case "ArrowDown": case "PageDown": case " ":
        e.preventDefault(); next(); dropHint(); break;
      case "ArrowLeft": case "ArrowUp": case "PageUp":
        e.preventDefault(); prev(); dropHint(); break;
      case "Home": e.preventDefault(); go(0); dropHint(); break;
      case "End":  e.preventDefault(); go(total - 1); dropHint(); break;
    }
  });

  /* ---- touch swipe ---- */
  var sx = 0, sy = 0, tracking = false;
  document.addEventListener("touchstart", function (e) {
    var t = e.changedTouches[0]; sx = t.clientX; sy = t.clientY; tracking = true;
  }, { passive: true });
  document.addEventListener("touchend", function (e) {
    if (!tracking) return; tracking = false;
    var t = e.changedTouches[0];
    var dx = t.clientX - sx, dy = t.clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) next(); else prev();
      dropHint();
    }
  }, { passive: true });

  /* ---- click left/right edges of the deck to page through (desktop) ---- */
  document.getElementById("deck").addEventListener("click", function (e) {
    if (window.innerWidth < 720) return;            // phones use swipe + buttons
    if (e.target.closest("a, button, .dot, .photo")) return;
    if (e.clientX > window.innerWidth * 0.62) { next(); dropHint(); }
    else if (e.clientX < window.innerWidth * 0.38) { prev(); dropHint(); }
  });

  /* ---- open on the slide named in the URL hash ---- */
  function fromHash() {
    var m = /slide-(\d+)/.exec(location.hash);
    if (m) { var n = parseInt(m[1], 10) - 1; if (n >= 0 && n < total) current = n; }
  }

  fromHash();
  loadPhotos();
  render();

  /* auto-fade the hint after a few seconds even without interaction */
  setTimeout(dropHint, 6000);
})();
