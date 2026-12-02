// ======================================================
//  YOUR GITHUB USERNAME — put it between the quotes,
//  e.g. const GITHUB_USERNAME = "ifeanyi-uneze";
// ======================================================
const GITHUB_USERNAME = "officialupright";
const REPOS_TO_SHOW = 6;

// ---------- Live GitHub repos ----------
async function loadGitHubRepos() {
  const grid = document.getElementById("gh-repos");
  if (!GITHUB_USERNAME) return;

  const profile = "https://github.com/" + encodeURIComponent(GITHUB_USERNAME);
  document.getElementById("gh-user").textContent = GITHUB_USERNAME;
  document.getElementById("gh-contact").href = profile;
  const allBtn = document.getElementById("gh-all");
  allBtn.href = profile + "?tab=repositories";
  allBtn.hidden = false;

  try {
    const res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(GITHUB_USERNAME)}/repos?sort=updated&per_page=100`
    );
    if (!res.ok) throw new Error(res.status);
    const repos = (await res.json())
      .filter((r) => !r.fork && r.name.toLowerCase() !== `${GITHUB_USERNAME.toLowerCase()}.github.io`)
      .slice(0, REPOS_TO_SHOW);

    grid.innerHTML = "";
    if (!repos.length) {
      grid.innerHTML = '<p class="gh-msg">No public repos yet. Push your first project to GitHub and it will show up here.</p>';
      return;
    }
    repos.forEach((r) => grid.appendChild(repoCard(r)));
  } catch (err) {
    grid.innerHTML = '<p class="gh-msg">Couldn\'t load repos from GitHub right now.</p>';
  }
}

function repoCard(r) {
  // Built with textContent so repo names/descriptions can't inject HTML
  const card = document.createElement("article");
  card.className = "project reveal visible";
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  const head = el("div", "project-head");
  head.append(el("span", "badge gh", "REPO"), el("span", "folder", "📁"));
  const meta = el("div", "repo-meta");
  if (r.language) meta.appendChild(el("span", "lang", "● " + r.language));
  meta.append(el("span", null, "★ " + r.stargazers_count), el("span", null, "⑂ " + r.forks_count));
  const link = el("a", "project-link", "view on github →");
  link.href = r.html_url; link.target = "_blank"; link.rel = "noopener";
  card.append(head, el("h4", null, r.name), el("p", null, r.description || "No description yet."), meta, link);
  return card;
}
loadGitHubRepos();

// ---------- Matrix rain background ----------
const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");
const chars = "01アイウエオカキクケコ$#@%&*<>/{}[]";
const fontSize = 16;
let columns, drops;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  columns = Math.floor(canvas.width / fontSize);
  drops = Array(columns).fill(1);
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function drawMatrix() {
  ctx.fillStyle = "rgba(5, 8, 10, 0.08)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#00ff9c";
  ctx.font = fontSize + "px monospace";
  drops.forEach((y, i) => {
    const ch = chars[Math.floor(Math.random() * chars.length)];
    ctx.fillText(ch, i * fontSize, y * fontSize);
    if (y * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
    drops[i]++;
  });
}
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  setInterval(drawMatrix, 50);
}

// ---------- Typing terminal ----------
const lines = [
  { cmd: "whoami", out: '<span class="hl">ifeanyi_uneze</span>' },
  { cmd: "cat role.txt", out: '<span class="warn">[red]</span>  Penetration Tester\n<span class="hl">[blue]</span> SOC Analyst' },
  { cmd: "nmap -sV --top-ports 3 skills.local", out:
      "PORT     STATE  SERVICE\n" +
      "443/tcp  open   web-app-pentesting\n" +
      "445/tcp  open   active-directory\n" +
      "514/tcp  open   siem-detection" },
  { cmd: "echo $MISSION", out: "Think like an attacker. Defend like an engineer." },
];

const term = document.getElementById("terminal-body");
const PROMPT = '<span class="prompt">┌──(ifeanyi㉿kali)-[~]\n└─$ </span>';

async function typeTerminal() {
  for (const line of lines) {
    const block = document.createElement("div");
    block.innerHTML = PROMPT;
    const cmdSpan = document.createElement("span");
    const cursor = document.createElement("span");
    cursor.className = "cursor"; cursor.innerHTML = "&nbsp;";
    block.append(cmdSpan, cursor);
    term.appendChild(block);
    for (const c of line.cmd) {
      cmdSpan.textContent += c;
      await sleep(45 + Math.random() * 60);
    }
    await sleep(300);
    cursor.remove();
    const out = document.createElement("div");
    out.className = "out";
    out.innerHTML = line.out + "\n\n";
    term.appendChild(out);
    await sleep(500);
  }
  const end = document.createElement("div");
  end.innerHTML = PROMPT + '<span class="cursor">&nbsp;</span>';
  term.appendChild(end);
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
typeTerminal();

// ---------- Scroll reveal ----------
const revealEls = document.querySelectorAll(".section, .card, .project, .stat, .cert");
revealEls.forEach((el) => el.classList.add("reveal"));
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("visible");
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach((el) => observer.observe(el));

// ---------- Stat counters ----------
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const target = +el.dataset.target;
    let n = 0;
    const step = Math.max(1, Math.ceil(target / 40));
    const tick = setInterval(() => {
      n = Math.min(target, n + step);
      el.textContent = n;
      if (n === target) clearInterval(tick);
    }, 35);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll(".stat-num").forEach((el) => counterObserver.observe(el));

// ---------- Project filters ----------
document.querySelectorAll(".filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const f = btn.dataset.filter;
    document.querySelectorAll(".project").forEach((p) => {
      p.classList.toggle("hidden", f !== "all" && p.dataset.type !== f);
    });
  });
});

// ---------- Mobile nav ----------
const navLinks = document.querySelector(".nav-links");
document.querySelector(".nav-toggle").addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => navLinks.classList.remove("open")));

// ---------- Footer year ----------
document.getElementById("year").textContent = new Date().getFullYear();
