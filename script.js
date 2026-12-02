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

const term = document.getElementById("terminal-body");
const PROMPT = '<span class="prompt">┌──(ifeanyi㉿soc)-[~]\n└─$ </span>';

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
