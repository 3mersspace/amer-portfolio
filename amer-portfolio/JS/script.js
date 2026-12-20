/* ---------- language ---------- */
const T = {
  en: {
    nHome: "Home",
    nAbout: "About",
    nAsst: "Assistant",
    nContact: "Contact",
    hello: "Hello I’m",
    name: "Amer Alshloul",
    book: "Book a consultation",
    explore: "Explore what you really want",
    tell: "Tell me what you want!",
    send: "Send",
    ph: "Ask me anything…",
    aboutT: "About",
    rights: "© 2026 Amer Alshloul",
    toggle: "العربية",
    role: "Software Engineering student at Jadara University and Vice Chair of the IEEE Computer Society.",
    iBuild: "I build",
    rot: ["web apps", "clean interfaces", "tech events", "smart assistants"],
    aboutP:
      "Software Engineering student at Jadara University with a strong base in programming, object-oriented design and problem solving. I work with JavaScript, C#, Python and C++, and I focus on software and web development.",
    skT: "Skills",
    edT: "Education",
    edP: "Bachelor in Software Engineering, Jadara University, Jordan. GPA 85.6/100 (Excellent). Expected graduation: August 2027.",
    exT: "Experience",
    exP: "Computer Society Vice Chair, IEEE Jadara Student Branch (Mar–Jul 2026). Helped organize technical events and workshops, coordinated with students across Jordan and prepared event reports.",
    prT: "Projects",
    prP: "Bilingual library kiosk for Jadara University, designed in Figma and tested with 10 students. Interactive web pages built with HTML, CSS and JavaScript.",
    ceT: "Certifications",
    kb: [
      [
        /skill|tech|language|stack|code|مهار|تقني|برمج|لغات/i,
        "Amer works with JavaScript, C#, Python, C++, HTML, CSS, Git, GitHub, NumPy, Pandas and SQL.",
      ],
      [
        /educat|univers|gpa|degree|study|graduat|جامع|دراس|معدل|تعليم|تخرج/i,
        "He studies Software Engineering at Jadara University (GPA 85.6/100, Excellent) and graduates in August 2027.",
      ],
      [
        /ieee|volunt|event|leader|workshop|تطوع|فعالي|قيادة|ورش/i,
        "He is Computer Society Vice Chair at the IEEE Jadara Student Branch, helping organize technical events and workshops across Jordan.",
      ],
      [
        /certif|course|training|pcep|شهاد|دورة|تدريب/i,
        "His certifications include PCEP (Python Institute, 2026), IBM’s intro to HTML, CSS and JavaScript, AWS Fundamentals of Machine Learning and AI, and IEEE volunteering.",
      ],
      [
        /project|kiosk|figma|design|web|مشروع|تصميم|موقع/i,
        "He designed a bilingual library kiosk interface in Figma for Jadara University and tested it with 10 students. He also builds interactive web pages with HTML, CSS and JavaScript.",
      ],
      [
        /contact|email|phone|reach|whatsapp|تواصل|ايميل|إيميل|رقم|بريد|واتس/i,
        "You can email amerbshloul@gmail.com or call +962 79 507 1698. You can also ask me to book a consultation.",
      ],
    ],
    hi: "Hi! I’m Amer’s assistant. Ask me about his work, or tell me what you need.",
    b0: "Happy to set up a consultation. Which day works best for you?",
    b1: "Got it. What time suits you on that day?",
    b2: "Great. What’s your name and the best way to reach you (email or WhatsApp)?",
    b3: "Thanks! I’ve noted your request. Amer will confirm the appointment with you soon.",
    def: "I can answer questions about Amer’s skills, education, IEEE role, projects, certifications and contact details. Try one of those, or ask to book a consultation.",
  },
  ar: {
    nHome: "الرئيسية",
    nAbout: "عني",
    nAsst: "المساعد",
    nContact: "تواصل",
    hello: "مرحباً، أنا",
    name: "عامر الشلول",
    book: "احجز استشارة",
    explore: "استكشف ما تريده فعلاً",
    tell: "أخبرني ماذا تريد!",
    send: "إرسال",
    ph: "اسألني أي شيء…",
    aboutT: "عني",
    rights: "© 2026 عامر الشلول",
    toggle: "English",
    role: "طالب هندسة برمجيات في جامعة جدارا، ونائب رئيس Computer Society في IEEE.",
    iBuild: "أبني",
    rot: ["تطبيقات ويب", "واجهات نظيفة", "فعاليات تقنية", "مساعدين أذكياء"],
    aboutP:
      "طالب هندسة برمجيات في جامعة جدارا، لدي أساس قوي في البرمجة والتصميم الكائني وحل المشكلات. أعمل بـ JavaScript وC# وPython وC++، وأركز على تطوير البرمجيات والويب.",
    skT: "المهارات",
    edT: "التعليم",
    edP: "بكالوريوس هندسة برمجيات، جامعة جدارا، الأردن. المعدل 85.6/100 (امتياز). التخرج المتوقع: آب 2027.",
    exT: "الخبرة",
    exP: "نائب رئيس Computer Society في فرع IEEE بجامعة جدارا (آذار–تموز 2026). ساهمت في تنظيم فعاليات وورشات تقنية، والتنسيق مع طلاب من جامعات الأردن، وإعداد تقارير الفعاليات.",
    prT: "المشاريع",
    prP: "كشك مكتبة ثنائي اللغة لجامعة جدارا، صممته في Figma وجربته مع 10 طلاب. صفحات ويب تفاعلية بـ HTML وCSS وJavaScript.",
    ceT: "الشهادات",
    kb: [
      [
        /skill|tech|language|stack|code|مهار|تقني|برمج|لغات/i,
        "يعمل عامر بـ JavaScript وC# وPython وC++ وHTML وCSS وGit وGitHub وNumPy وPandas وSQL.",
      ],
      [
        /educat|univers|gpa|degree|study|graduat|جامع|دراس|معدل|تعليم|تخرج/i,
        "يدرس هندسة البرمجيات في جامعة جدارا (المعدل 85.6/100، امتياز) ويتخرج في آب 2027.",
      ],
      [
        /ieee|volunt|event|leader|workshop|تطوع|فعالي|قيادة|ورش/i,
        "هو نائب رئيس Computer Society في فرع IEEE بجامعة جدارا، ويساهم في تنظيم فعاليات وورشات تقنية في الأردن.",
      ],
      [
        /certif|course|training|pcep|شهاد|دورة|تدريب/i,
        "من شهاداته: PCEP من Python Institute (2026)، ومقدمة HTML وCSS وJavaScript من IBM، وأساسيات تعلم الآلة والذكاء الاصطناعي من AWS، وشهادة تطوع IEEE.",
      ],
      [
        /project|kiosk|figma|design|web|مشروع|تصميم|موقع/i,
        "صمم واجهة كشك مكتبة ثنائي اللغة لجامعة جدارا في Figma وجربها مع 10 طلاب، ويبني صفحات ويب تفاعلية بـ HTML وCSS وJavaScript.",
      ],
      [
        /contact|email|phone|reach|whatsapp|تواصل|ايميل|إيميل|رقم|بريد|واتس/i,
        "يمكنك مراسلته على amerbshloul@gmail.com أو الاتصال على 962795071698+. ويمكنك أيضاً أن تطلب مني حجز استشارة.",
      ],
    ],
    hi: "أهلاً! أنا مساعد عامر. اسألني عن أعماله أو قل لي ماذا تحتاج.",
    b0: "يسعدني ترتيب استشارة. أي يوم يناسبك؟",
    b1: "تمام. أي وقت يناسبك في ذلك اليوم؟",
    b2: "ممتاز. ما اسمك وما أفضل طريقة للتواصل معك (إيميل أو واتساب)؟",
    b3: "شكراً! سجلت طلبك، وسيؤكد عامر الموعد معك قريباً.",
    def: "أستطيع الإجابة عن مهارات عامر وتعليمه ودوره في IEEE ومشاريعه وشهاداته وطرق التواصل معه. جرّب أحد هذه المواضيع أو اطلب حجز استشارة.",
  },
};
let L = "en";
const $ = (s) => document.querySelector(s);
function setLang(l) {
  L = l;
  document.documentElement.lang = l;
  document.documentElement.dir = l == "ar" ? "rtl" : "ltr";
  document
    .querySelectorAll("[data-i]")
    .forEach((e) => (e.textContent = T[l][e.dataset.i]));
  document
    .querySelectorAll("[data-ip]")
    .forEach((e) => (e.placeholder = T[l][e.dataset.ip]));
  $("#lang").textContent = T[l].toggle;
}
function typeInto(el, text, ms, delay) {
  clearInterval(el._t);
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) {
    el.textContent = text;
    return;
  }
  el.innerHTML = "";
  const u = L == "ar" ? text.split(/(\s+)/) : [...text];
  const s = u.map((ch) => {
    const x = document.createElement("span");
    x.textContent = ch;
    x.style.visibility = "hidden";
    el.appendChild(x);
    return x;
  });
  let i = 0;
  el._t = setTimeout(() => {
    el._t = setInterval(() => {
      if (i >= s.length) {
        clearInterval(el._t);
        return;
      }
      s[i++].style.visibility = "visible";
      log.scrollTop = log.scrollHeight;
    }, ms);
  }, delay || 0);
}
function typeHero() {
  const a = $("[data-i=hello]"),
    b = $("[data-i=name]"),
    ms = L == "ar" ? 110 : 38,
    d = T[L].hello.length * (L == "ar" ? 0 : ms) + (L == "ar" ? 400 : 150);
  typeInto(a, T[L].hello, ms);
  typeInto(b, T[L].name, ms, d);
}
let rt = 0;
function rotate() {
  const k = ++rt,
    el = $("#rot"),
    w = T[L].rot;
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) {
    el.textContent = w[0];
    return;
  }
  let i = 0,
    j = 0,
    del = false;
  (function tick() {
    if (k !== rt) return;
    const s = w[i];
    if (!del) {
      j++;
      el.textContent = s.slice(0, j);
      if (j == s.length) {
        del = true;
        return setTimeout(tick, 1600);
      }
    } else {
      j--;
      el.textContent = s.slice(0, j);
      if (j == 0) {
        del = false;
        i = (i + 1) % w.length;
      }
    }
    setTimeout(tick, del ? 35 : 70);
  })();
}
$("#lang").onclick = () => {
  setLang(L == "en" ? "ar" : "en");
  typeHero();
  setTimeout(rotate, 900);
};

