/* =========================================================
   SCHOOL SETTINGS — change these once, every page updates
   ========================================================= */
const SITE = {
  name: "14th Public School",             // short name shown in the logo
  subtitle: "Margilan city",
  fullName: "14th Public School",         // full name for titles and footer
  phone: "+998 99 890 56 36",             // main contact number
  phoneCounselor: "+998 99 890 56 36",
  email: "ubaydullayevvikromjon@gmail.com",
  address: "50A Tillopaz Street, Margilan, Uzbekistan",
  hours: "Mon–Sat · 8:00–17:00",
  socials: { telegram: "#", instagram: "#", facebook: "#", youtube: "#" },
  logo: "images/logo.png",                // school emblem in the header
  favicon: "images/favicon.png"           // small icon in the browser tab
};

/* =========================================================
   STAFF. Put photos in the "images" folder with exactly
   these file names and they will appear by themselves.
   Replace "[Subject]" with each teacher's subject.
   ========================================================= */
const STAFF = [
  { photo: "images/director.webp",  name: "Xasanov U.",             role: "Director",
    phone: "", email: "" },   // leave "" to hide phone / email
  { photo: "images/counselor.webp", name: "Ikromjon Ubaydullayev",  role: "School Counselor",
    phone: "+998 99 890 56 36", email: "ubaydullayevvikromjon@gmail.com" },
  { photo: "images/deputy-youth.png",     name: "Aziza Egamberdiyeva", role: "Deputy Director of Youth Affairs",
    phone: "", email: "" },   // leave "" to hide phone / email
  { photo: "images/deputy-languages.png", name: "Marziya Shukurova",   role: "Deputy Director for Foreign Languages",
    phone: "", email: "" }
];

/* =========================================================
   CLUBS — category must be one of the 3 below
   ========================================================= */
const CLUB_CATS = {
  "Languages and literature": { icon: "fa-book-open",    color: "#a0527a", bg: "#f6eaf0" },
  "Science and technology":   { icon: "fa-flask",        color: "#2f6fa8", bg: "#e6f0f8" },
  "Arts and skills":          { icon: "fa-wand-magic-sparkles", color: "#b08a2e", bg: "#f8f1df" }
};
const CLUBS = [
  ["Languages and literature", "Native language and literature", "Saidova Gulrux",       "Wednesday–Thursday", "5–9"],
  ["Languages and literature", "Native language and literature", "Sadikova Gulnura",     "Wednesday–Saturday", "5–9"],
  ["Languages and literature", "Native language and literature", "Matnazarova Maloxat",  "Thursday–Saturday",  "5–9"],
  ["Languages and literature", "Russian language",               "Saidmuratova Shohida", "Thursday–Saturday",  "2–5"],
  ["Languages and literature", "Russian language",               "Xayitboyeva Shoira",   "Tuesday–Friday",     "3"],
  ["Languages and literature", "English language",               "Artikova Saida",       "Monday–Wednesday",   "8–11"],
  ["Languages and literature", "English language",               "Bekjanova Gulhayo",    "Wednesday–Thursday", "2–3"],
  ["Languages and literature", "English language",               "Shermetova Hilola",    "Tuesday–Thursday",   "5"],
  ["Languages and literature", "English language",               "Xolmuradova Jamila",   "Saturday",           "6"],
  ["Languages and literature", "English language",               "Muxammad Mustafo",     "Wednesday",          "5–9"],
  ["Science and technology",   "Mathematics",                    "Artikova Barchinoy",   "Friday",             "5"],
  ["Science and technology",   "Mathematics",                    "Bekjanova Qunduz",     "Tuesday",            "6–7"],
  ["Science and technology",   "Mathematics",                    "Pirnafasova Nodira",   "Wednesday",          "8–9"],
  ["Science and technology",   "History",                        "Xayitboyeva Gulmira",  "Tuesday",            "6"],
  ["Science and technology",   "History",                        "Do'schanova Shoira",   "Thursday",           "8–9"],
  ["Science and technology",   "Biology",                        "Polvonova Gullola",    "Thursday",           "8"],
  ["Science and technology",   "Physics",                        "Ermetova Moxira",      "Friday",             "8–9"],
  ["Science and technology",   "Chemistry",                      "Quranboyeva Dilnoza",  "Monday–Friday",      "7"],
  ["Science and technology",   "Law",                            "Axmedov Farrux",       "Friday",             "8"],
  ["Arts and skills",          "Young musicians",                "Niyozmetov Jo'rabek",  "Tuesday",            "6"],
  ["Arts and skills",          "Creative crafts",                "Abdalova Ro'za",       "Thursday",           "5–7"],
  ["Arts and skills",          "Young creatives",                "Saidova Gulrux",       "Monday",             "6–7"],
  ["Arts and skills",          "Creative garden",                "Matnazarova Maloxat",  "Wednesday",          "5"],
  ["Arts and skills",          "School theatre",                 "Otajanova Nasiba",     "Tuesday",            "3"]
].map(([cat, title, teacher, days, grades]) => ({ cat, title, teacher, days, grades }));

