/* =========================================================================
 *  交互逻辑：渲染内容、中英切换、滚动效果
 *  正常情况下你不需要改这个文件，改内容请改 content.js
 * ========================================================================= */

// 当前语言：优先读上次选择，默认中文
let lang = localStorage.getItem("lang") || "zh";

// 取双语字段的辅助函数：值可能是 {zh,en} 对象，也可能是普通字符串
const t = (v) => (v && typeof v === "object" && ("zh" in v) ? v[lang] : v);

/* ---------- 渲染各区块 ---------- */
function render() {
  document.documentElement.lang = lang === "zh" ? "zh" : "en";

  // 固定 UI 文案（带 data-ui="a.b" 的元素）
  document.querySelectorAll("[data-ui]").forEach((el) => {
    const path = el.dataset.ui.split(".");
    let v = UI;
    path.forEach((k) => (v = v[k]));
    el.textContent = t(v);
  });

  // Hero
  const p = CONTENT.profile;
  const avatar = document.getElementById("heroAvatar");
  if (p.avatar) {
    avatar.style.backgroundImage = `url('${p.avatar}')`;
    avatar.textContent = "";
  } else {
    avatar.textContent = t(p.name).trim().charAt(0);
  }
  document.getElementById("heroName").textContent = t(p.name);
  document.getElementById("heroTagline").textContent = t(p.tagline);
  document.getElementById("heroIntro").textContent = t(p.intro);

  const cta = document.getElementById("heroCta");
  cta.innerHTML = "";
  cta.appendChild(makeLink("#projects", t(UI.hero.cta1), "btn btn--primary"));
  if (p.resumeUrl) {
    const r = makeLink(p.resumeUrl, t(UI.hero.resume), "btn btn--ghost");
    r.target = "_blank";
    cta.appendChild(r);
  }

  // About
  const aboutBody = document.getElementById("aboutBody");
  aboutBody.innerHTML = "";
  CONTENT.about.paragraphs[lang].forEach((para) => {
    const el = document.createElement("p");
    el.textContent = para;
    aboutBody.appendChild(el);
  });

  // Skills
  const skillsList = document.getElementById("skillsList");
  skillsList.innerHTML = "";
  CONTENT.skills.forEach((s) => {
    const el = document.createElement("span");
    el.className = "skill";
    el.textContent = s;
    skillsList.appendChild(el);
  });

  // Projects
  const projectsList = document.getElementById("projectsList");
  projectsList.innerHTML = "";
  CONTENT.projects.forEach((proj) => projectsList.appendChild(makeProject(proj)));

  // Achievements
  const achList = document.getElementById("achievementsList");
  achList.innerHTML = "";
  CONTENT.achievements.forEach((a) => {
    const item = document.createElement("div");
    item.className = "tl-item";
    item.innerHTML = `
      <div class="tl-date">${t(a.date)}</div>
      <div class="tl-title">${t(a.title)}</div>
      <div class="tl-desc">${t(a.desc)}</div>`;
    achList.appendChild(item);
  });

  // Contact
  document.getElementById("contactIntro").textContent = t(UI.contactIntro);
  renderContact();

  // Footer
  document.getElementById("footerText").textContent = t(UI.footer);

  // 语言按钮高亮
  document.querySelectorAll(".lang-toggle__opt").forEach((o) =>
    o.classList.toggle("active", o.dataset.lang === lang)
  );
}

/* ---------- 小工具 ---------- */
function makeLink(href, text, cls) {
  const a = document.createElement("a");
  a.href = href;
  a.textContent = text;
  if (cls) a.className = cls;
  return a;
}

function makeProject(proj) {
  const card = document.createElement("article");
  card.className = "project";

  const img = document.createElement("div");
  img.className = "project__img";
  if (proj.image) img.style.backgroundImage = `url('${proj.image}')`;
  const badge = t(proj.badge);
  if (badge) {
    const b = document.createElement("span");
    b.className = "project__badge";
    b.textContent = badge;
    img.appendChild(b);
  }

  const tags = proj.tags.map((tg) => `<span class="project__tag">${tg}</span>`).join("");

  let links = "";
  if (proj.github) links += `<a href="${proj.github}" target="_blank" rel="noopener">↗ ${t(UI.projectBtns.code)}</a>`;
  if (proj.demo)   links += `<a href="${proj.demo}" target="_blank" rel="noopener">▶ ${t(UI.projectBtns.demo)}</a>`;

  const body = document.createElement("div");
  body.className = "project__body";
  body.innerHTML = `
    <h3 class="project__title">${t(proj.title)}</h3>
    <p class="project__desc">${t(proj.desc)}</p>
    <div class="project__tags">${tags}</div>
    <div class="project__links">${links}</div>`;

  card.appendChild(img);
  card.appendChild(body);
  return card;
}

function renderContact() {
  const c = CONTENT.contact;
  const box = document.getElementById("contactLinks");
  box.innerHTML = "";
  if (c.email)    box.appendChild(makeContact(`mailto:${c.email}`, "✉ " + c.email));
  if (c.github)   box.appendChild(makeContact(c.github, "GitHub", true));
  if (c.linkedin) box.appendChild(makeContact(c.linkedin, "LinkedIn", true));
  if (c.wechat) {
    const span = document.createElement("span");
    span.textContent = "WeChat: " + c.wechat;
    box.appendChild(span);
  }
  if (c.other && c.other.url) box.appendChild(makeContact(c.other.url, c.other.label || c.other.url, true));
}

function makeContact(href, text, blank) {
  const a = makeLink(href, text);
  if (blank) { a.target = "_blank"; a.rel = "noopener"; }
  return a;
}

/* ---------- 事件 ---------- */
document.getElementById("langToggle").addEventListener("click", () => {
  lang = lang === "zh" ? "en" : "zh";
  localStorage.setItem("lang", lang);
  render();
});

// 导航栏滚动加边框
const nav = document.getElementById("nav");
window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 20);
});

// 鼠标光晕跟随
const glow = document.getElementById("glow");
window.addEventListener("mousemove", (e) => {
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});

// 区块滚动入场
const observer = new IntersectionObserver(
  (entries) => entries.forEach((en) => { if (en.isIntersecting) en.target.classList.add("visible"); }),
  { threshold: 0.12 }
);
document.querySelectorAll(".section").forEach((s) => observer.observe(s));

// 首次渲染
render();
