(function () {
  var A = window.AGENCY, I = window.I18N, root = document.documentElement;
  var $ = function (s) { return document.querySelector(s); };
  var LANGS = ["ru", "en", "ky"];
  var lang = LANGS.indexOf(root.lang) > -1 ? root.lang : "ru";
  var t = function (k) { return I[lang][k] != null ? I[lang][k] : I.ru[k]; };
  // Текст из config.js на текущем языке: поле, полеEn или полеKy
  var tr = function (o, k) { var x = lang === "en" ? o[k + "En"] : lang === "ky" ? o[k + "Ky"] : null; return x || o[k]; };
  var money = function (n) { return "$" + Math.round(n).toLocaleString(lang === "en" ? "en-US" : "ru-RU"); };
  var wa = function (s) { return "https://wa.me/" + A.whatsapp + (s ? "?text=" + encodeURIComponent(s) : ""); };
  var nm = function (e) { return tr(e, "name"); };
  var form = $("#leadForm");

  function links() {
    $("#waLink").href = $("#waFloat").href = wa(t("hello"));
    $("#tgLink").href = "https://t.me/" + A.telegram;
    ["#waLink", "#waFloat", "#tgLink"].forEach(function (s) { $(s).target = "_blank"; $(s).rel = "noopener"; });
  }

  function render() {
    root.lang = lang;
    document.title = t("title");
    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) { el.innerHTML = t(el.dataset.i18nHtml); });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) { el.placeholder = t(el.dataset.i18nPh); });
    $(".hero-img").alt = t("heroAlt");
    $(".about img").alt = t("aboutAlt");
    var ls = $("#langSel"); ls.value = lang; ls.setAttribute("aria-label", t("langLabel")); ls.title = t("langLabel");
    links();
    document.querySelectorAll("[data-city]").forEach(function (el) { el.textContent = tr(A, "city"); });

    $("#demos").innerHTML = A.demos.map(function (d) {
      var title = tr(d, "title");
      return '<a class="demo" href="' + d.url + '" target="_blank" rel="noopener"><img src="' + d.img + '" alt="' + t("demoAlt") + title + '" loading="lazy">' +
        "<b>" + title + "</b><span>" + t("openDemo") + "</span></a>";
    }).join("");

    $("#priceVal").textContent = money(A.price);
    $("#includes").innerHTML = tr(A, "includes").map(function (i) { return "<li>" + i + "</li>"; }).join("");
    $("#afterNote").textContent = tr(A, "afterNote");
    $("#promo").textContent = A.firstClientsDiscount ? t("promo").replace("{d}", A.firstClientsDiscount) : "";

    var checked = Array.prototype.map.call(form.querySelectorAll("input[name=extras]:checked"), function (c) { return c.value; });
    $("#extras").innerHTML = A.extras.filter(function (e) { return e.id !== "lang"; }).map(function (e) {
      return '<label><input type="checkbox" name="extras" value="' + e.id + '"' + (checked.indexOf(e.id) > -1 ? " checked" : "") + "> " + nm(e) + " <small>+" + money(e.price) + "</small></label>";
    }).join("");
    syncTheme();
    calc();
  }

  $("#footLinks").innerHTML =
    '<a href="https://instagram.com/' + A.instagram + '" target="_blank" rel="noopener">Instagram</a>' +
    '<a href="https://t.me/' + A.telegram + '" target="_blank" rel="noopener">Telegram</a>' +
    '<a href="mailto:' + A.email + '">' + A.email + "</a>";

  function calc() {
    var langs = +form.langs.value || 2, tours = Math.max(1, +form.tours.value || 1), total = A.price;
    var langExtra = A.extras.filter(function (e) { return e.id === "lang"; })[0];
    if (langs > 2) total += (langs - 2) * langExtra.price;
    if (tours > A.includedTours) total += (tours - A.includedTours) * A.extraTourPrice;
    var chosen = A.extras.filter(function (e) { return form.querySelector('input[name=extras][value="' + e.id + '"]:checked'); });
    chosen.forEach(function (e) { total += e.price; });
    $("#estimate").textContent = money(total);
    $("#estimateNote").textContent = A.firstClientsDiscount ? t("forFirst") + money(total * (1 - A.firstClientsDiscount / 100)) : "";
    return { total: total, chosen: chosen, langs: langs, tours: tours };
  }
  form.addEventListener("input", calc);
  form.addEventListener("change", calc);

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var msg = $("#formMsg"); msg.className = "form-msg"; msg.textContent = "";
    var bad = ["name", "contact"].filter(function (n) { var el = form[n], x = !el.value.trim(); el.classList.toggle("invalid", x); return x; });
    if (bad.length) { msg.className = "form-msg err"; msg.textContent = t("errReq"); form[bad[0]].focus(); return; }
    if (form.botcheck.value) return;

    var s = calc();
    // Заявка всегда приходит на русском, на каком бы языке ни был сайт
    var text = [
      "Заявка с сайта " + A.brand + (lang === "en" ? " (английская версия)" : lang === "ky" ? " (кыргызская версия)" : ""),
      "Имя: " + form.name.value,
      "Компания: " + (form.company.value || "—"),
      "Контакт: " + form.contact.value,
      "Instagram/сайт: " + (form.links.value || "—"),
      "Туров: " + s.tours + ", языков: " + s.langs,
      "Дополнительно: " + (s.chosen.map(function (c) { return c.name; }).join(", ") || "—"),
      "Пожелания: " + (form.wishes.value || "—"),
      "Ориентировочно: $" + Math.round(s.total)
    ].join("\n");
    form.estimate.value = "$" + Math.round(s.total);
    form.extras_list.value = s.chosen.map(function (c) { return c.name; }).join(", ") || "—";
    form.summary.value = text;

    var btn = form.querySelector("button[type=submit]"); btn.disabled = true; btn.textContent = t("sending");
    fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(new FormData(form)).toString() })
      .then(function (r) { if (!r.ok) throw 0; })
      .then(function () {
        form.reset(); calc();
        msg.className = "form-msg ok";
        msg.innerHTML = t("sent").replace("{wa}", wa(text));
      })
      .catch(function () {
        window.open(wa(text), "_blank");
        msg.className = "form-msg ok";
        msg.innerHTML = t("fallback").replace("{wa}", wa(text));
      })
      .then(function () { btn.disabled = false; btn.textContent = t("fSend"); });
  });

  // Видео «Как мы работаем»: русская версия для ru/ky, английская для en
  // Беззвучный повтор в hero вместо фото: вертикальный на широких экранах, горизонтальный на телефоне
  var hv = $("#heroVid"), narrow = window.matchMedia("(max-width: 860px)");
  function heroSrc() {
    var s = "assets/video/hero-loop-" + (narrow.matches ? "h" : "v") + ".mp4";
    if (hv.getAttribute("src") !== s) { hv.src = s; hv.play().catch(function () {}); }
  }
  if (hv) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { hv.removeAttribute("autoplay"); hv.preload = "none"; }
    else { heroSrc(); (narrow.addEventListener ? narrow.addEventListener("change", heroSrc) : narrow.addListener(heroSrc)); }
  }
  var vm = $("#vmodal"), vp = $("#vplayer");
  function closeVideo() { vp.pause(); if (hv && !hv.hasAttribute("data-still")) hv.play().catch(function () {}); vm.hidden = true; document.body.style.overflow = ""; $("#videoBtn").focus(); }
  $("#videoBtn").addEventListener("click", function () {
    var tall = window.innerHeight > window.innerWidth;
    var src = "assets/video/how-it-works-" + (lang === "en" ? "en" : (tall ? "ru-v" : "ru")) + ".mp4";
    if (hv) hv.pause();
    if (vp.getAttribute("src") !== src) vp.src = src;
    vm.hidden = false; document.body.style.overflow = "hidden";
    vp.play().catch(function () {});
    $("#vclose").focus();
  });
  $("#vclose").addEventListener("click", closeVideo);
  vm.addEventListener("click", function (e) { if (e.target === vm) closeVideo(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !vm.hidden) closeVideo(); });

  // Язык
  $("#langSel").addEventListener("change", function () {
    lang = LANGS.indexOf(this.value) > -1 ? this.value : "ru";
    try { localStorage.setItem("lang", lang); } catch (e) {}
    render();
  });

  // Тема
  var tb = $("#themeBtn");
  function isDark() { return root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches; }
  function syncTheme() { var l = isDark() ? t("themeLight") : t("themeDark"); tb.setAttribute("aria-label", l); tb.title = l; }
  tb.addEventListener("click", function () {
    root.dataset.theme = isDark() ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
    syncTheme();
  });

  render();
})();
