/* Tour Operator Website Template - page builder
   Reads everything from window.SITE (defined in config.js) and builds the page.
   You normally never need to touch this file.

   Preview a demo without changing config.js:  index.html?demo=trekking
   (loads demos/trekking.js instead). */
(function () {
  "use strict";

  var params = new URLSearchParams(location.search);
  var demo = params.get("demo");
  // Ak Jol: demos open in English (demos/<name>-en.js); ?lang=ru shows the Russian version (demos/<name>.js)
  var demoLang = params.get("lang") === "ru" ? "ru" : "en";
  if (demo) demo = demo.replace(/-en$/, "");
  if (demoLang === "en") demo = (demo || "horse-riding") + "-en";
  if (demo && /^[a-z0-9-]+$/.test(demo)) {
    var s = document.createElement("script");
    s.src = "demos/" + demo + ".js";
    s.onload = boot;
    s.onerror = boot;
    document.head.appendChild(s);
  } else {
    boot();
  }

  /* Ak Jol: load the route-map geometry (assets/maps/<id>.js) that this site's tours use, then build the page */
  function boot() {
    var ids = ((window.SITE && window.SITE.tours) || []).map(function (t) { return t.route && t.route.map; })
      .filter(function (id, i, a) { return id && /^[a-z0-9-]+$/.test(id) && a.indexOf(id) === i; });
    var left = ids.length;
    if (!left) return start();
    ids.forEach(function (id) {
      var m = document.createElement("script");
      m.src = "assets/maps/" + id + ".js";
      m.onload = m.onerror = function () { if (--left === 0) start(); };
      document.head.appendChild(m);
    });
  }

  /* ---------- helpers ---------- */
  function langSwitchQuery() {
    var p = new URLSearchParams(location.search);
    if (demoLang === "en") p.set("lang", "ru"); else p.delete("lang");
    return p.toString();
  }
  function esc(v) {
    return String(v == null ? "" : v)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function digits(v) { return String(v || "").replace(/[^0-9]/g, ""); }
  function waLink(number, text) {
    return "https://wa.me/" + digits(number) + (text ? "?text=" + encodeURIComponent(text) : "");
  }
  function fill(tpl, data) {
    return String(tpl || "").replace(/\{(\w+)\}/g, function (_, k) { return data[k] != null ? data[k] : ""; });
  }
  function shade(hex, amt) { // darken (amt<0) or lighten a #rrggbb colour
    var h = String(hex).replace("#", "");
    if (h.length === 3) h = h.replace(/(.)/g, "$1$1");
    var n = parseInt(h, 16); if (isNaN(n)) return hex;
    var r = Math.max(0, Math.min(255, (n >> 16) + amt));
    var g = Math.max(0, Math.min(255, ((n >> 8) & 255) + amt));
    var b = Math.max(0, Math.min(255, (n & 255) + amt));
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  function money(amount, cur) {
    if (amount === "" || amount == null) return "";
    if (typeof amount === "string") return esc(amount);
    var f;
    try { f = new Intl.NumberFormat(cur.locale || "en-US", { maximumFractionDigits: 0 }).format(amount); }
    catch (e) { f = amount; }
    return cur.position === "after" ? f + " " + esc(cur.symbol) : esc(cur.symbol) + f;
  }

  var ICONS = {
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    star: '<polygon points="12 2 15 9 22 9.3 17 14 18.5 21 12 17.3 5.5 21 7 14 2 9.3 9 9 12 2"/>',
    map: '<polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/>',
    mountain: '<path d="M3 20l6-11 4 7 3-4 5 8z"/>',
    compass: '<circle cx="12" cy="12" r="10"/><polygon points="16 8 14 14 8 16 10 10 16 8"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
    leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.4 5.1-6"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    camera: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
    home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    food: '<path d="M18 8h1a4 4 0 0 1 0 8h-1M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/>',
    globe: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
    mail: '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    chat: '<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.7A8.5 8.5 0 1 1 21 11.5z"/>'
  };
  function icon(name) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || ICONS.star) + "</svg>";
  }
  var WA_SVG = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.2.6 4.4 1.7 6.3L3.2 29l7.3-1.9a12.7 12.7 0 0 0 5.5 1.3c7 0 12.7-5.7 12.7-12.7S23 3 16 3zm0 23.2c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.3 1.1 1.2-4.2-.3-.4a10.5 10.5 0 1 1 9.2 5.2zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.6 8.6 0 0 1-4.3-3.7c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.1-1.2 2.8 1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.7 5 2.1.9 3 1 4 .8.7-.1 1.9-.8 2.2-1.5s.3-1.3.2-1.5c-.1-.1-.3-.2-.6-.3z"/></svg>';
  var SOCIAL = {
    instagram: '<path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 4 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zm5.2-9.6a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z"/>',
    facebook: '<path d="M14 8h3V4h-3c-2.8 0-4 1.8-4 4.3V10H7v4h3v8h4v-8h3l1-4h-4V8.6c0-.4.3-.6.6-.6z"/>',
    tripadvisor: '<path d="M12 6c-2.8 0-5.4.8-7.4 2.3H1.5l1.6 1.8A4.9 4.9 0 0 0 6.6 18a4.9 4.9 0 0 0 3.6-1.6L12 18.5l1.8-2.1A4.9 4.9 0 0 0 20.9 10l1.6-1.8h-3.1C17.4 6.8 14.8 6 12 6zm-5.4 10.2a3.1 3.1 0 1 1 0-6.2 3.1 3.1 0 0 1 0 6.2zm10.8 0a3.1 3.1 0 1 1 0-6.2 3.1 3.1 0 0 1 0 6.2zM6.6 11.8a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6zm10.8 0a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6z"/>',
    youtube: '<path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1c.4-1.6.5-3.2.5-4.8s-.1-3.2-.5-4.8zM9.7 15V9l5.8 3-5.8 3z"/>',
    tiktok: '<path d="M16.6 2h-3.4v13.4a2.9 2.9 0 1 1-2-2.8V9.1a6.3 6.3 0 1 0 5.4 6.3V8.6a7.9 7.9 0 0 0 4.6 1.5V6.7a4.6 4.6 0 0 1-4.6-4.7z"/>',
    google: '<path d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3zM12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22zM6.4 14a6 6 0 0 1 0-3.9V7.4H3.1a10 10 0 0 0 0 9.1L6.4 14zM12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.4l3.3 2.6C7.2 7.8 9.4 6 12 6z"/>'
  };

  /* ---------- build ---------- */
  function start() {
    var S = window.SITE;
    var app = document.getElementById("app");
    if (!S) { app.innerHTML = '<p style="padding:2rem">config.js is missing or has an error. Open the browser console (F12) to see where.</p>'; return; }

    var B = S.business || {}, T = S.theme || {}, L = S.labels || {};
    var cur = S.currency || { symbol: "$" };
    var lbl = function (k, d) { return L[k] != null ? L[k] : d; };
    var wa = B.whatsapp || B.phone;
    var waDefault = fill(lbl("whatsappMessage", "Hello {name}! I found you on your website and would like to ask about your tours."), { name: B.name });

    /* theme */
    var root = document.documentElement.style;
    /* Ak Jol: light / dark. S.themeDark holds the dark colours; the choice is remembered. */
    var TD = S.themeDark || null;
    function applyTheme(dark) {
      var c = dark && TD ? TD : T;
      document.documentElement.dataset.theme = dark && TD ? "dark" : "light";
      if (c.primary) { root.setProperty("--primary", c.primary); root.setProperty("--primary-dark", c.primaryDark || shade(c.primary, -40)); }
      if (c.accent) root.setProperty("--accent", c.accent);
      if (c.background) root.setProperty("--bg", c.background);
      if (c.soft) root.setProperty("--soft", c.soft);
      if (c.text) root.setProperty("--ink", c.text);
      ["line", "muted"].forEach(function (k) { if (dark && TD && TD[k]) root.setProperty("--" + k, TD[k]); else root.removeProperty("--" + k); });
      var tm = document.querySelector('meta[name="theme-color"]'); if (tm) tm.content = c.background || "#ffffff";
    }
    var savedTheme = null; try { savedTheme = localStorage.getItem("theme"); } catch (e) {}
    var startDark = savedTheme ? savedTheme === "dark" : !!(window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches);
    applyTheme(startDark);
    window.__akTheme = function () {
      var d = document.documentElement.dataset.theme !== "dark";
      applyTheme(d);
      try { localStorage.setItem("theme", d ? "dark" : "light"); } catch (e) {}
    };
    /* Ak Jol: per-demo skin (own layout, fonts, colours) */
    if (S.skin && /^[a-z0-9-]+$/.test(S.skin)) {
      document.documentElement.classList.add("skin-" + S.skin);
      var sk = document.createElement("link"); sk.rel = "stylesheet"; sk.href = "assets/css/skin-" + S.skin + ".css";
      document.head.appendChild(sk);
    }
    var fams = [];
    if (T.headingFont) { fams.push(T.headingFont); root.setProperty("--font-head", '"' + T.headingFont + '", serif'); }
    if (T.bodyFont) { fams.push(T.bodyFont); root.setProperty("--font-body", '"' + T.bodyFont + '", system-ui, sans-serif'); }
    if (fams.length) {
      var lk = document.createElement("link"); lk.rel = "stylesheet";
      lk.href = "https://fonts.googleapis.com/css2?" + fams.map(function (f) { return "family=" + f.replace(/ /g, "+") + ":wght@400;600;700;800"; }).join("&") + "&display=swap";
      document.head.appendChild(lk);
    }

    /* SEO */
    var seo = S.seo || {};
    document.title = seo.title || (B.name + (B.tagline ? " | " + B.tagline : ""));
    document.documentElement.lang = S.language || "en";
    setMeta("name", "description", seo.description || B.tagline);
    setMeta("property", "og:title", document.title);
    setMeta("property", "og:description", seo.description || B.tagline);
    setMeta("property", "og:type", "website");
    if (seo.shareImage || (S.hero && S.hero.image)) setMeta("property", "og:image", absUrl(seo.shareImage || S.hero.image));
    setMeta("name", "theme-color", (document.documentElement.dataset.theme === "dark" && TD ? TD.background : T.background) || "#ffffff");
    if (seo.favicon) { var fi = document.createElement("link"); fi.rel = "icon"; fi.href = seo.favicon; document.head.appendChild(fi); }

    var sections = [];
    var nav = [];
    function addNav(id, text) { nav.push({ id: id, text: text }); }

    /* about */
    if (S.about) {
      addNav("about", lbl("navAbout", "About"));
      var A = S.about;
      sections.push(
        '<section id="about"><div class="wrap about-grid"><div>' +
        '<span class="eyebrow">' + esc(A.eyebrow || lbl("navAbout", "About us")) + "</span>" +
        "<h2>" + esc(A.title) + "</h2>" +
        (A.text || []).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
        (A.stats && A.stats.length ? '<div class="stats">' + A.stats.map(function (s) { return '<div class="stat"><b>' + esc(s.value) + "</b><span>" + esc(s.label) + "</span></div>"; }).join("") + "</div>" : "") +
        "</div>" + (A.image ? '<img src="' + esc(A.image) + '" alt="' + esc(A.imageAlt || A.title) + '" loading="lazy" width="800" height="600">' : "") +
        "</div></section>");
    }

    /* why us */
    if (S.features && S.features.items && S.features.items.length) {
      var F = S.features;
      sections.push(
        '<section class="alt" id="why"><div class="wrap center">' +
        '<span class="eyebrow">' + esc(F.eyebrow || "Why travel with us") + "</span><h2>" + esc(F.title) + "</h2>" +
        (F.intro ? '<p class="lead">' + esc(F.intro) + "</p>" : "") +
        '<div class="features" style="text-align:left">' +
        F.items.map(function (f) { return '<div class="feature"><div class="ico">' + icon(f.icon) + "</div><h3>" + esc(f.title) + "</h3><p>" + esc(f.text) + "</p></div>"; }).join("") +
        "</div></div></section>");
    }

    /* tours */
    if (S.tours && S.tours.length) {
      addNav("tours", lbl("navTours", "Tours"));
      var TI = S.toursIntro || {};
      sections.push(
        '<section id="tours"><div class="wrap"><div class="center">' +
        '<span class="eyebrow">' + esc(TI.eyebrow || lbl("navTours", "Tours")) + "</span><h2>" + esc(TI.title || "Our tours") + "</h2>" +
        (TI.text ? '<p class="lead">' + esc(TI.text) + "</p>" : "") + "</div>" +
        '<div class="tours">' + S.tours.map(tourCard).join("") + "</div>" +
        (TI.note ? '<p class="center" style="margin-top:1.5rem;color:var(--muted);font-size:.92rem">' + esc(TI.note) + "</p>" : "") +
        "</div></section>");
    }

    /* Ak Jol: route maps. A tour with route: { map: "<id>", stages: [...] } gets a map
       (geometry in assets/maps/<id>.js, made from real terrain data) with day stages,
       distances, climbs and an elevation profile. */
    var AR = window.AKROUTES || {};
    var routeTours = (S.tours || []).filter(function (t) { return t.route && AR[t.route.map]; });
    if (routeTours.length) {
      addNav("routes", lbl("navRoutes", "Routes"));
      var RI = S.routesIntro || {};
      var lang = S.language === "ru" ? "ru" : "en";
      var num = function (n) { return Number(n).toLocaleString(lang === "ru" ? "ru-RU" : "en-US"); };
      var km = lbl("km", "km"), mU = lbl("m", "m");
      var tabs = routeTours.length > 1 ? '<div class="rt-tabs" role="tablist">' + routeTours.map(function (t, i) {
        return '<button type="button" role="tab" data-rt="' + i + '" aria-selected="' + (i === 0) + '">' + esc(t.route.tab || t.name) + "</button>";
      }).join("") + "</div>" : "";
      var panels = routeTours.map(function (t, i) {
        var G = AR[t.route.map], st = t.route.stages || t.itinerary || [], pace = t.route.pace || "walk", rl = t.route.rowLabels || [];
        var legs = G.legs, totKm = 0, totUp = 0, hi = 0;
        // back: true = out and back the same way (one drawn leg, a second row for the return)
        var rowsL = t.route.back ? [legs[0], { day: 2, km: legs[0].km, up: legs[0].down, down: legs[0].up, maxEle: legs[0].maxEle, leg: 0 }] : legs;
        rowsL.forEach(function (L) { totKm += L.km; totUp += L.up; if (L.maxEle > hi) hi = L.maxEle; });
        var pct = function (x, y) { return "left:" + (x / G.w * 100).toFixed(2) + "%;top:" + (y / G.h * 100).toFixed(2) + "%"; };
        var hours = function (L) { // Naismith-style estimate: walking 4 km/h + 1 h per 600 m up; riding 6 km/h + 1 h per 900 m
          var h = pace === "ride" ? L.km / 6 + L.up / 900 : L.km / 4 + L.up / 600;
          var lo = Math.max(1, Math.round(h)), hiH = lo + 1;
          return lo + "–" + hiH + " " + lbl("hours", "h");
        };
        var svg = '<svg class="rm-ov" viewBox="0 0 ' + G.w + " " + G.h + '" preserveAspectRatio="none" aria-hidden="true">' +
          (G.rivers || []).map(function (r) { return '<path class="rm-river r' + r[0] + '" d="' + r[1] + '"/>'; }).join("") +
          legs.map(function (L, k) { return '<path class="rm-halo" d="' + L.path + '"/>'; }).join("") +
          (G.water ? '<path class="rm-water" d="' + G.water + '"/>' : "") +
          legs.map(function (L, k) { return '<path class="rm-route" data-leg="' + k + '" d="' + L.path + '"/>'; }).join("") +
          "</svg>";
        var pins = "";
        legs.forEach(function (L, k) {
          pins += t.route.back ? '<span class="rm-pin rm-end rm-start" style="' + pct(L.start[0], L.start[1]) + '"></span>'
            : '<span class="rm-pin rm-day" data-leg="' + k + '" style="' + pct(L.start[0], L.start[1]) + '">' + L.day + "</span>";
          if (k === legs.length - 1 && !t.route.loop) pins += '<span class="rm-pin rm-end" style="' + pct(L.end[0], L.end[1]) + '"></span>';
          var dist = function (a) { return Math.hypot(a[0] - L.hi[0], a[1] - L.hi[1]); };
          var nb = dist(L.start) < dist(L.end) ? L.start : L.end, pside = "";
          if (dist(nb) < G.w * 0.09) pside = nb[0] < L.hi[0] ? " pr" : " pl"; // keep the height clear of a nearby day marker
          if (L.maxEle - Math.max(L.eleStart, L.eleEnd) > 150 && dist(nb) > G.w * 0.025) pins += '<span class="rm-pin rm-pass' + pside + '" data-leg="' + k + '" style="' + pct(L.hi[0], L.hi[1]) + '"><i></i><em>' + num(L.maxEle) + " " + mU + "</em></span>";
        });
        (G.labels || []).forEach(function (lb) {
          var txt = lb[lang] || lb.en;
          if (!txt) return;
          var side = lb.side; // keep labels inside the map near its edges
          if (side === "r" && lb.x / G.w > 0.74) side = "l"; else if (side === "l" && lb.x / G.w < 0.26) side = "r";
          if (side === "t" && lb.y / G.h < 0.08) side = "b"; else if (side === "b" && lb.y / G.h > 0.92) side = "t";
          pins += '<span class="rm-lbl k-' + esc(lb.kind || "place") + (side ? " s-" + esc(side) : "") + '" style="' + pct(lb.x, lb.y) + '">' + esc(txt) +
            (lb.ele ? "<small>" + num(lb.ele) + " " + mU + "</small>" : "") + "</span>";
        });
        var scale = G.scale ? '<div class="rm-scale"><i style="width:' + (G.scale.px / G.w * 100).toFixed(2) + '%"></i><span>' + G.scale.km + " " + km + "</span></div>" : "";
        var map = '<figure class="rm"><div class="rm-canvas" style="aspect-ratio:' + G.w + "/" + G.h + '">' +
          '<img class="rm-relief" src="' + esc(G.base) + '-relief.jpg" alt="" loading="lazy" width="' + G.w + '" height="' + G.h + '">' +
          '<div class="rm-contours" style="-webkit-mask-image:url(' + esc(G.base) + "-contours.svg);mask-image:url(" + esc(G.base) + '-contours.svg)"></div>' +
          svg + pins + '<span class="rm-north" aria-hidden="true">N</span>' + scale + "</div>" +
          '<figcaption>' + esc(lbl("routeNote", "Approximate route on real terrain. The exact path depends on weather and the group.")) + ' <span class="rm-credit">' + esc(lbl("routeCredit", "Terrain: SRTM, AWS Terrain Tiles.")) + "</span></figcaption></figure>";
        // stage list: one row per day; days without a leg (arrival, rest) show text only
        var maxDay = Math.max(st.length, rowsL[rowsL.length - 1].day);
        var rows = "";
        for (var d = 1; d <= maxDay; d++) {
          var k = -1; rowsL.forEach(function (L, j) { if (L.day === d) k = j; });
          var L = rowsL[k], legIdx = L && L.leg != null ? L.leg : k;
          rows += "<li" + (k >= 0 ? ' data-leg="' + legIdx + '" tabindex="0"' : ' class="rest"') + '><span class="st-day">' + esc(rl[d - 1] || lbl("day", "Day") + " " + d) + "</span>" +
            '<span class="st-text">' + esc(st[d - 1] || "") + "</span>" +
            (L ? '<span class="st-num">' + String(L.km).replace(".", lang === "ru" ? "," : ".") + " " + km + " · ↑ " + num(L.up) + " " + mU + " · ↓ " + num(L.down) + " " + mU + " · " + hours(L) + "</span>" : "") + "</li>";
        }
        // elevation profile
        var P = [].concat.apply([], G.profile), pk = P[P.length - 1][0], eMin = Infinity, eMax = 0;
        P.forEach(function (p) { eMin = Math.min(eMin, p[1]); eMax = Math.max(eMax, p[1]); });
        var lo = Math.floor(eMin / 500) * 500, top = Math.ceil(eMax / 500) * 500;
        var px = function (p) { return (p[0] / pk * 600).toFixed(1) + "," + (100 - (p[1] - lo) / (top - lo) * 92).toFixed(1); };
        var line = P.map(px).join(" ");
        var seps = G.profile.slice(1).map(function (seg) { var x = (seg[0][0] / pk * 600).toFixed(1); return '<line x1="' + x + '" x2="' + x + '" y1="0" y2="100"/>'; }).join("");
        var prof = '<div class="rt-prof"><svg viewBox="0 0 600 100" preserveAspectRatio="none" aria-hidden="true">' + seps +
          '<polygon points="0,100 ' + line + ' 600,100"/><polyline points="' + line + '"/></svg>' +
          '<span class="pf-top">' + num(top) + " " + mU + '</span><span class="pf-lo">' + num(lo) + " " + mU + "</span></div>";
        var totals = '<dl class="rt-tot"><div><dt>' + esc(lbl("distance", "Distance")) + "</dt><dd>" + Math.round(totKm) + " " + km + "</dd></div>" +
          "<div><dt>" + esc(lbl("ascent", "Total climb")) + "</dt><dd>" + num(Math.round(totUp / 50) * 50) + " " + mU + "</dd></div>" +
          "<div><dt>" + esc(lbl("highPoint", "Highest point")) + "</dt><dd>" + num(hi) + " " + mU + "</dd></div></dl>";
        return '<div class="rt-panel" data-rt="' + i + '"' + (i ? " hidden" : "") + ">" + map +
          '<div class="rt-info"><h3>' + esc(t.name) + "</h3>" + (t.duration ? '<p class="rt-dur">' + esc(t.duration) + "</p>" : "") + totals +
          '<ol class="rt-stages' + (rl.length ? " wide" : "") + '">' + rows + "</ol>" + prof + "</div></div>";
      }).join("");
      sections.push(
        '<section id="routes" class="routes-sec"><div class="wrap"><div class="center">' +
        '<span class="eyebrow">' + esc(RI.eyebrow || lbl("navRoutes", "Routes")) + "</span><h2>" + esc(RI.title || "Route maps") + "</h2>" +
        (RI.text ? '<p class="lead">' + esc(RI.text) + "</p>" : "") + "</div>" + tabs + panels + "</div></section>");
    }

    function tourCard(t) {
      var msg = fill(lbl("tourWhatsappMessage", "Hello {business}! I'm interested in the \"{tour}\" tour. Is it available on my dates?"), { business: B.name, tour: t.name });
      var meta = [t.duration, t.difficulty, t.groupSize].filter(Boolean).map(function (m) { return "<li>" + esc(m) + "</li>"; }).join("");
      var more = "";
      if ((t.itinerary && t.itinerary.length) || (t.includes && t.includes.length) || (t.excludes && t.excludes.length) || (t.dates && t.dates.length)) {
        more = '<details class="more"><summary>' + esc(lbl("tourDetails", "Itinerary & what's included")) + "</summary>" +
          (t.itinerary && t.itinerary.length ? "<h4>" + esc(lbl("itinerary", "Itinerary")) + "</h4><ol>" + t.itinerary.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + "</ol>" : "") +
          (t.includes && t.includes.length ? "<h4>" + esc(lbl("included", "Included")) + "</h4><ul>" + t.includes.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + "</ul>" : "") +
          (t.excludes && t.excludes.length ? "<h4>" + esc(lbl("notIncluded", "Not included")) + "</h4><ul>" + t.excludes.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + "</ul>" : "") +
          (t.dates && t.dates.length ? "<h4>" + esc(lbl("dates", "Dates")) + "</h4><ul>" + t.dates.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + "</ul>" : "") +
          "</details>";
      }
      return '<article class="tour"><div class="tour-img">' +
        '<img src="' + esc(t.image) + '" alt="' + esc(t.imageAlt || t.name) + '" loading="lazy" width="600" height="400">' +
        (t.tag ? '<span class="tag">' + esc(t.tag) + "</span>" : "") + "</div>" +
        '<div class="tour-body"><h3>' + esc(t.name) + "</h3>" +
        (meta ? '<ul class="meta">' + meta + "</ul>" : "") +
        (t.summary ? "<p>" + esc(t.summary) + "</p>" : "") +
        (t.route && (window.AKROUTES || {})[t.route.map] ? '<a class="rt-link" href="#routes" data-rt-tour="' + esc(t.name) + '">' + esc(lbl("seeRoute", "Route map")) + " →</a>" : "") + more +
        '<div class="price">' + (t.price !== undefined && t.price !== "" ? (typeof t.price === "number" ? '<span>' + esc(lbl("from", "from")) + "</span>" : "") + "<b>" + money(t.price, cur) + "</b>" : "") +
        (t.priceNote ? "<span>" + esc(t.priceNote) + "</span>" : "") + "</div>" +
        '<div class="tour-actions"><a class="btn btn-wa" target="_blank" rel="noopener" href="' + esc(waLink(wa, msg)) + '">' + WA_SVG + esc(lbl("bookWhatsapp", "WhatsApp")) + "</a>" +
        '<a class="btn btn-dark" href="#contact" data-tour="' + esc(t.name) + '">' + esc(lbl("enquire", "Enquire")) + "</a></div>" +
        "</div></article>";
    }

    /* gallery */
    if (S.gallery && S.gallery.length) {
      addNav("gallery", lbl("navGallery", "Gallery"));
      sections.push(
        '<section class="alt" id="gallery"><div class="wrap center">' +
        '<span class="eyebrow">' + esc(lbl("navGallery", "Gallery")) + "</span><h2>" + esc(S.galleryTitle || "Moments from the trail") + "</h2>" +
        '<div class="gallery">' + S.gallery.map(function (g, i) {
          return '<button type="button" data-i="' + i + '" aria-label="' + esc(lbl("openPhoto", "Open photo")) + '"><img src="' + esc(g.src) + '" alt="' + esc(g.alt || "") + '" loading="lazy" width="400" height="400"></button>';
        }).join("") + "</div></div></section>");
    }

    /* reviews */
    if (S.reviews && S.reviews.items && S.reviews.items.length) {
      addNav("reviews", lbl("navReviews", "Reviews"));
      var R = S.reviews;
      var sum = R.summary;
      sections.push(
        '<section id="reviews"><div class="wrap center">' +
        '<span class="eyebrow">' + esc(lbl("navReviews", "Reviews")) + "</span><h2>" + esc(R.title || "What our guests say") + "</h2>" +
        (sum ? '<a class="rating-summary" ' + (sum.url ? 'href="' + esc(sum.url) + '" target="_blank" rel="noopener"' : "") + '><span class="stars">★★★★★</span><b>' + esc(sum.score) + "</b><span>" + esc(sum.text) + "</span></a>" : "") +
        '<div class="reviews" style="text-align:left">' + R.items.map(function (r) {
          var n = Math.max(0, Math.min(5, Math.round(r.rating || 5)));
          return '<figure class="review"><span class="stars" aria-label="' + n + ' out of 5">' + "★★★★★".slice(0, n) + "</span><blockquote>“" + esc(r.text) + "”</blockquote>" +
            "<figcaption>" + esc(r.name) + "<span>" + esc([r.from, r.date, r.source].filter(Boolean).join(" · ")) + "</span></figcaption></figure>";
        }).join("") + "</div></div></section>");
    }

    /* faq */
    if (S.faq && S.faq.length) {
      addNav("faq", lbl("navFaq", "FAQ"));
      sections.push(
        '<section class="alt" id="faq"><div class="wrap"><div class="center"><span class="eyebrow">' + esc(lbl("navFaq", "FAQ")) + "</span><h2>" + esc(S.faqTitle || "Good to know") + "</h2></div>" +
        '<div class="faq">' + S.faq.map(function (f) { return "<details><summary>" + esc(f.q) + "</summary><p>" + esc(f.a) + "</p></details>"; }).join("") + "</div></div></section>");
    }

    /* CTA band */
    if (S.cta) {
      sections.push('<section class="cta-band"><div class="wrap"><h2>' + esc(S.cta.title) + "</h2><p>" + esc(S.cta.text) + "</p>" +
        '<a class="btn btn-primary" target="_blank" rel="noopener" href="' + esc(waLink(wa, waDefault)) + '">' + WA_SVG + esc(S.cta.button || lbl("chatWhatsapp", "Chat on WhatsApp")) + "</a></div></section>");
    }

    /* contact + map */
    addNav("contact", lbl("navContact", "Contact"));
    var C = S.contact || {};
    var mapHtml;
    var M = S.map || {};
    if (M.embedUrl || M.query || (M.lat && M.lng)) {
      var src = M.embedUrl || ("https://maps.google.com/maps?q=" + encodeURIComponent(M.query || (M.lat + "," + M.lng)) + "&z=" + (M.zoom || 12) + "&output=embed");
      mapHtml = '<iframe title="' + esc(lbl("mapTitle", "Map")) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="' + esc(src) + '"></iframe>';
    } else {
      mapHtml = '<div class="map-placeholder">Add your location in config.js (map section).</div>';
    }
    var tourOpts = (S.tours || []).map(function (t) { return "<option>" + esc(t.name) + "</option>"; }).join("");
    sections.push(
      '<section id="contact"><div class="wrap"><div class="center"><span class="eyebrow">' + esc(lbl("navContact", "Contact")) + "</span><h2>" + esc(C.title || "Plan your trip") + "</h2>" +
      (C.text ? '<p class="lead">' + esc(C.text) + "</p>" : "") + "</div>" +
      '<div class="contact-grid"><div class="contact-card"><ul class="contact-list">' +
      (wa ? '<li>' + icon("chat") + '<div><a target="_blank" rel="noopener" href="' + esc(waLink(wa, waDefault)) + '">WhatsApp ' + esc(B.whatsappDisplay || B.phone || wa) + "</a></div></li>" : "") +
      (B.phone ? "<li>" + icon("phone") + '<div><a href="tel:+' + digits(B.phone) + '">' + esc(B.phone) + "</a></div></li>" : "") +
      (B.email ? "<li>" + icon("mail") + '<div><a href="mailto:' + esc(B.email) + '">' + esc(B.email) + "</a></div></li>" : "") +
      (B.address ? "<li>" + icon("pin") + "<div>" + esc(B.address) + "</div></li>" : "") +
      (C.hours ? "<li>" + icon("clock") + "<div>" + esc(C.hours) + "</div></li>" : "") +
      (C.languages ? "<li>" + icon("globe") + "<div>" + esc(C.languages) + "</div></li>" : "") +
      "</ul>" +
      '<form class="form" id="enquiry" novalidate>' +
      '<label>' + esc(lbl("formName", "Your name")) + '<input name="name" required autocomplete="name"></label>' +
      (tourOpts ? '<label>' + esc(lbl("formTour", "Tour")) + '<select name="tour"><option value="">' + esc(lbl("formTourAny", "Not sure yet")) + "</option>" + tourOpts + "</select></label>" : "") +
      '<div class="row"><label>' + esc(lbl("formDate", "Preferred date")) + '<input name="date" type="date"></label>' +
      '<label>' + esc(lbl("formPeople", "People")) + '<input name="people" type="number" min="1" value="2"></label></div>' +
      '<label>' + esc(lbl("formMessage", "Message")) + '<textarea name="message" rows="3"></textarea></label>' +
      '<button class="btn btn-wa btn-block" type="submit">' + WA_SVG + esc(lbl("formSend", "Send via WhatsApp")) + "</button>" +
      (B.email ? '<button class="btn btn-dark btn-block" type="button" id="send-email">' + esc(lbl("formSendEmail", "Send by email instead")) + "</button>" : "") +
      "</form></div>" +
      '<div class="map">' + mapHtml + "</div></div></div></section>");

    /* header + hero */
    var H = S.hero || {};
    var brandInner = (B.logo ? '<img src="' + esc(B.logo) + '" alt="">' : "") + "<span>" + esc(B.logoText || B.name) + "</span>";
    var navLinks = nav.map(function (n) { return '<li><a href="#' + n.id + '">' + esc(n.text) + "</a></li>"; }).join("");
    var header =
      '<header class="site-header" id="top-bar"><div class="wrap nav">' +
      '<a class="brand" href="#top">' + brandInner + "</a>" +
      '<ul class="nav-links">' + navLinks + "</ul>" +
      '<div class="nav-end">' +
      (demo ? '<a class="lang-toggle" id="lang-toggle" href="?' + esc(langSwitchQuery()) + '" hreflang="' + (demoLang === "en" ? "ru" : "en") + '" title="' + (demoLang === "en" ? "Русская версия" : "English version") + '">' + (demoLang === "en" ? "RU" : "EN") + "</a>" : "") +
      (TD ? '<button class="theme-toggle" id="theme-toggle" type="button" aria-label="' + esc(lbl("themeToggle", "Light / dark")) + '" title="' + esc(lbl("themeToggle", "Light / dark")) + '">' +
        '<svg class="i-moon" viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>' +
        '<svg class="i-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></button>' : "") +
      '<a class="btn btn-primary" href="' + esc(waLink(wa, waDefault)) + '" target="_blank" rel="noopener">' + esc(lbl("bookNow", "Book now")) + "</a>" +
      '<button class="menu-btn" aria-label="Menu" aria-expanded="false" id="menu-btn"><svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg></button>' +
      "</div>" +
      '</div><nav class="mobile-menu" id="mobile-menu">' + nav.map(function (n) { return '<a href="#' + n.id + '">' + esc(n.text) + "</a>"; }).join("") + "</nav></header>";
    var hero =
      '<section class="hero" id="top" style="background-image:url(\'' + esc(H.image) + '\')"><div class="wrap">' +
      (H.eyebrow ? '<span class="eyebrow" style="color:#fff;opacity:.9">' + esc(H.eyebrow) + "</span>" : "") +
      "<h1>" + esc(H.title || B.name) + "</h1>" + (H.subtitle ? "<p>" + esc(H.subtitle) + "</p>" : "") +
      '<div class="hero-actions"><a class="btn btn-primary" href="#tours">' + esc(H.primaryButton || lbl("seeTours", "See tours & prices")) + "</a>" +
      '<a class="btn btn-outline" target="_blank" rel="noopener" href="' + esc(waLink(wa, waDefault)) + '">' + WA_SVG + esc(H.secondaryButton || lbl("chatWhatsapp", "Chat on WhatsApp")) + "</a></div>" +
      (H.badges && H.badges.length ? '<ul class="badges">' + H.badges.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul>" : "") +
      "</div></section>";

    /* footer */
    var so = S.social || {};
    var socialHtml = Object.keys(so).filter(function (k) { return so[k]; }).map(function (k) {
      return '<a href="' + esc(so[k]) + '" target="_blank" rel="noopener" aria-label="' + esc(k) + '"><svg viewBox="0 0 24 24">' + (SOCIAL[k] || SOCIAL.google) + "</svg></a>";
    }).join("");
    var year = new Date().getFullYear();
    var footer =
      '<footer><div class="wrap footer-grid"><div><div class="brand" style="color:#fff;margin-bottom:.6rem">' + brandInner + "</div>" +
      "<p>" + esc(S.footer && S.footer.text || B.tagline) + "</p>" + (socialHtml ? '<div class="social">' + socialHtml + "</div>" : "") + "</div>" +
      "<div><b style=\"color:#fff\">" + esc(lbl("navTours", "Tours")) + "</b><br>" + (S.tours || []).slice(0, 6).map(function (t) { return '<a href="#tours" style="text-decoration:none;opacity:.85">' + esc(t.name) + "</a>"; }).join("<br>") + "</div>" +
      "<div><b style=\"color:#fff\">" + esc(lbl("navContact", "Contact")) + "</b><br>" + esc(B.phone || "") + "<br>" + esc(B.email || "") +
      (S.footer && S.footer.legal ? "<br><small>" + esc(S.footer.legal) + "</small>" : "") + "</div></div>" +
      '<div class="wrap" style="margin-top:24px;opacity:.7;font-size:.82rem">© ' + year + " " + esc(B.legalName || B.name) + (S.footer && S.footer.credit ? " · " + S.footer.credit : "") + "</div></footer>";

    var floatBtn = wa ? '<a class="wa-float" href="' + esc(waLink(wa, waDefault)) + '" target="_blank" rel="noopener" aria-label="WhatsApp">' + WA_SVG + "</a>" : "";
    var lightbox = '<div class="lightbox" id="lightbox" role="dialog" aria-modal="true"><button class="lb-close" aria-label="Close">×</button><button class="lb-nav lb-prev" aria-label="Previous">‹</button><img alt=""><button class="lb-nav lb-next" aria-label="Next">›</button><div class="lb-caption"></div></div>';

    app.innerHTML = header + "<main>" + hero + sections.join("") + "</main>" + footer + floatBtn + lightbox;

    addSchema(S, B, cur);
    wire(S, B, wa);
  }

  function setMeta(attr, key, val) {
    if (!val) return;
    var m = document.querySelector("meta[" + attr + '="' + key + '"]');
    if (!m) { m = document.createElement("meta"); m.setAttribute(attr, key); document.head.appendChild(m); }
    m.setAttribute("content", val);
  }
  function absUrl(u) { try { return new URL(u, location.href).href; } catch (e) { return u; } }

  function addSchema(S, B, cur) {
    var data = {
      "@context": "https://schema.org", "@type": "TravelAgency",
      name: B.name, description: (S.seo && S.seo.description) || B.tagline,
      telephone: B.phone, email: B.email, address: B.address, url: location.origin + location.pathname,
      image: S.hero && S.hero.image ? absUrl(S.hero.image) : undefined,
      sameAs: Object.keys(S.social || {}).map(function (k) { return S.social[k]; }).filter(Boolean),
      makesOffer: (S.tours || []).filter(function (t) { return typeof t.price === "number"; }).map(function (t) {
        return { "@type": "Offer", name: t.name, price: t.price, priceCurrency: cur.code || "USD" };
      })
    };
    if (S.reviews && S.reviews.summary && S.reviews.summary.count) {
      data.aggregateRating = { "@type": "AggregateRating", ratingValue: S.reviews.summary.score, reviewCount: S.reviews.summary.count };
    }
    var sc = document.createElement("script"); sc.type = "application/ld+json"; sc.textContent = JSON.stringify(data);
    document.head.appendChild(sc);
  }

  function wire(S, B, wa) {
    var bar = document.getElementById("top-bar");
    var onScroll = function () { bar.classList.toggle("solid", window.scrollY > 40 || menu.classList.contains("open")); };
    var menu = document.getElementById("mobile-menu");
    var tt = document.getElementById("theme-toggle");
    if (tt) tt.addEventListener("click", function () { window.__akTheme(); });
    var mb = document.getElementById("menu-btn");
    mb.addEventListener("click", function () {
      var o = menu.classList.toggle("open"); mb.setAttribute("aria-expanded", o); onScroll();
    });
    menu.addEventListener("click", function (e) { if (e.target.tagName === "A") { menu.classList.remove("open"); onScroll(); } });
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

    /* "Enquire" on a tour preselects it in the form */
    document.querySelectorAll("[data-tour]").forEach(function (a) {
      a.addEventListener("click", function () {
        var sel = document.querySelector('#enquiry select[name="tour"]');
        if (sel) sel.value = a.getAttribute("data-tour");
      });
    });

    /* enquiry form -> WhatsApp or email (no server needed) */
    var form = document.getElementById("enquiry");
    /* route maps: tabs, card links, highlight a day's leg */
    var rsec = document.getElementById("routes");
    if (rsec) {
      var showRt = function (i) {
        rsec.querySelectorAll(".rt-panel").forEach(function (p) { p.hidden = p.getAttribute("data-rt") !== String(i); });
        rsec.querySelectorAll(".rt-tabs button").forEach(function (b) { b.setAttribute("aria-selected", b.getAttribute("data-rt") === String(i)); });
      };
      rsec.querySelectorAll(".rt-tabs button").forEach(function (b) { b.addEventListener("click", function () { showRt(b.getAttribute("data-rt")); }); });
      var names = (S.tours || []).filter(function (t) { return t.route && (window.AKROUTES || {})[t.route.map]; }).map(function (t) { return t.name; });
      document.querySelectorAll("[data-rt-tour]").forEach(function (a) {
        a.addEventListener("click", function () { var i = names.indexOf(a.getAttribute("data-rt-tour")); if (i >= 0) showRt(i); });
      });
      rsec.querySelectorAll(".rt-panel").forEach(function (p) {
        var hl = function (k) {
          p.classList.toggle("hl", k != null);
          p.querySelectorAll("[data-leg]").forEach(function (el) { el.classList.toggle("on", el.getAttribute("data-leg") === k); });
        };
        p.querySelectorAll(".rt-stages li[data-leg]").forEach(function (li) {
          var k = li.getAttribute("data-leg");
          li.addEventListener("mouseenter", function () { hl(k); });
          li.addEventListener("mouseleave", function () { hl(null); });
          li.addEventListener("focus", function () { hl(k); });
          li.addEventListener("blur", function () { hl(null); });
          li.addEventListener("click", function () { var on = li.classList.contains("on"); hl(on ? null : k); });
        });
      });
    }

    function compose() {
      var f = new FormData(form);
      var lines = [
        lbl("msgHello", "Hello") + " " + (B.name || "") + "!",
        lbl("msgName", "Name") + ": " + (f.get("name") || ""),
        f.get("tour") ? lbl("formTour", "Tour") + ": " + f.get("tour") : "",
        f.get("date") ? lbl("formDate", "Date") + ": " + f.get("date") : "",
        f.get("people") ? lbl("formPeople", "People") + ": " + f.get("people") : "",
        f.get("message") ? "\n" + f.get("message") : ""
      ];
      return lines.filter(Boolean).join("\n");
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var nm = form.elements["name"]; if (!nm.value.trim()) { nm.focus(); return; }
      window.open(waLink(wa, compose()), "_blank", "noopener");
    });
    var em = document.getElementById("send-email");
    if (em) em.addEventListener("click", function () {
      location.href = "mailto:" + B.email + "?subject=" + encodeURIComponent(lbl("msgSubject", "Tour enquiry") + (form.elements["tour"] && form.elements["tour"].value ? ": " + form.elements["tour"].value : "")) + "&body=" + encodeURIComponent(compose());
    });

    /* lightbox */
    var g = S.gallery || [];
    var lb = document.getElementById("lightbox");
    var img = lb.querySelector("img"), cap = lb.querySelector(".lb-caption"), idx = 0;
    function show(i) { idx = (i + g.length) % g.length; img.src = g[idx].src; img.alt = g[idx].alt || ""; cap.textContent = g[idx].alt || ""; lb.classList.add("open"); }
    function hide() { lb.classList.remove("open"); }
    document.querySelectorAll(".gallery button").forEach(function (b) { b.addEventListener("click", function () { show(+b.getAttribute("data-i")); }); });
    lb.querySelector(".lb-close").addEventListener("click", hide);
    lb.querySelector(".lb-prev").addEventListener("click", function () { show(idx - 1); });
    lb.querySelector(".lb-next").addEventListener("click", function () { show(idx + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) hide(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") hide(); if (e.key === "ArrowLeft") show(idx - 1); if (e.key === "ArrowRight") show(idx + 1);
    });
  }
})();