/* ---------- chat (demo) ---------- */
const log = $("#log"),
  inp = $("#msg");
let step = -1;
function add(t, u, ty) {
  const d = document.createElement("div");
  d.className = "m" + (u ? " u" : "");
  d.textContent = t;
  log.appendChild(d);
  log.scrollTop = log.scrollHeight;
  if (ty) typeInto(d, t, L == "ar" ? 90 : 20);
  return d;
}
let greeted = false;
function greet(ty) {
  if (greeted) return;
  greeted = true;
  add(T[L].hi, 0, ty);
}
/* TODO RAG: replace this with a fetch() to your backend endpoint, sending {text, lang} */
async function askAssistant(text) {
  await new Promise((r) => setTimeout(r, 500));
  const k = T[L].kb.find((x) => x[0].test(text));
  return k ? k[1] : T[L].def;
}
async function reply(t) {
  if (step >= 0) {
    step++;
    add(T[L]["b" + Math.min(step, 3)]);
    if (step >= 3) step = -1;
    return;
  }
  add(await askAssistant(t));
}
function startBooking() {
  greet(false);
  step = 0;
  add(T[L].b0);
  go();
}
function go() {
  $("#assistant").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => inp.focus({ preventScroll: true }), 600);
}
async function submit() {
  const t = inp.value.trim();
  if (!t) return;
  inp.value = "";
  add(t, 1);
  await reply(t);
}
$("#send").onclick = submit;
inp.onkeydown = (e) => {
  if (e.key == "Enter") submit();
};
$("#bBook").onclick = () => {
  if (step < 0) {
    startBooking();
  } else go();
};
$("#bExplore").onclick = go;
new IntersectionObserver(
  (e, o) => {
    if (e[0].isIntersecting) {
      greet(true);
      o.disconnect();
    }
  },
  { threshold: 0.6 },
).observe(log);
setLang("en");
typeHero();
setTimeout(rotate, 1400);
document.getElementById("lang").addEventListener("click", () => {
  log.firstChild && (log.firstChild.textContent = T[L].hi);
});

