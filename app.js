const CAT_COLORS = {
  "Video": "#8a6108", "Desain": "#b03d22", "Agent": "#2e7d32", "3D": "#1d6f96",
  "Keamanan": "#b03060", "Dokumen": "#6a4bb0", "Data": "#0f766e", "Lainnya": "#5c665e"
};
let skills = [], activeCat = "Semua", query = "", activeSort = "stars";
const repoCounts = {};

const grid = document.getElementById("grid");
const empty = document.getElementById("empty");
const resultLine = document.getElementById("result-line");
const toast = document.getElementById("toast");
let toastTimer;

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function esc(s) {
  return s.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function fmtStars(n) {
  return n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, "") + "k" : String(n);
}

function renderCats() {
  const counts = {};
  skills.forEach(s => counts[s.category] = (counts[s.category] || 0) + 1);
  const cats = ["Semua", ...Object.keys(counts).sort((a, b) => counts[b] - counts[a])];
  document.getElementById("cats").innerHTML = cats.map(c =>
    `<button type="button" class="chip${c === activeCat ? " on" : ""}" data-cat="${esc(c)}">${esc(c)}${c === "Semua" ? "" : " · " + counts[c]}</button>`
  ).join("");
  document.querySelectorAll(".chip").forEach(b => b.addEventListener("click", () => {
    activeCat = b.dataset.cat; updateCats(); render(true);
  }));
}

function updateCats() {
  document.querySelectorAll(".chip").forEach(b =>
    b.classList.toggle("on", b.dataset.cat === activeCat));
}

function render(fadeGrid = false) {
  const q = query.trim().toLowerCase();
  const list = skills.filter(s =>
    (activeCat === "Semua" || s.category === activeCat) &&
    (!q || (s.name + " " + s.desc + " " + s.repo + " " + s.category).toLowerCase().includes(q))
  ).sort((a, b) =>
    activeSort === "name" ? a.name.localeCompare(b.name) :
    activeSort === "category" ? a.category.localeCompare(b.category) || b.stars - a.stars :
    b.stars - a.stars || a.name.localeCompare(b.name)
  );
  resultLine.textContent = list.length + " dari " + skills.length + " skill" +
    (activeCat !== "Semua" ? " · kategori " + activeCat : "") +
    (q ? " · pencarian \"" + query.trim() + "\"" : "");
  empty.hidden = list.length > 0;
  grid.innerHTML = list.map((s, i) => `
    <article class="card" style="--cat:${CAT_COLORS[s.category] || "#888"}">
      <div class="rank" aria-label="Peringkat ${i + 1}">${i + 1}</div>
      <div class="card-main">
        <h2><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a></h2>
        <p>${esc(s.desc)}</p>
        <div class="meta">
          <span class="cat">${esc(s.category)}</span>
          <span>${esc(s.repo)}</span>
          ${repoCounts[s.repo] > 1 ? `<span>+${repoCounts[s.repo] - 1} skill lain dari repo ini</span>` : ""}
        </div>
      </div>
      <div class="metrics" aria-label="Metrik repo sumber">
        <span><strong>★ ${fmtStars(s.stars)}</strong><small>bintang repo</small></span>
        <span><strong>${esc(s.license)}</strong><small>lisensi</small></span>
      </div>
      <div class="cmd">
        <code title="${esc(s.install)}"><span class="prompt">$</span> ${esc(s.install)}</code>
        <button type="button" class="copy" data-cmd="${esc(s.install)}" data-name="${esc(s.name)}">Salin install</button>
      </div>
    </article>`).join("");
  grid.querySelectorAll(".copy").forEach(b => b.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(b.dataset.cmd);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = b.dataset.cmd; document.body.appendChild(ta);
      ta.select(); document.execCommand("copy"); ta.remove();
    }
    const old = b.textContent;
    b.textContent = "Tersalin ✓"; b.classList.add("done");
    showToast("Perintah install " + b.dataset.name + " tersalin");
    setTimeout(() => { b.textContent = old; b.classList.remove("done"); }, 2000);
  }));
  if (fadeGrid && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    grid.classList.remove("fading");
    void grid.offsetWidth;
    grid.classList.add("fading");
  }
}

document.querySelectorAll(".sort").forEach(b => b.addEventListener("click", () => {
  activeSort = b.dataset.sort;
  document.querySelectorAll(".sort").forEach(x => x.classList.toggle("on", x === b));
  render(true);
}));
document.getElementById("q").addEventListener("input", e => { query = e.target.value; render(); });
document.getElementById("reset").addEventListener("click", () => {
  query = ""; activeCat = "Semua";
  document.getElementById("q").value = "";
  updateCats(); render();
});

fetch("data/skills.json")
  .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
  .then(data => {
    skills = data;
    skills.forEach(s => repoCounts[s.repo] = (repoCounts[s.repo] || 0) + 1);
    document.getElementById("stat-count").textContent = skills.length;
    document.getElementById("stat-repos").textContent = new Set(skills.map(s => s.repo)).size;
    renderCats(); render();
  })
  .catch(() => {
    resultLine.textContent = "Gagal memuat data skill. Coba muat ulang halaman.";
  });
