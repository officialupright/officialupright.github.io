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
  { cmd: "whoami", out: '<span class="hl">ifeanyi_solomon_uneze</span>' },
  { cmd: "cat role.txt", out: '<span class="hl">[blue]</span> SOC Analyst Intern @ MAPELEAD\n<span class="hl">[loc]</span>  Lagos, Nigeria | Remote' },
  { cmd: "tail -n 3 /var/log/soc/today.log", out:
      '<span class="warn">[ALERT]</span> T1110 brute force -> 4624 success\n' +
      "[TRIAGE] enrich IOCs -> VirusTotal, AbuseIPDB\n" +
      '<span class="hl">[CLOSED]</span> contained, report filed' },
  { cmd: "echo $MOTTO", out: "Detect early. Respond fast. Document everything." },
];

const PROMPT = '<span class="prompt">┌──(ifeanyi㉿soc)-[~]\n└─$ </span>';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Types the lines into a terminal. stop() lets the intro be skipped mid-typing.
async function typeTerminal(term, script, stop = () => false) {
  for (const line of script) {
    if (stop()) return;
    const block = document.createElement("div");
    block.innerHTML = PROMPT;
    const cmdSpan = document.createElement("span");
    const cursor = document.createElement("span");
    cursor.className = "cursor"; cursor.innerHTML = "&nbsp;";
    block.append(cmdSpan, cursor);
    term.appendChild(block);
    for (const c of line.cmd) {
      if (stop()) return;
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

// Fills a terminal instantly (no typing animation)
function renderTerminal(term, script) {
  term.innerHTML = script.map((l) => PROMPT + l.cmd + '<div class="out">' + l.out + "\n\n</div>").join("") +
    PROMPT + '<span class="cursor">&nbsp;</span>';
}

const heroTerm = document.getElementById("terminal-body");
const intro = document.getElementById("intro");
const showIntro = !!intro && document.documentElement.classList.contains("intro-active");

if (showIntro) {
  // Intro: terminal types full-screen first, then fades out to reveal the page
  renderTerminal(heroTerm, lines);
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    intro.classList.add("done");
    document.documentElement.classList.remove("intro-active");
    try { sessionStorage.setItem("introSeen", "1"); } catch (e) {}
    setTimeout(() => intro.remove(), 700);
  };
  document.getElementById("intro-skip").addEventListener("click", finish);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" || e.key === "Enter") finish(); });
  const bootScript = lines.concat([{ cmd: "./launch_portfolio.sh", out: '<span class="hl">[ok]</span> loading portfolio...' }]);
  typeTerminal(document.getElementById("intro-body"), bootScript, () => finished)
    .then(() => sleep(700))
    .then(finish);
} else {
  if (intro) intro.remove();
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) renderTerminal(heroTerm, lines);
  else typeTerminal(heroTerm, lines);
}

// ---------- Scroll reveal ----------
const revealEls = document.querySelectorAll(".section, .card, .project, .stat, .cert, .job");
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
    }, 80);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll(".stat-num").forEach((el) => counterObserver.observe(el));

// ---------- Mobile nav ----------
const navLinks = document.querySelector(".nav-links");
document.querySelector(".nav-toggle").addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => navLinks.classList.remove("open")));

// ---------- Footer year ----------
document.getElementById("year").textContent = new Date().getFullYear();