/* ---------- background: code that lights up near the mouse ---------- */
const cv = $("#bg"),
  cx = cv.getContext("2d"),
  CW = 13,
  RH = 18,
  R = 170;
const toks =
  'function const let return => { } ( ) ; [ ] < > = + - && || if else for while push length querySelector getAttribute new class async await import 0 1 ./ /* */ "str" null this'.split(
    " ",
  );
let W,
  H,
  D = 1,
  cols,
  rows,
  cells,
  cache,
  cc,
  mx = -999,
  my = -999,
  off = 0,
  last = 0;
const rnd = (a) => a[(Math.random() * a.length) | 0];
function build() {
  W = innerWidth;
  H = innerHeight;
  D = Math.min(devicePixelRatio || 1, 2);
  cv.width = W * D;
  cv.height = H * D;
  cv.style.width = W + "px";
  cv.style.height = H + "px";
  cols = Math.ceil(W / CW) + 1;
  rows = Math.ceil(H / RH) + 2;
  cells = [];
  for (let r = 0; r < rows; r++) {
    let s = "";
    while (s.length < cols) s += rnd(toks) + " ";
    cells.push(s.slice(0, cols).split(""));
  }
  cache = document.createElement("canvas");
  cache.width = W * D;
  cache.height = rows * RH * D;
  cc = cache.getContext("2d");
  cc.scale(D, D);
  cc.font = "12px monospace";
  cc.textBaseline = "top";
  cc.fillStyle = "#ffffff1c";
  cells.forEach((row, r) =>
    row.forEach((ch, c) => {
      if (ch != " ") cc.fillText(ch, c * CW, r * RH);
    }),
  );
  cx.font = "12px monospace";
  cx.textBaseline = "top";
  cx.setTransform(D, 0, 0, D, 0, 0);
}
function frame(t) {
  const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
  if (!still) off = (off + 0.15) % (rows * RH);
  cx.clearRect(0, 0, W, H);
  cx.drawImage(cache, 0, -off, W, rows * RH);
  cx.drawImage(cache, 0, rows * RH - off, W, rows * RH);
  if (mx > -900) {
    const flick = t - last > 90;
    if (flick) last = t;
    for (let r = 0; r < rows; r++) {
      const y = (((r * RH - off) % (rows * RH)) + rows * RH) % (rows * RH);
      if (Math.abs(y - my) > R) continue;
      const c0 = Math.max(0, Math.floor((mx - R) / CW)),
        c1 = Math.min(cols - 1, Math.ceil((mx + R) / CW));
      for (let c = c0; c <= c1; c++) {
        const ch = cells[r][c];
        if (ch == " ") continue;
        const d = Math.hypot(c * CW - mx, y - my);
        if (d > R) continue;
        if (flick && Math.random() < 0.04)
          cells[r][c] = rnd("01{}();=<>/[]+*&|".split(""));
        const a = 1 - d / R;
        cx.fillStyle = `rgba(255,${(101 + a * 80) | 0},${(63 + a * 40) | 0},${a * 0.95})`;
        cx.shadowColor = "#ff653f";
        cx.shadowBlur = a * 8;
        cx.fillText(ch, c * CW, y);
      }
    }
    cx.shadowBlur = 0;
  }
  requestAnimationFrame(frame);
}
let rz;
addEventListener("resize", () => {
  clearTimeout(rz);
  rz = setTimeout(() => {
    if (Math.abs(innerWidth - W) > 40 || Math.abs(innerHeight - H) > 160)
      build();
  }, 200);
});
addEventListener("mousemove", (e) => {
  mx = e.clientX;
  my = e.clientY;
});
addEventListener(
  "touchmove",
  (e) => {
    mx = e.touches[0].clientX;
    my = e.touches[0].clientY;
  },
  { passive: true },
);
document.addEventListener("mouseleave", () => {
  mx = -999;
});
addEventListener("touchend", () =>
  setTimeout(() => {
    mx = -999;
  }, 900),
);
build();
requestAnimationFrame(frame);
const links = [...document.querySelectorAll("nav a")],
  secs = links.map((a) => document.querySelector(a.getAttribute("href")));
