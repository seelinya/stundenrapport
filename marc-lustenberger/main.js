/* Marc Lustenberger – Seitenlogik */
(function () {
  "use strict";

  /* ------------------------------------------------------------------
     INHALTE ZUM PFLEGEN
     ------------------------------------------------------------------ */

  var CONTACT_EMAIL = "kontakt@marc-lustenberger.ch";

  // Sponsoren nach Kategorie, wie auf marc-lustenberger.ch.
  // url ist optional – ist sie gesetzt, wird das Logo verlinkt.
  var SPONSORS = [
    { tier: "Hauptsponsoren", main: true, items: [
      { name: "Convicta Treuhand AG", logo: "convicta.png" },
      { name: "Lehner Versand", logo: "lehner.png" }
    ]},
    { tier: "Co-Sponsoren", items: [
      { name: "Bucher Hasle", logo: "bucher.png" },
      { name: "Kia Bucher Hasle", logo: "kia-bucher.png" },
      { name: "Lehn Brennholz Service Entlebuch", logo: "lehn-holz.png" },
      { name: "Kunz Sportshop Willisau", logo: "kunz.png" },
      { name: "Bacher", logo: "bacher.png" },
      { name: "Transport AG Entlebuch", logo: "transport-entlebuch.png" }
    ]},
    { tier: "Ausrüster", items: [
      { name: "Syform Advanced Nutrition", logo: "syform.png" },
      { name: "Kunz Sportshop Willisau", logo: "kunz.png" },
      { name: "Alltex – bestickt.ch, bedruckt.ch", logo: "alltex.png" }
    ]},
    { tier: "Partner", items: [
      { name: "MedX Athletics", logo: "medx.png" },
      { name: "die Mobiliar, Generalagentur Willisau-Entlebuch", logo: "mobiliar.png" }
    ]},
    { tier: "Begleiter", items: [
      { name: "Kanton Luzern", logo: "kanton-luzern.png" },
      { name: "Spitzensport Schweizer Armee", logo: "spitzensport-armee.png" },
      { name: "In & Out Cross Athletics", logo: "cross-athletics.png" }
    ]},
    { tier: "Verbände", items: [
      { name: "Innerschweizer Schwingerverband", logo: "isv.png" },
      { name: "Entlebucher Schwingerverband", logo: "entlebucher-sv.png" },
      { name: "Luzerner Kantonaler Schwingerverband", logo: "lksv.png" }
    ]}
  ];

  // Fanartikel, wie auf marc-lustenberger.ch.
  // chf = Preis pro Stück; sizes = wählbare Grössen (leer = Einheitsgrösse).
  var PRODUCTS = [
    { id: "shirt", name: "T-Shirt", img: "fan-shirt.jpg", text: "Hochwertiges T-Shirt aus 100 % Baumwolle.", chf: 45, sizes: ["S", "M", "L", "XL", "XXL"], ship: "Versand CHF 5.00 bei 1 Shirt, ab 2 Shirts CHF 12.00" },
    { id: "cap-team", name: "Cap Team Lustenberger", img: "fan-cap-team.jpg", text: "Sehr hochwertiges Cap mit braunem Stick. Einheitsgrösse.", chf: 30, ship: "Versand CHF 12.00" },
    { id: "cap", name: "Cap", img: "fan-cap.jpg", text: "Sehr hochwertiges Cap mit beigem Stick. Einheitsgrösse.", chf: 30, ship: "Versand CHF 12.00" },
    { id: "kalender", name: "Jahreskalender 2026", img: "fan-kalender.jpg", text: "12 Bilder der Saison 2025, Frontseite handsigniert. A3.", chf: 25, ship: "Versand CHF 12.00" },
    { id: "autogramm", name: "Autogrammkarte", img: "fan-autogramm.jpg", text: "Frankiertes, adressiertes C5-Kuvert senden an: Marc Lustenberger, Buechmatt 2, 6166 Hasle.", chf: 0, ship: "gegen frankiertes Rückkuvert", noOrder: true }
  ];

  // Kalender: kommende Schwingfeste. Während der Saison wöchentlich pflegen (Datum JJJJ-MM-TT).
  // Beispiel: { date: "2027-05-09", name: "Luzerner Kantonales", place: "Ort LU" },
  var TERMINE = [];

  // Letzte Resultate (neueste zuerst) – erscheinen im Kalender unter den Terminen
  var RESULTATE = [
    { date: "2026-07-05", name: "Innerschweizer Schwingfest", place: "Arth", rank: "1a", note: "Festsieg" },
    { date: "2025-08-31", name: "Eidgenössisches", place: "Mollis", rank: "Kranz", note: "Eidgenosse" },
    { date: "2025-06-01", name: "Ob- und Nidwaldner Kantonales", place: "Sachseln", rank: "1.", note: "Erster Festsieg" }
  ];

  // News (neueste zuerst)
  var NEWS = [
    { date: "2026-07", img: "schultern.jpg", tag: "Festsieg", title: "Doppelsieg am Innerschweizer in Arth", text: "Gestellter Schlussgang gegen Samuel Schwyzer – zwei Festsieger.", url: "https://www.srf.ch/sport/mehr-sport/schwingen/innerschweizer-schwingfest-lustenberger-und-schwyzer-teilen-festsieg-in-arth", src: "SRF Sport" },
    { date: "2026", img: "team-essen.jpg", tag: "Heimat", title: "Empfang im Entlebuch", text: "Der Entlebucher Schwingerverband lädt zum Empfang.", url: "https://entlebucher-schwingerverband.ch/2026/empfang-marc-lustenberger/", src: "Entlebucher SV" },
    { date: "2025-06", img: "lupf.jpg", tag: "Interview", title: "Schwinger der Woche", text: "Nach dem ersten Kranzfestsieg in Sachseln.", url: "https://www.schlussgang.ch/aktuell/im-interview-marc-lustenberger-zum-ersten-kranzfestsieg", src: "Schlussgang" }
  ];

  // Instagram: neueste Beiträge automatisch anzeigen.
  // Instagram erlaubt kein direktes Auslesen ohne Zugang. Am einfachsten: kostenloses Konto bei behold.so,
  // Instagram verbinden, dort einen «JSON Feed» erstellen und die Feed-URL hier eintragen,
  // z. B. "https://feeds.behold.so/AbCdEf123". Leer = Platzhalter-Bilder mit Link aufs Profil.
  var INSTAGRAM_FEED_URL = "";
  var INSTAGRAM_PROFILE = "https://www.instagram.com/marc_lustenberger/";

  // Für das Bestellformular (form.js)
  window.MARC = { CONTACT_EMAIL: CONTACT_EMAIL, PRODUCTS: PRODUCTS };

  /* ------------------------------------------------------------------ */

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  // --- Header & Menü ----------------------------------------------------
  var head = document.getElementById("head");
  var burger = document.getElementById("burger");
  var menu = document.getElementById("menu");

  function setMenu(open) {
    burger.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("is-open", open);
    document.body.style.overflow = open ? "hidden" : "";
  }
  burger.addEventListener("click", function () { setMenu(burger.getAttribute("aria-expanded") !== "true"); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  var links = Array.prototype.slice.call(menu.querySelectorAll("a[href^='#']"));
  var targets = links.map(function (a) { return document.querySelector(a.getAttribute("href")); });
  var ticking = false, lastY = 0;
  function onScroll() {
    ticking = false;
    var y = window.scrollY || window.pageYOffset;
    head.classList.toggle("is-solid", y > 60);
    // Tablet & Handy: beim Runterscrollen ausblenden, beim Hochscrollen wieder zeigen
    var compact = window.matchMedia("(max-width: 1140px)").matches;
    var menuOpen = burger.getAttribute("aria-expanded") === "true";
    if (compact && !menuOpen && y > 120 && y > lastY + 4) head.classList.add("is-hidden");
    else if (!compact || menuOpen || y < lastY - 4 || y <= 120) head.classList.remove("is-hidden");
    lastY = y;
    var active = -1;
    targets.forEach(function (t, i) { if (t && t.getBoundingClientRect().top < window.innerHeight * .4) active = i; });
    links.forEach(function (a, i) { a.classList.toggle("is-active", i === active); });
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  // --- Sponsoren --------------------------------------------------------
  var tiers = document.getElementById("tiers");
  if (tiers) {
    var bento = el("div", "m-bento");
    var logoTile = function (s, cls, label) {
      var t = el(s.url ? "a" : "div", "m-bento__tile " + cls);
      if (s.url) { t.href = s.url; t.target = "_blank"; t.rel = "noopener"; }
      t.title = s.name;
      if (label) t.appendChild(el("span", "m-bento__label", label));
      var img = el("img"); img.src = "assets/logos/" + s.logo; img.alt = s.name; img.loading = "lazy"; img.decoding = "async";
      t.appendChild(img);
      return t;
    };
    SPONSORS.forEach(function (g, gi) {
      if (gi === 0) g.items.forEach(function (s) { bento.appendChild(logoTile(s, "m-bento__tile--main", "Hauptsponsor")); });
      else if (gi === 1) g.items.forEach(function (s) { bento.appendChild(logoTile(s, "m-bento__tile--co", "")); });
    });
    var cta = el("a", "m-bento__tile m-bento__cta");
    cta.href = "sponsoring.html";
    cta.appendChild(el("span", "m-bento__label", "Dein Platz"));
    cta.appendChild(el("strong", "", "Dein Logo hier?"));
    cta.appendChild(el("span", "m-bento__go", "Partner werden →"));
    bento.appendChild(cta);
    var rest = el("div", "m-bento__rest");
    SPONSORS.slice(2).forEach(function (g) {
      var col = el("div", "m-bento__group");
      col.appendChild(el("span", "m-bento__label", g.tier));
      var ul = el("ul");
      g.items.forEach(function (s) { var li = el("li"); li.appendChild(logoTile(s, "m-bento__tile--sm", "")); ul.appendChild(li); });
      col.appendChild(ul); rest.appendChild(col);
    });
    tiers.appendChild(el("p", "m-bento__intro", "Meine Sponsoren"));
    tiers.appendChild(bento);
    tiers.appendChild(rest);
  }

  // --- Kalender & News ------------------------------------------------
  var MONTHS = ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"];
  var MONTHS_LONG = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
  var cal = document.getElementById("kalender");
  if (cal) {
    var now = new Date(); var today = now.toISOString().slice(0, 10);
    var next = TERMINE.filter(function (t) { return t.date >= today; }).sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    var card = function (cls, d, kicker, name, place, badge) {
      var li = el("li", "m-ev " + cls);
      var p = d ? d.split("-") : [];
      var date = el("div", "m-ev__date");
      if (p.length === 3) { date.appendChild(el("b", "", String(parseInt(p[2], 10)))); date.appendChild(el("span", "", MONTHS[parseInt(p[1], 10) - 1] + " " + p[0])); }
      else date.appendChild(el("b", "m-ev__soon", "2027"));
      li.appendChild(date);
      var body = el("div", "m-ev__body");
      body.appendChild(el("span", "m-ev__kicker", kicker));
      body.appendChild(el("strong", "m-ev__name", name));
      if (place) body.appendChild(el("span", "m-ev__place", place));
      li.appendChild(body);
      if (badge) li.appendChild(el("span", "m-ev__badge", badge));
      cal.appendChild(li);
    };
    if (next.length) next.forEach(function (t, i) {
      var days = Math.round((new Date(t.date + "T12:00:00") - now) / 864e5);
      card("m-ev--next" + (i === 0 ? " m-ev--first" : ""), t.date, i === 0 ? (days <= 0 ? "Heute" : "In " + days + (days === 1 ? " Tag" : " Tagen")) : "Bald", t.name, t.place, i === 0 ? "Sei dabei" : "");
    });
    else card("m-ev--next m-ev--first", "", "Saison 2027", "Meine Schwingfeste folgen bald", "Sobald die Einteilungen feststehen, siehst du hier, wo ich schwinge.", "");
    RESULTATE.forEach(function (r) { card("m-ev--past", r.date, r.note, r.name, r.place, r.rank); });
  }
  var newsList = document.getElementById("news-list");
  if (newsList) NEWS.slice(0, 3).forEach(function (n) {
    var a = el("a", "m-newsitem");
    a.href = n.url; a.target = "_blank"; a.rel = "noopener";
    var p = n.date.split("-");
    if (n.img) { var th = el("img", "m-newsitem__img"); th.src = "assets/img/" + n.img; th.alt = ""; th.loading = "lazy"; a.appendChild(th); }
    var link = a, tx = el("span", "m-newsitem__txt"); a.appendChild(tx); a = tx;
    a.appendChild(el("span", "m-newsitem__meta", (p[1] ? MONTHS_LONG[parseInt(p[1], 10) - 1] + " " : "") + p[0] + " · " + n.tag));
    a.appendChild(el("strong", null, n.title));
    a.appendChild(el("span", "m-newsitem__text", n.text));
    a.appendChild(el("span", "m-newsitem__src", n.src));
    newsList.appendChild(link);
  });

  // --- Fanartikel -------------------------------------------------------
  var products = document.getElementById("products");
  if (products) {
    var external = products.getAttribute("data-order") === "page";
    var skip = (products.getAttribute("data-skip") || "").split(",");
    var limit = parseInt(products.getAttribute("data-limit") || "0", 10);
    var list = PRODUCTS.filter(function (p) { return skip.indexOf(p.id) < 0; });
    if (limit) list = list.slice(0, limit);
    list.forEach(function (p) {
      var li = el("li", "p3d");
      var card = el("div", "p3d__card");
      var stage = el("div", "p3d__stage");
      var img = el("img"); img.src = "assets/img/" + p.img; img.alt = p.name; img.loading = "lazy";
      stage.appendChild(img);
      card.appendChild(stage);
      var body = el("div", "p3d__body");
      body.appendChild(el("h3", null, p.name));
      body.appendChild(el("p", "p3d__price", p.chf ? "CHF " + p.chf.toFixed(2) : "Gratis"));
      if (!p.noOrder) {
        var a = el("a", "btn m-btn m-btn--line p3d__btn", "Bestellen");
        if (external) a.href = "index.html#bestellen-" + p.id;
        else { var fs = document.getElementById("form"); a.href = "#" + ((fs && fs.closest("section") && fs.closest("section").id) || "kontakt"); a.setAttribute("data-product", p.id); }
        body.appendChild(a);
      }
      card.appendChild(body);
      li.appendChild(card);
      products.appendChild(li);
      // 3D-Neigung folgt der Maus
      if (!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
        stage.addEventListener("pointermove", function (e) {
          var r = stage.getBoundingClientRect();
          var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
          stage.style.setProperty("--ry", (x * 18).toFixed(1) + "deg");
          stage.style.setProperty("--rx", (-y * 14).toFixed(1) + "deg");
        });
        stage.addEventListener("pointerleave", function () { stage.style.removeProperty("--ry"); stage.style.removeProperty("--rx"); });
      }
    });
  }

  // --- Kontakt ----------------------------------------------------------
  var mail = document.getElementById("mail");
  if (mail) mail.textContent = CONTACT_EMAIL;
  if (mail && document.getElementById("copy")) document.getElementById("copy").addEventListener("click", function (e) {
    var btn = e.currentTarget;
    var fallback = function () {
      var r = document.createRange(); r.selectNodeContents(mail);
      var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
      btn.textContent = "Markiert";
    };
    try {
      navigator.clipboard.writeText(CONTACT_EMAIL).then(function () {
        btn.textContent = "Kopiert";
        setTimeout(function () { btn.textContent = "Kopieren"; }, 1800);
      }, fallback);
    } catch (err) { fallback(); }
  });


  // --- Eye-Catcher -----------------------------------------------------
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Laufbänder nahtlos machen: Inhalt verdoppeln
  var ticker = document.querySelector(".ticker__track");
  if (ticker) ticker.innerHTML += ticker.innerHTML;

  var marquee = document.getElementById("marquee");
  if (marquee) {
    var seen = {};
    var onlyTop = marquee.hasAttribute("data-top"); // nur Haupt- und Co-Sponsoren
    SPONSORS.filter(function (g) { return !onlyTop || g.main || g.tier === "Co-Sponsoren"; }).forEach(function (g) { g.items.forEach(function (s) {
      if (seen[s.logo]) return; seen[s.logo] = true;
      var img = el("img"); img.src = "assets/logos/" + s.logo; img.alt = ""; marquee.appendChild(img);
    }); });
    marquee.innerHTML += marquee.innerHTML;
  }

  // Zahlen hochzählen
  function countUp(node) {
    var target = parseInt(node.getAttribute("data-count"), 10);
    if (reduce || !target) return;
    var start = null, dur = 1400;
    function step(t) {
      if (start === null) start = t;
      var k = Math.min(1, (t - start) / dur);
      node.textContent = String(Math.round(target * (1 - Math.pow(1 - k, 3))));
      if (k < 1) requestAnimationFrame(step);
    }
    node.textContent = "0";
    requestAnimationFrame(step);
  }

  // Reveals: nur Elemente, die beim Laden noch unterhalb des Bildschirms liegen
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var t = en.target;
        t.classList.add("is-in");
        t.classList.remove("is-armed");
        if (t.classList.contains("numbers")) {
          t.querySelectorAll("[data-count]").forEach(countUp);
          t.querySelectorAll(".num").forEach(function (n) { n.classList.add("is-in"); });
        }
        io.unobserve(t);
      });
    }, { threshold: 0.01, rootMargin: "0px 0px -6% 0px" });

    document.querySelectorAll(".rv, .rv-group, .band").forEach(function (n) {
      if (n.getBoundingClientRect().top > window.innerHeight && !reduce) n.classList.add("is-armed");
      io.observe(n);
    });
  } else {
    document.querySelectorAll(".rv, .rv-group, .band, .num").forEach(function (n) { n.classList.add("is-in"); });
  }

  // Parallax & Scroll-Fortschritt
  var bandImg = document.querySelector(".band__img");
  var band = document.querySelector(".band");
  var aboutImg = document.querySelector(".about__photo img");
  var heroImg = document.querySelector(".hero__img");
  var raf = false;
  function parallax() {
    raf = false;
    var vh = window.innerHeight;
    var y = window.scrollY || 0;
    var max = document.documentElement.scrollHeight - vh;
    head.style.setProperty("--progress", (max > 0 ? (y / max) * 100 : 0) + "%");
    if (reduce) return;
    if (heroImg && y < vh * 1.2) heroImg.style.transform = "translateY(" + (y * 0.25) + "px) scale(1.05)";
    if (band && bandImg) {
      var r = band.getBoundingClientRect();
      if (r.bottom > 0 && r.top < vh) bandImg.style.transform = "translateY(" + ((r.top + r.height / 2 - vh / 2) * -0.12) + "px)";
    }
    if (aboutImg) {
      var a = aboutImg.getBoundingClientRect();
      if (a.bottom > 0 && a.top < vh) aboutImg.style.transform = "translateY(" + ((a.top + a.height / 2 - vh / 2) * -0.06) + "px)";
    }
  }
  window.addEventListener("scroll", function () { if (!raf) { raf = true; requestAnimationFrame(parallax); } }, { passive: true });
  parallax();


  // Statement: Wörter werden beim Scrollen nacheinander weiss
  var statement = document.getElementById("statement");
  if (statement && !reduce) {
    statement.innerHTML = statement.textContent.split(" ").map(function (w) {
      return '<span class="w">' + w + '</span>';
    }).join(" ");
    var words = statement.querySelectorAll(".w");
    statement.classList.add("is-live");
    var paintWords = function () {
      var r = statement.getBoundingClientRect(), vh = window.innerHeight;
      var k = Math.max(0, Math.min(1, (vh * .9 - r.top) / (r.height * .75)));
      var n = Math.round(k * words.length);
      for (var i = 0; i < words.length; i++) words[i].classList.toggle("on", i < n);
    };
    window.addEventListener("scroll", paintWords, { passive: true });
    paintWords();
  }

  // Paket-Buttons: Kontaktformular mit dem gewählten Paket vorbereiten
  function prefillPack(name) {
    var topic = document.getElementById("t-spons");
    if (topic && !topic.checked) { topic.checked = true; topic.dispatchEvent(new Event("change", { bubbles: true })); }
    var spons = document.getElementById("i-spons");
    if (spons && !spons.checked) { spons.checked = true; spons.dispatchEvent(new Event("change", { bubbles: true })); }
    var msg = document.getElementById("f-msg");
    if (msg && !msg.value.trim()) msg.value = "Hoi Marc, mich interessiert das Paket «" + name + "». Lass uns gerne bei einem Kafi darüber reden.";
  }
  // Von der Sponsoring-Seite: index.html?paket=…#kontakt füllt das Formular vor
  try {
    var paket = new URLSearchParams(location.search).get("paket");
    if (paket && document.getElementById("form")) {
      prefillPack(paket);
      var kk2 = document.getElementById("kontakt");
      if (kk2) {
        var go = function () { kk2.scrollIntoView(); };
        setTimeout(go, 80);
        window.addEventListener("load", function () { setTimeout(go, 50); });
        [400, 1000].forEach(function (t) { setTimeout(go, t); });
      }
    }
  } catch (err) {}

  document.querySelectorAll("[data-pack]").forEach(function (a) {
    a.addEventListener("click", function () {
      var topic = document.getElementById("t-spons");
      if (topic && !topic.checked) { topic.checked = true; topic.dispatchEvent(new Event("change", { bubbles: true })); }
      var spons = document.getElementById("i-spons");
      if (spons && !spons.checked) { spons.checked = true; spons.dispatchEvent(new Event("change", { bubbles: true })); }
      var msg = document.getElementById("f-msg");
      if (msg && !msg.value.trim()) msg.value = "Hoi Marc, mich interessiert das Paket «" + a.getAttribute("data-pack") + "». Lass uns gerne bei einem Kafi darüber reden.";
    });
  });

  // Slider Erfolge & Ziele: Pfeile scrollen um eine Karte
  document.querySelectorAll("[data-slider]").forEach(function (slider) {
    var stepS = function () { var c = slider.firstElementChild; return c ? c.getBoundingClientRect().width + 16 : 320; };
    var navBtns = document.querySelectorAll('.m-slider__btn[data-for="' + slider.id + '"]');
    var updS = function () {
      var max = slider.scrollWidth - slider.clientWidth - 2;
      navBtns.forEach(function (b) { b.disabled = b.getAttribute("data-dir") === "-1" ? slider.scrollLeft <= 2 : slider.scrollLeft >= max; });
    };
    navBtns.forEach(function (b) {
      b.addEventListener("click", function () { slider.scrollBy({ left: stepS() * parseInt(b.getAttribute("data-dir"), 10), behavior: reduce ? "auto" : "smooth" }); });
    });
    slider.addEventListener("scroll", function () { requestAnimationFrame(updS); }, { passive: true });
    window.addEventListener("resize", updS);
    updS();
  });

  // Hero: heller Lichtschein folgt der Maus (wie auf «Schwing gegen mich»)
  var heroEl = document.querySelector(".m-hero");
  if (heroEl && heroEl.querySelector(".m-spot")) heroEl.addEventListener("pointermove", function (e) {
    var r = heroEl.getBoundingClientRect();
    heroEl.style.setProperty("--mx", (e.clientX - r.left) + "px");
    heroEl.style.setProperty("--my", (e.clientY - r.top) + "px");
  }, { passive: true });

  // --- Instagram-Feed ----------------------------------------------------
  var igBox = document.getElementById("ig-feed");
  if (igBox) {
    var igTile = function (href, img, caption, isVideo) {
      var li = el("li", "m-ig__item");
      var a = el("a"); a.href = href; a.target = "_blank"; a.rel = "noopener";
      a.setAttribute("aria-label", caption ? "Instagram-Beitrag: " + caption.slice(0, 80) : "Instagram-Beitrag ansehen");
      var im = el("img"); im.src = img; im.alt = ""; im.loading = "lazy";
      a.appendChild(im);
      if (isVideo) a.appendChild(el("span", "m-ig__play"));
      if (caption) a.appendChild(el("span", "m-ig__cap", caption.length > 110 ? caption.slice(0, 107) + "…" : caption));
      li.appendChild(a); igBox.appendChild(li);
    };
    // Laufband: Inhalt verdoppeln, damit es nahtlos durchläuft
    var igLoop = function () {
      if (!igBox.classList.contains("m-ig-run__track")) return;
      [].slice.call(igBox.children).forEach(function (li) {
        var c = li.cloneNode(true); c.setAttribute("aria-hidden", "true");
        var l = c.querySelector("a"); if (l) l.tabIndex = -1;
        igBox.appendChild(c);
      });
      igBox.classList.add("is-ready");
    };
    var igFallback = function () {
      igBox.innerHTML = "";
      (igBox.getAttribute("data-fallback") || "").split(",").filter(Boolean).forEach(function (f) {
        igTile(INSTAGRAM_PROFILE, "assets/img/" + f, "", false);
      });
      igLoop();
    };
    if (INSTAGRAM_FEED_URL && window.fetch) {
      fetch(INSTAGRAM_FEED_URL).then(function (r) { return r.json(); }).then(function (data) {
        var posts = Array.isArray(data) ? data : (data.posts || []);
        if (!posts.length) return igFallback();
        posts.slice(0, 10).forEach(function (p) {
          var isVideo = p.mediaType === "VIDEO";
          var img = (p.sizes && p.sizes.medium && p.sizes.medium.mediaUrl) || (isVideo ? p.thumbnailUrl : p.mediaUrl) || p.mediaUrl;
          igTile(p.permalink || INSTAGRAM_PROFILE, img, p.prunedCaption || p.caption || "", isVideo);
        });
        igLoop();
      }).catch(igFallback);
    } else igFallback();
  }

  // Mehr Bewegung: Staffelung, Zitatband-Parallax
  (function () {
    if (reduce || !("IntersectionObserver" in window)) return;
    var groups = document.querySelectorAll(".m-slider, .m-bento, .m-bento__rest, .m-packs, .sp-tiles");
    var so = new IntersectionObserver(function (en) {
      en.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-in"); e.target.classList.remove("is-armed");
        so.unobserve(e.target);
      });
    }, { threshold: 0.01, rootMargin: "0px 0px -6% 0px" });
    groups.forEach(function (g) {
      g.classList.remove("rv-group", "is-armed", "is-in");
      g.setAttribute("data-stagger", "");
      Array.prototype.forEach.call(g.children, function (c, i) { c.style.setProperty("--i", Math.min(i, 8)); });
      if (g.getBoundingClientRect().top > window.innerHeight) g.classList.add("is-armed");
      so.observe(g);
    });
    var mband = document.querySelector(".m-band"), mimg = mband && mband.querySelector(".m-band__img");
    if (mband) so.observe(mband);
    if (mimg) {
      var tick = false;
      var move = function () {
        tick = false;
        var r = mband.getBoundingClientRect(), vh = window.innerHeight;
        if (r.bottom > 0 && r.top < vh) mimg.style.transform = "translateY(" + ((r.top + r.height / 2 - vh / 2) * -0.1).toFixed(1) + "px)";
      };
      window.addEventListener("scroll", function () { if (!tick) { tick = true; requestAnimationFrame(move); } }, { passive: true });
      move();
    }
  })();

  // Lebendiger Hintergrund: weiche Farbflächen in die Sektionen setzen (laufen nur, wenn sichtbar)
  var auraIO = "IntersectionObserver" in window ? new IntersectionObserver(function (en) {
    en.forEach(function (e) { e.target.classList.toggle("is-vis", e.isIntersecting); });
  }) : null;
  document.querySelectorAll(".m-facts, .sec, .contact, .m-band, .sp-cta, .fs-products").forEach(function (sec) {
    if (sec.querySelector(":scope > .m-aura")) return;
    var a = document.createElement("div");
    a.className = "m-aura"; a.setAttribute("aria-hidden", "true");
    
    sec.classList.add("has-aura");
    sec.insertBefore(a, sec.firstChild);
    if (auraIO) auraIO.observe(sec); else sec.classList.add("is-vis");
    sec.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      var r = sec.getBoundingClientRect();
      a.style.setProperty("--ax", (e.clientX - r.left) + "px");
      a.style.setProperty("--ay", (e.clientY - r.top) + "px");
    }, { passive: true });
  });

  // Hero-Video erst nach dem Laden der Seite holen, damit der Start schnell bleibt
  var hv = document.querySelector(".m-hero__video");
  if (hv && !reduce && !(navigator.connection && navigator.connection.saveData)) {
    var startVideo = function () {
      hv.src = hv.getAttribute("data-src");
      hv.addEventListener("playing", function () { hv.classList.add("is-playing"); }, { once: true });
      var pr = hv.play(); if (pr && pr.catch) pr.catch(function () {});
      if ("IntersectionObserver" in window) new IntersectionObserver(function (en) {
        en.forEach(function (e) { if (e.isIntersecting) { var q = hv.play(); if (q && q.catch) q.catch(function () {}); } else hv.pause(); });
      }).observe(hv);
    };
    if (document.readyState === "complete") setTimeout(startVideo, 300);
    else window.addEventListener("load", function () { setTimeout(startVideo, 300); });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
