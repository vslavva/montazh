(function () {
"use strict";
var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

var KINDS = { edit: "Монтаж", shoot: "Зйомка + монтаж" };
var GRAD = [
  "linear-gradient(135deg,#e0287d,#ff7ab5)",
  "linear-gradient(135deg,#1c1220,#5a2a55)",
  "linear-gradient(135deg,#c9d94a,#e6f26b)",
  "linear-gradient(135deg,#ff7ab5,#ffd9ea)"
];

/* marquee */
var ITEMS = ["Reels", "TikTok", "Shorts", "Монтаж", "Субтитри", "Sound design", "Зйомка"];
(function () {
  var h = "";
  for (var i = 0; i < 4; i++) ITEMS.forEach(function (t) { h += "<span>" + t + "</span><span>✦</span>"; });
  $("#mt").innerHTML = h;
})();

/* Drive helpers */
function driveId(v) {
  v = (v || "").trim();
  if (!v) return "";
  var m = v.match(/\/d\/([\w-]{10,})/) || v.match(/[?&]id=([\w-]{10,})/);
  if (m) return m[1];
  return /^[\w-]{10,}$/.test(v) ? v : "";
}
function embedUrl(id) { return "https://drive.google.com/file/d/" + id + "/preview"; }
function thumbUrl(id) { return "https://drive.google.com/thumbnail?id=" + id + "&sz=w800"; }

var CASES = (window.CASES || []).map(function (c, i) {
  c.i = i; c.id = driveId(c.drive);
  c.wide = c.ratio === "16:9";
  return c;
});

/* cases grid + filters */
var grid = $("#cg"), filtersEl = $("#filters"), filter = "all", visible = [];

function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

CASES.forEach(function (c) {
  var b = document.createElement("button");
  b.type = "button"; b.className = "card case vcard rv"; b.style.setProperty("--d", (c.i % 3) * .08 + "s");
  b.setAttribute("aria-label", "Відкрити відео: " + c.title);
  var poster = c.poster || (c.id ? thumbUrl(c.id) : "");
  b.innerHTML =
    '<span class="shot" style="background:' + GRAD[c.i % GRAD.length] + '">' +
      '<span class="ph">▶</span>' +
      (poster ? '<img src="' + esc(poster) + '" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">' : "") +
      '<span class="kind">' + KINDS[c.type] + '</span>' +
      (c.dur ? '<span class="cnt">' + esc(c.dur) + '</span>' : "") +
      '<span class="play"></span>' +
      (c.id ? "" : '<span class="soon">Скоро</span>') +
    '</span>' +
    '<span class="t"><small>' + esc(c.level || KINDS[c.type]) + '</small><h3>' + esc(c.title) + '</h3><p>' + esc(c.desc) + '</p></span>';
  var img = $("img", b);
  if (img) img.addEventListener("error", function () { img.remove(); });
  b.addEventListener("click", function () { openLb(c); });
  c.el = b; grid.appendChild(b);
});

function count(t) { return CASES.filter(function (c) { return t === "all" || c.type === t; }).length; }
[["all", "Усі"], ["edit", "Монтаж"], ["shoot", "Зйомка + монтаж"]].forEach(function (f) {
  var b = document.createElement("button");
  b.type = "button"; b.setAttribute("aria-pressed", f[0] === "all");
  b.innerHTML = f[1] + "<small>" + count(f[0]) + "</small>";
  b.addEventListener("click", function () {
    filter = f[0];
    $$("button", filtersEl).forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
    applyFilter();
  });
  filtersEl.appendChild(b);
});
function applyFilter() {
  visible = CASES.filter(function (c) { return filter === "all" || c.type === filter; });
  CASES.forEach(function (c) { c.el.classList.toggle("hide", visible.indexOf(c) < 0); });
  var e = $(".empty", grid);
  if (!visible.length && !e) { e = document.createElement("p"); e.className = "empty"; e.textContent = "Кейси скоро з'являться."; grid.appendChild(e); }
  if (visible.length && e) e.remove();
}
applyFilter();

/* nav / sticky / scrollspy */
var nav = $("#nav"), st = $("#st"), hero = $(".hero"), tk = false;
function sc() { tk = false; nav.classList.toggle("s", scrollY > 20); st.classList.toggle("on", scrollY > hero.offsetHeight * .6); }
addEventListener("scroll", function () { if (!tk) { tk = true; requestAnimationFrame(sc); } }, { passive: true }); sc();
var secs = ["services", "process", "cases", "price", "contact"].map(function (id) { return document.getElementById(id); });
function act(id) { $$("#links a,#menu a").forEach(function (a) { a.classList.toggle("act", a.getAttribute("href") === "#" + id); }); }
if ("IntersectionObserver" in window) {
  var so = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) act(e.target.id); }); }, { rootMargin: "-45% 0px -50% 0px" });
  secs.forEach(function (s) { so.observe(s); });
}