function spy() {
  let i = 0;
  const y = innerHeight * 0.4;
  secs.forEach((s, k) => {
    if (s.getBoundingClientRect().top <= y) i = k;
  });
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4)
    i = secs.length - 1;
  links.forEach((a, k) => {
    a.classList.toggle("on", k == i);
    k == i
      ? a.setAttribute("aria-current", "true")
      : a.removeAttribute("aria-current");
  });
}
addEventListener("scroll", spy, { passive: true });
addEventListener("resize", spy);
spy();
const mb = $("#menu"),
  nv = $("#nav");
function menu(o) {
  nv.classList.toggle("open", o);
  mb.setAttribute("aria-expanded", o);
}
mb.onclick = () => menu(!nv.classList.contains("open"));
nv.addEventListener("click", (e) => {
  if (e.target.closest("a")) menu(false);
});
addEventListener("keydown", (e) => {
  if (e.key == "Escape") menu(false);
});
addEventListener("scroll", () => menu(false), { passive: true });
const G =
  "header,.btn,.chat,.m,input,.grid>div,.chips span,footer,.lang,.soc a,.menu";
let gq = 0;
addEventListener("pointermove", (e) => {
  if (gq) return;
  gq = requestAnimationFrame(() => {
    gq = 0;
    document.querySelectorAll(G).forEach((n) => {
      const r = n.getBoundingClientRect();
      n.style.setProperty("--x", e.clientX - r.left + "px");
      n.style.setProperty("--y", e.clientY - r.top + "px");
    });
  });
});