/* =========================================================
   STUDENT ACHIEVEMENTS (certificates) — newest first
   ========================================================= */
const CERTS = [
  [2026, "National",      "Shermetova Hilola",      "B2 English language"],
  [2026, "National",      "Matkurbanova Shodiyabonu","B2 English language"],
  [2026, "International", "Artikova Saidaxon",      "TKT"],
  [2026, "National",      "Matnazarova Maloxat",    "A+ Native language and literature"],
  [2026, "International", "Artikova Barchinoy",     "SAT Mathematics"],
  [2026, "International", "Toreshova Umida",        "ТРКИ-III C1 Russian language"],
  [2026, "International", "Saidmuratova Shohida",   "ТРКИ-III C2 Russian language"],
  [2026, "International", "Babojonova Iroda",       "ТРКИ-III C3 Russian language"],
  [2026, "National",      "Xayitboyeva Gulmira",    "A+ History"],
  [2026, "National",      "Saparbayeva Maloxat",    "B Native language and literature (primary)"],
  [2026, "National",      "Vaisova Barno",          "C+ Native language and literature"],
  [2026, "National",      "Madraximova Maxliyo",    "B+ Native language and literature"],
  [2026, "National",      "Kuryazova Dildora",      "B Native language and literature"],
  [2026, "National",      "Yo'ldasheva Nazira",     "C+ Native language and literature"],
  [2025, "National",      "Bekchanova Gulhayo",     "B2 English language"],
  [2025, "National",      "Jumaniyazova Yulduz",    "B+ History"],
  [2025, "National",      "Sharipova Shaxnoza",     "B Native language and literature"],
  [2025, "National",      "Qazaqova Lola",          "B Native language and literature"],
  [2025, "National",      "Otajanova Nasiba",       "C+ Native language and literature"],
  [2024, "National",      "Saidova Gulrux",         "B+ Native language and literature"],
  [2024, "International", "Tuliyeva Muhabbat",      "ТРКИ-III C1 Russian language"],
  [2023, "National",      "Artikova Saidaxon",      "B2 English language"]
].map(([year, type, name, result]) => ({ year, type, name, result }));

/* =========================================================
   NEWS — newest first. Used on the home, news and article
   pages. "img" can be a photo such as "images/news1.jpg";
   leave it "" for a colour cover.
   ========================================================= */
const NEWS = [
  { id: 1, date: "2 Nov 2026", cat: "News", img: "",
    title: "Special English-medium class opens",
    body: ["A special class where subjects are taught in English has opened at the school."] },
  { id: 2, date: "5 Sep 2026", cat: "News", img: "",
    title: "English teacher from India joins our school",
    body: ["English teacher Muhammad Mustafo from India is working with senior students, supporting their preparation for language certification."] }
];
/* =========================================================
   MENU — the navigation on every page
   ========================================================= */
const MENU = [
  { label: "Home", href: "index.html" },
  { label: "About", href: "about.html", children: [
    { label: "About the school", href: "about.html#general" },
    { label: "Our staff", href: "about.html#staff" },
    { label: "Student achievements", href: "about.html#achievements" },
    { label: "History", href: "about.html#history" } ] },
  { label: "Admissions", href: "index.html#admissions" },
  { label: "Clubs", href: "clubs.html" },
  { label: "News", href: "news.html" },
  { label: "Contacts", href: "contacts.html" }
];

