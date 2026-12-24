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
  var form = $("#leadForm");
  var waForm = A.whatsappForm !== false; // открывать ли WhatsApp после отправки формы

  function links() {
    $("#waLink").href = $("#waFloat").href = $("#heroWa").href = wa(t("hello"));
    var ml = $("#mailLink"); if (ml) { ml.href = "mailto:" + A.email; ml.textContent = A.email; }
    ["#waLink", "#waFloat", "#heroWa"].forEach(function (s) { $(s).target = "_blank"; $(s).rel = "noopener"; });
  }

  function render() {
    root.lang = lang;
    document.title = t("title");
    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) { el.innerHTML = t(el.dataset.i18nHtml); });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) { el.placeholder = t(el.dataset.i18nPh); });
    var md = document.querySelector('meta[name="description"]'); if (md) md.content = t("metaDesc");
    $("#vclose").setAttribute("aria-label", t("close"));
    $("#vmodal").setAttribute("aria-label", t("videoLabel"));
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
    $(".hero-facts").textContent = t("heroFacts").replace("{p}", money(A.price));
    $("#includes").innerHTML = tr(A, "includes").map(function (i) { return "<li>" + i + "</li>"; }).join("");
    $("#afterNote").textContent = tr(A, "afterNote");
    $("#promo").textContent = A.firstClientsDiscount ? t("promo").replace("{d}", A.firstClientsDiscount) : "";

    syncTheme();
    calc();
  }

  $("#footLinks").innerHTML =
    '<a href="https://instagram.com/' + A.instagram + '" target="_blank" rel="noopener">Instagram</a>' +
    '<a href="https://wa.me/' + A.whatsapp + '" target="_blank" rel="noopener">WhatsApp</a>' +
    '<a href="mailto:' + A.email + '">' + A.email + "</a>";

  function calc() {
    if (+form.tours.value > 100) form.tours.value = 100;
    var langs = +form.langs.value || 2, tours = Math.min(100, Math.max(1, Math.round(+form.tours.value || 1))), total = A.price;
    var langExtra = A.extras.filter(function (e) { return e.id === "lang"; })[0];
    if (langs > 2) total += (langs - 2) * langExtra.price;
    if (tours > A.includedTours) total += (tours - A.includedTours) * A.extraTourPrice;
    $("#estimate").textContent = money(total);
    $("#estimateNote").textContent = A.firstClientsDiscount ? t("forFirst") + money(total * (1 - A.firstClientsDiscount / 100)) : "";
    return { total: total, langs: langs, tours: tours };
  }
  form.addEventListener("input", calc);
  form.addEventListener("change", calc);

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var msg = $("#formMsg"); msg.className = "form-msg"; msg.textContent = "";
    var bad = ["name", "contact"].filter(function (n) { var el = form[n], x = !el.value.trim(); el.classList.toggle("invalid", x); el.setAttribute("aria-invalid", x); return x; });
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
      "Пожелания: " + (form.wishes.value || "—"),
      "Ориентировочно: $" + Math.round(s.total)
    ].join("\n");
    form.estimate.value = "$" + Math.round(s.total);
    form.summary.value = text;

    var btn = form.querySelector("button[type=submit]"); btn.disabled = true; btn.textContent = t("sending");
    // Заявка уходит на почту (Web3Forms), а при whatsappForm: true ещё и в WhatsApp. WhatsApp открываем сразу,
    // пока идёт клик пользователя, иначе браузер заблокирует новое окно.
    if (waForm) window.open(wa(text), "_blank");
    var send = A.formKey ? fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        access_key: A.formKey,
        subject: "Заявка с сайта " + A.brand + ": " + form.name.value,
        from_name: A.brand,
        botcheck: "",
        name: form.name.value,
        company: form.company.value,
        contact: form.contact.value,
        links: form.links.value,
        tours: s.tours,
        langs: s.langs,
        wishes: form.wishes.value,
        estimate: form.estimate.value,
        message: text
      })
    }) : Promise.reject(0);
    send
      .then(function (r) { return r.json(); })
      .then(function (d) { if (!d || !d.success) throw 0; })
      .then(function () {
        form.reset(); calc();
        msg.className = "form-msg ok";
        msg.innerHTML = waForm ? t("sent").replace("{wa}", wa(text)) : t("sentMail");
      })
      .catch(function () {
        msg.className = waForm ? "form-msg ok" : "form-msg err";
        msg.innerHTML = waForm ? t("fallback").replace("{wa}", wa(text))
          : t("errSend").replace("{wa}", wa("")).split("{email}").join(A.email);
      })
      .then(function () { btn.disabled = false; btn.textContent = t("fSend"); });
  });

  // Видео «Как мы работаем»: русская версия для ru/ky, английская для en
  // Беззвучный повтор в hero вместо фото: вертикальный на широких экранах, горизонтальный на телефоне
  var hv = $("#heroVid");
  var saveData = navigator.connection && navigator.connection.saveData;
  if (hv) {
    if (saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { hv.removeAttribute("autoplay"); hv.preload = "none"; }
    else { hv.src = "assets/video/hero-loop-h.mp4?v=7"; hv.play().catch(function () {}); }
  }
  var vm = $("#vmodal"), vp = $("#vplayer");
  var behind = document.querySelectorAll("header, main, footer, #waFloat");
  function setInert(on) { behind.forEach(function (el) { if (on) el.setAttribute("inert", ""); else el.removeAttribute("inert"); }); }
  function closeVideo() { vp.pause(); if (hv && hv.src) hv.play().catch(function () {}); vm.hidden = true; setInert(false); document.body.style.overflow = ""; $("#videoBtn").focus(); }
  $("#videoBtn").addEventListener("click", function () {
    // На телефоне в портретной ориентации русская версия открывается вертикальной (9:16)
    var tall = lang !== "en" && window.matchMedia("(max-width: 860px) and (orientation: portrait)").matches;
    vp.classList.toggle("tall", tall);
    var src = "assets/video/how-it-works-" + (lang === "en" ? "en" : tall ? "ru-vertical" : "ru") + ".mp4?v=7";
    if (hv) hv.pause();
    if (vp.getAttribute("src") !== src) vp.src = src;
    vm.hidden = false; setInert(true); document.body.style.overflow = "hidden";
    vp.play().catch(function () {});
    $("#vclose").focus();
  });
  $("#vclose").addEventListener("click", closeVideo);
  vm.addEventListener("click", function (e) { if (e.target === vm) closeVideo(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !vm.hidden) closeVideo(); }, true);

  // Плавающая кнопка WhatsApp: прячем на первом экране и у формы, где ссылки и так есть
  var wf = $("#waFloat"), seen = {};
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { seen[e.target.id || "hero"] = e.isIntersecting; });
      wf.classList.toggle("off", !!(seen.hero || seen.request));
    });
    io.observe($(".hero")); io.observe($("#request"));
  }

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