/* burger */
var bg = $("#bg"), menu = $("#menu");
function setMenu(o) {
  bg.setAttribute("aria-expanded", o); menu.classList.toggle("open", o); menu.setAttribute("aria-hidden", !o);
  menu.inert = !o; document.body.classList.toggle("lock", o);
}
setMenu(false);
bg.addEventListener("click", function () { setMenu(bg.getAttribute("aria-expanded") !== "true"); });
$$("#menu a").forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
addEventListener("resize", function () { if (innerWidth > 1024) setMenu(false); });

/* video modal */
var lb = $("#lb"), frame = $("#frame"), cur = null, last = null;
function show(c) {
  cur = c;
  $("#vkind").textContent = KINDS[c.type] + (c.level ? " · " + c.level : "");
  $("#vname").textContent = c.title;
  $("#vdesc").innerHTML = (c.dur ? "<span>" + esc(c.dur) + "</span> · " : "") + esc(c.desc);
  frame.className = "frame" + (c.wide ? " wide" : "");
  frame.innerHTML = "";
  if (c.id) {
    var f = document.createElement("iframe");
    f.src = embedUrl(c.id);
    f.title = c.title;
    f.allow = "autoplay; fullscreen";
    f.setAttribute("allowfullscreen", "");
    f.setAttribute("referrerpolicy", "no-referrer");
    /* no allow-popups: the Drive "open in new window" button can't leave the site */
    f.setAttribute("sandbox", "allow-scripts allow-same-origin");
    frame.appendChild(f);
    var sh = document.createElement("div"); sh.className = "shield"; frame.appendChild(sh);
  } else {
    frame.innerHTML = '<div class="none"><div><b>Скоро тут буде відео</b>Цей кейс ще готується до публікації.</div></div>';
  }
}
function step(d) {
  var list = visible.length ? visible : CASES, i = list.indexOf(cur);
  show(list[(i + d + list.length) % list.length]);
}
function openLb(c) {
  last = document.activeElement;
  lb.classList.add("open"); lb.setAttribute("aria-hidden", "false");
  document.body.classList.add("lock"); show(c); $("#lbx").focus();
}
function closeLb() {
  lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lock");
  frame.innerHTML = ""; /* stops playback */
  if (last) last.focus();
}
$("#lbx").addEventListener("click", closeLb);
$("#pv").addEventListener("click", function () { step(-1); });
$("#nx").addEventListener("click", function () { step(1); });
lb.addEventListener("click", function (e) { if (e.target === lb || e.target === $("#stage")) closeLb(); });
addEventListener("keydown", function (e) {
  if (e.key === "Escape") { if (lb.classList.contains("open")) closeLb(); else setMenu(false); }
  if (!lb.classList.contains("open")) return;
  if (e.key === "ArrowRight") step(1);
  if (e.key === "ArrowLeft") step(-1);
});
if (CASES.length < 2) { $("#pv").style.display = "none"; $("#nx").style.display = "none"; }

/* counters + reveal */
function countUp(el) {
  var n = +el.dataset.n, s = el.dataset.s || "", t0 = null;
  function f(t) { t0 = t0 || t; var p = Math.min((t - t0) / 1400, 1); el.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))) + s; if (p < 1) requestAnimationFrame(f); }
  requestAnimationFrame(f);
}
if (!("IntersectionObserver" in window)) {
  $$(".rv").forEach(function (e) { e.classList.add("in"); });
  $$("[data-n]").forEach(function (e) { e.textContent = e.dataset.n + (e.dataset.s || ""); });
  return;
}
var io = new IntersectionObserver(function (es) {
  es.forEach(function (e) {
    if (!e.isIntersecting) return; var t = e.target; t.classList.add("in");
    setTimeout(function () { t.classList.add("done"); }, 900 + (parseFloat(t.style.getPropertyValue("--d")) || 0) * 1000);
    var c = $("[data-n]", t); if (c) countUp(c); io.unobserve(t);
  });
}, { threshold: .12 });
$$(".rv").forEach(function (e) { io.observe(e); });
})();