/* ========================================================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const page = location.pathname.split("/").pop() || "index.html";

function renderHeader() {
  if (SITE.favicon && !$("link[rel=icon]")) {
    document.head.insertAdjacentHTML("beforeend",
      `<link rel="icon" type="image/png" href="${SITE.favicon}"><link rel="apple-touch-icon" href="${SITE.favicon}">`);
  }
  const el = $("#site-header");
  if (!el) return;
  const isCurrent = item => item.href === page
    || (item.children || []).some(c => c.href.split("#")[0] === page)
    || (page === "news-article.html" && item.href === "news.html");
  const nav = MENU.map(item => `
    <li><a href="${item.href}" class="${isCurrent(item) ? "current" : ""}">${item.label}${item.children ? ' <i class="fa-solid fa-angle-down"></i>' : ""}</a>
      ${item.children ? `<ul class="dropdown">${item.children.map(c => `<li><a href="${c.href}">${c.label}</a></li>`).join("")}</ul>` : ""}
    </li>`).join("");
  el.outerHTML = `
  <div class="topbar"><div class="container">
    <ul>
      <li><a href="tel:${SITE.phone.replace(/[^+\d]/g, "")}"><i class="fa-solid fa-phone"></i>${SITE.phone}</a></li>
      <li><a href="mailto:${SITE.email}"><i class="fa-solid fa-envelope"></i>${SITE.email}</a></li>
      <li><i class="fa-regular fa-clock"></i>${SITE.hours}</li>
    </ul>
    <div class="langs"><button data-lang="uz">UZ</button><button data-lang="en">EN</button></div>
  </div></div>
  <header><div class="container">
    <a href="index.html" class="logo">
      ${SITE.logo
        ? `<img class="logo-img" src="${SITE.logo}" alt="${SITE.fullName}">`
        : `<div class="logo-mark"><i class="fa-solid fa-school"></i></div>`}
      <div class="logo-text"><b>${SITE.name.toUpperCase()}</b><span>${SITE.subtitle}</span></div>
    </a>
    <nav id="nav"><ul>${nav}</ul></nav>
    <button class="burger" id="burger" aria-label="Menu"><i class="fa-solid fa-bars"></i></button>
  </div></header>`;
}

function renderFooter() {
  const el = $("#site-footer");
  if (!el) return;
  const s = SITE.socials;
  el.outerHTML = `
  <footer>
    <div class="container foot-grid">
      <div><h5>Contacts</h5><ul>
        <li><i class="fa-solid fa-location-dot"></i>${SITE.address}</li>
        <li><i class="fa-solid fa-phone"></i>${SITE.phone}</li>
        <li><i class="fa-solid fa-envelope"></i>${SITE.email}</li>
        <li><i class="fa-regular fa-clock"></i>${SITE.hours}</li></ul></div>
      <div><h5>School</h5><ul>
        <li><a href="about.html">About us</a></li><li><a href="about.html#staff">Our staff</a></li>
        <li><a href="news.html">News</a></li><li><a href="contacts.html">Contacts</a></li></ul></div>
      <div><h5>Students</h5><ul>
        <li><a href="index.html#admissions">Grade 1 admissions</a></li><li><a href="about.html#achievements">Student achievements</a></li>
        <li><a href="clubs.html">Clubs</a></li></ul></div>
      <div><h5>Follow us</h5><div class="socials">
        <a href="${s.telegram}" style="background:#2aa3e0" aria-label="Telegram"><i class="fa-brands fa-telegram"></i></a>
        <a href="${s.instagram}" style="background:#e1306c" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
        <a href="${s.facebook}" style="background:#3b5998" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
        <a href="${s.youtube}" style="background:#e62117" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a>
      </div></div>
    </div>
    <div class="copy">© ${new Date().getFullYear()} ${SITE.fullName}. All rights reserved.</div>
  </footer>
  <button class="totop" id="totop" aria-label="Back to top"><i class="fa-solid fa-angle-up"></i></button>`;
}

function renderStaff() {
  $$("[data-staff]").forEach(box => {
    box.innerHTML = STAFF.map(p => `
      <div class="staff reveal">
        <div class="staff-photo">
          <i class="fa-solid fa-user"></i>
          <img src="${p.photo}" alt="${p.name}" onerror="this.remove()">
        </div>
        <div class="staff-body">
          <span class="staff-role">${p.role}</span>
          <h4>${p.name}</h4>
          ${p.phone ? `<a href="tel:${p.phone.replace(/[^+\d]/g, "")}"><i class="fa-solid fa-phone"></i>${p.phone}</a>` : ""}
          ${p.email ? `<a href="mailto:${p.email}"><i class="fa-solid fa-envelope"></i>${p.email}</a>` : ""}
        </div>
      </div>`).join("");
  });
}

function initClubs() {
  const grid = $("#clubs-grid");
  if (!grid) return;
  const levels = { "All grades": [1, 11], "Grades 1–4": [1, 4], "Grades 5–8": [5, 8], "Grades 9–11": [9, 11] };
  let cat = "All", level = "All grades";
  const range = g => { const [a, b = a] = g.split("–").map(Number); return [a, b]; };
  $("#club-filters").innerHTML = ["All", ...Object.keys(CLUB_CATS)].map(c => `<button data-v="${c}" class="${c === cat ? "active" : ""}">${c}</button>`).join("");
  $("#club-level").innerHTML = Object.keys(levels).map(l => `<option value="${l}">${l}</option>`).join("");
  const draw = () => {
    const [lo, hi] = levels[level];
    const list = CLUBS.filter(c => {
      const [a, b] = range(c.grades);
      return (cat === "All" || c.cat === cat) && a <= hi && b >= lo;
    });
    grid.innerHTML = list.map(c => {
      const s = CLUB_CATS[c.cat], n = CLUBS.indexOf(c) + 1;
      return `
      <div class="club">
        <div class="club-top">
          <div class="club-icon" style="background:${s.bg};color:${s.color}"><i class="fa-solid ${s.icon}"></i></div>
          <span class="club-num">${String(n).padStart(2, "0")}</span>
        </div>
        <span class="club-tag">${c.cat}</span>
        <h3>${c.title}</h3>
        <dl>
          <div><dt>Teacher</dt><dd>${c.teacher}</dd></div>
          <div><dt>Days</dt><dd>${c.days}</dd></div>
          <div><dt>Grades</dt><dd>${c.grades}</dd></div>
        </dl>
      </div>`;
    }).join("") || `<p class="empty">No clubs match this filter.</p>`;
    $("#club-count").textContent = `${list.length} club${list.length === 1 ? "" : "s"}`;
  };
  $("#club-filters").onclick = e => {
    if (e.target.tagName !== "BUTTON") return;
    $$("#club-filters button").forEach(b => b.classList.toggle("active", b === e.target));
    cat = e.target.dataset.v; draw();
  };
  $("#club-level").onchange = e => { level = e.target.value; draw(); };
  draw();
}

function initCerts() {
  $$("[data-cert-count]").forEach(el => el.dataset.count = CERTS.length);
  $$("[data-cert-intl]").forEach(el => el.dataset.count = CERTS.filter(c => c.type === "International").length);
  const grid = $("#certs-grid");
  if (!grid) return;
  const years = ["All", ...new Set(CERTS.map(c => c.year))];
  let year = "All";
  const box = $("#cert-filters");
  box.innerHTML = years.map(y => `<button data-v="${y}" class="${y === year ? "active" : ""}">${y}</button>`).join("");
  const draw = () => {
    grid.innerHTML = CERTS.filter(c => year === "All" || c.year == year).map(c => `
      <div class="cert">
        <span class="cert-year">${c.year}</span>
        <div>
          <span class="cert-type ${c.type === "International" ? "intl" : ""}">${c.type} certificate</span>
          <h4>${c.name}</h4>
          <p>Result: <b>${c.result}</b></p>
        </div>
        <i class="fa-solid fa-award cert-mark"></i>
      </div>`).join("");
  };
  box.onclick = e => {
    if (e.target.tagName !== "BUTTON") return;
    $$("button", box).forEach(b => b.classList.toggle("active", b === e.target));
    year = e.target.dataset.v; draw();
  };
  draw();
}

// A news photo, or (when "img" is empty) a colour cover with the date
const COVERS = ["linear-gradient(135deg,#0d263e,#2b4f7e)", "linear-gradient(135deg,#6b5a2e,#b08a2e)", "linear-gradient(135deg,#0f8c88,#14a6a1)"];
const cover = n => n.img
  ? `style="background-image:url('${n.img}')"`
  : `style="background:${COVERS[(n.id - 1) % COVERS.length]}" data-cover`;
const newsCard = n => `
  <article class="news-card reveal" data-cat="${n.cat}">
    <a href="news-article.html#news-${n.id}" class="imgwrap"><div class="img ph" ${cover(n)}>${n.img ? "" : `<i class="fa-solid fa-school"></i><span>${n.date}</span>`}</div></a>
    <div class="body"><time>${n.date}</time><h4><a href="news-article.html#news-${n.id}">${n.title}</a></h4><span class="tag">${n.cat}</span></div>
  </article>`;

function renderLatest() {
  $$("[data-latest]").forEach(ul => {
    const skip = +ul.dataset.skip || 0;
    ul.innerHTML = NEWS.filter(n => n.id !== skip).slice(0, +ul.dataset.latest || 5).map(n =>
      `<li><time><i class="fa-regular fa-calendar"></i>${n.date}</time><a href="news-article.html#news-${n.id}">${n.title}</a></li>`).join("");
  });
}

function initCarousel() {
  const track = $("#track");
  if (!track) return;
  const items = NEWS.slice(0, 6);
  track.innerHTML = items.map(newsCard).join("");
  let pos = 0;
  const perView = () => innerWidth <= 560 ? 1 : innerWidth <= 900 ? 2 : 3;
  const move = () => {
    pos = Math.max(0, Math.min(pos, items.length - perView()));
    track.style.transform = `translateX(-${pos * (track.children[0].offsetWidth + 30)}px)`;
    $(".arrows").style.visibility = items.length > perView() ? "" : "hidden";
  };
  move();
  $("#next").onclick = () => { pos = pos >= items.length - perView() ? 0 : pos + 1; move(); };
  $("#prev").onclick = () => { pos = pos <= 0 ? items.length - perView() : pos - 1; move(); };
  addEventListener("resize", move);
}

function initNewsPage() {
  const grid = $("#news-grid");
  if (!grid) return;
  const PAGE = 6;
  let cat = "All", shown = PAGE;
  const cats = ["All", ...new Set(NEWS.map(n => n.cat))];
  const filters = $("#filters");
  filters.innerHTML = cats.map(c => `<button data-v="${c}" class="${c === cat ? "active" : ""}">${c}</button>`).join("");
  if (cats.length <= 2) filters.style.display = "none";   // no point filtering with a single category
  const draw = () => {
    const list = NEWS.filter(n => cat === "All" || n.cat === cat);
    grid.innerHTML = list.slice(0, shown).map(newsCard).join("");
    $("#load-more").style.display = list.length > shown ? "" : "none";
    observe();
  };
  filters.onclick = e => {
    if (e.target.tagName !== "BUTTON") return;
    $$("button", filters).forEach(b => b.classList.toggle("active", b === e.target));
    cat = e.target.dataset.v; shown = PAGE; draw();
  };
  $("#load-more").onclick = () => { shown += PAGE; draw(); };
  draw();
}

function initArticle() {
  const el = $("#article");
  if (!el) return;
  const m = location.hash.match(/news-(\d+)/);
  const id = m ? +m[1] : NEWS[0].id;
  addEventListener("hashchange", () => location.reload());
  const n = NEWS.find(x => x.id === id) || NEWS[0];
  document.title = `${n.title} | ${SITE.fullName}`;
  $("#crumb-title").textContent = n.title;
  el.innerHTML = `
    <div class="cover ph" ${cover(n)}>${n.img ? "" : `<i class="fa-solid fa-school"></i>`}</div>
    <div class="meta"><span><i class="fa-regular fa-calendar"></i>${n.date}</span><span><i class="fa-solid fa-tag"></i>${n.cat}</span></div>
    <h2>${n.title}</h2>
    <div class="prose">${n.body.map(p => `<p>${p}</p>`).join("")}</div>
    <div class="share">Share:
      <div class="socials">
        <a href="https://t.me/share/url?url=${encodeURIComponent(location.href)}" target="_blank" rel="noopener" style="background:#2aa3e0" aria-label="Share on Telegram"><i class="fa-brands fa-telegram"></i></a>
        <a href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(location.href)}" target="_blank" rel="noopener" style="background:#3b5998" aria-label="Share on Facebook"><i class="fa-brands fa-facebook-f"></i></a>
      </div>
    </div>
    <p style="margin-top:30px"><a href="news.html" class="more"><i class="fa-solid fa-arrow-left"></i> Back to all news</a></p>`;
  $("[data-latest]").dataset.skip = n.id;
}

function initHero() {
  const slides = $$(".slide");
  const dots = $("#dots");
  if (!slides.length || !dots) return;
  let cur = 0, timer;
  slides.forEach((_, i) => {
    const b = document.createElement("button");
    b.setAttribute("aria-label", "Slide " + (i + 1));
    b.onclick = () => { show(i); restart(); };
    dots.appendChild(b);
  });
  const show = i => {
    slides[cur].classList.remove("active"); dots.children[cur].classList.remove("active");
    cur = (i + slides.length) % slides.length;
    slides[cur].classList.add("active"); dots.children[cur].classList.add("active");
  };
  const restart = () => { clearInterval(timer); timer = setInterval(() => show(cur + 1), 5000); };
  show(0); restart();
}

function initCommon() {
  const nav = $("#nav");
  $("#burger").onclick = () => nav.classList.toggle("open");
  $$("li", nav).forEach(li => {
    if ($(".dropdown", li)) li.firstElementChild.addEventListener("click", e => {
      if (innerWidth <= 1100) { e.preventDefault(); li.classList.toggle("expanded"); }
    });
  });
  $$(".dropdown a", nav).forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

  const totop = $("#totop");
  addEventListener("scroll", () => totop.classList.toggle("show", scrollY > 600));
  totop.onclick = () => scrollTo({ top: 0 });

  const modal = $("#modal");
  if (modal) {
    $("#play").onclick = () => modal.classList.add("open");
    $("#close").onclick = () => modal.classList.remove("open");
    modal.onclick = e => { if (e.target === modal) modal.classList.remove("open"); };
  }

  // Accordion (FAQ)
  $$(".acc-q").forEach(q => q.onclick = () => {
    const item = q.parentElement, a = q.nextElementSibling;
    item.classList.toggle("open");
    a.style.maxHeight = item.classList.contains("open") ? a.scrollHeight + "px" : 0;
  });

  // Tabs (sports page)
  $$("[data-tabs]").forEach(box => {
    const btns = $$(".tab-btn", box), panes = $$(".tab-pane", box);
    btns.forEach((b, i) => b.onclick = () => {
      btns.forEach(x => x.classList.toggle("active", x === b));
      panes.forEach((p, j) => p.classList.toggle("active", i === j));
    });
  });

  // Fill any element marked data-site="phone" etc. from SITE above
  $$("[data-site]").forEach(el => el.textContent = SITE[el.dataset.site]);
}

function initForms() {
  $$("form[data-validate]").forEach(form => {
    form.setAttribute("novalidate", "");
    form.onsubmit = e => {
      e.preventDefault();
      let ok = true;
      $$("[required]", form).forEach(input => {
        const bad = !input.value.trim() || (input.type === "email" && !/^\S+@\S+\.\S+$/.test(input.value));
        input.closest(".field").classList.toggle("invalid", bad);
        if (bad) ok = false;
      });
      if (!ok) return;
      // NOTE: this only shows a thank-you message. To actually receive
      // messages, connect a form service (e.g. Formspree) or a Telegram bot here.
      $(".form-ok", form).classList.add("show");
      form.reset();
    };
  });
}

let io;
function observe() {
  io = io || new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("visible");
    const c = $("[data-count]", e.target);
    if (c) {
      const end = +c.dataset.count, t0 = performance.now();
      (function tick(t) {
        const p = Math.min((t - t0) / 1500, 1);
        c.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      })(t0);
    }
    io.unobserve(e.target);
  }), { threshold: .15 });
  $$(".reveal:not(.visible)").forEach(el => io.observe(el));
}

renderHeader();
renderFooter();
renderStaff();
initClubs();
initCerts();
initArticle();
renderLatest();
initCarousel();
initNewsPage();
initHero();
initCommon();
initForms();
observe();
