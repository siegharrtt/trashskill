let SKILLS = [];

const CAT_COLORS = {
  "Video": "#e8b33c",
  "Desain": "#e07a5f",
  "Agent": "#7fc97f",
  "3D": "#6fb7d6",
  "Keamanan": "#d66f8a",
  "Dokumen": "#b49ae0",
  "Data": "#5fd0c5",
  "Lainnya": "#9aa79e"
};

const TOPIC_DESCS = {
  "Video": "Pipeline video AI, Shorts vertikal, motion graphics, subtitle, dan pemrosesan audio/ffmpeg.",
  "Desain": "UI/UX frontend, canvas design, visualisasi data, brand guidelines, dan aksesibilitas.",
  "Agent": "Arsitektur agen AI, MCP builder, manajemen memori, workflow, dan evaluasi agen.",
  "3D": "Otomasi Blender, geometry nodes, lighting lookdev, animasi, dan optimasi aset game.",
  "Keamanan": "Audit keamanan OWASP, bug bounty, OSINT, pentesting, dan pertahanan prompt injection.",
  "Dokumen": "Pembuatan dan penyuntingan dokumen PDF, DOCX, PPTX, XLSX, serta komunikasi internal.",
  "Data": "Setup, query, dan manajemen ontologi data berbasis repositori NVIDIA.",
  "Lainnya": "Skill pendukung umum seperti pengujian frontend, analitik, GitHub pro, dan penulisan."
};

const AGENTS = [
  "Claude Code", "Cursor", "Codex", "GitHub Copilot", "Windsurf",
  "Gemini CLI", "Cline", "OpenCode", "Antigravity", "VS Code",
  "Zed", "Roo", "Goose", "Trae", "Droid"
];

const CURATED_PACKS = [
  {
    id: "video-shorts",
    title: "Video & Shorts Studio",
    desc: "Paket produksi video pendek, motion graphics, presenter AI, dan audio/ffmpeg.",
    skills: ["huashu-motion", "bang-motion", "captions", "ffmpeg-pro", "hotclip", "ai-presenter-video"]
  },
  {
    id: "frontend-ui",
    title: "Frontend & Desain UI",
    desc: "Skill desain antarmuka, visualisasi data, dan audit aksesibilitas untuk web modern.",
    skills: ["frontend-design", "canvas-design", "accessibility-design-checker", "chartjs-dashboards", "d3-visualizations", "brand-guidelines"]
  },
  {
    id: "agent-mcp",
    title: "Agent Builder & MCP",
    desc: "Membangun, mengelola memori, mengevaluasi, dan merangkai workflow agen AI.",
    skills: ["ai-agents-architect", "mcp-builder", "agent-workflows", "agent-memory-architectures", "agent-evaluation", "claude-api"]
  },
  {
    id: "docs-sec",
    title: "Dokumen & Keamanan",
    desc: "Kombinasi otomasi dokumen kerja plus skill review keamanan OWASP & prompt injection.",
    skills: ["pdf", "docx", "pptx", "xlsx", "owasp-security", "prompt-injection-defense"]
  }
];

const DOCS_SECTIONS = {
  overview: `
    <h2>Overview TrashSkill</h2>
    <p>TrashSkill adalah direktori kurasi personal berisi <strong>84 skill</strong> dari <strong>15 repositori GitHub</strong> pilihan trashgod. Antarmuka ini mengadopsi struktur navigasi cepat ala <code>skills.sh</code> (Papan Peringkat padat, Packs, Topics, Creators, Audits, dan Docs) sambil tetap mempertahankan karakter visual amber-gelap dan bahasa Indonesia milik TrashSkill.</p>
    <p>Setiap entri mengarah langsung ke repositori asli dengan lisensi dan jumlah bintang GitHub yang jelas. Kamu bisa menandai skill ke <strong>Favorit</strong> untuk membuat bundel instalasi sendiri.</p>
  `,
  install: `
    <h2>Cara Install Skill</h2>
    <p>TrashSkill menyediakan dua format perintah yang bisa dipilih lewat tombol toggle di halaman utama maupun di dalam detail tiap skill:</p>
    <p><strong>1. Mode <code>npx skills</code> (ringkas, ala skills.sh)</strong></p>
    <div class="docs-code">$ npx skills add &lt;owner/repo&gt; --skill &lt;nama-skill&gt;</div>
    <p><strong>2. Mode <code>git clone</code> (manual, dari repo sumber)</strong></p>
    <div class="docs-code">$ git clone https://github.com/&lt;owner/repo&gt;.git</div>
    <p>Setelah meng-clone, baca berkas <code>SKILL.md</code> di path yang tertera pada detail skill lalu salin folder tersebut ke direktori skill agen pilihanmu (Claude Code, Cursor, Codex, Gemini CLI, Windsurf, Cline, dan lainnya).</p>
  `,
  packs: `
    <h2>Tentang Packs</h2>
    <p><strong>Packs</strong> menggabungkan beberapa skill yang saling melengkapi agar kamu tidak perlu menyalin satu per satu. Selain 4 pack kurasi bawaan (<em>Video & Shorts Studio</em>, <em>Frontend & Desain UI</em>, <em>Agent Builder & MCP</em>, dan <em>Dokumen & Keamanan</em>), TrashSkill otomatis membuat <strong>Pack Favorit Kamu</strong> dari semua skill yang kamu simpan lewat ikon bintang.</p>
  `,
  ranking: `
    <h2>Peringkat & Audit</h2>
    <p>Berbeda dengan direktori besar yang mengurutkan berdasarkan telemetri instalasi CLI, peringkat bawaan TrashSkill diurutkan berdasarkan <strong>jumlah bintang GitHub repo sumber</strong>. Itu sebabnya beberapa skill dari repo yang sama (seperti <code>anthropics/skills</code>) menampilkan angka bintang yang sama.</p>
    <p>Halaman <strong>Audits</strong> menampilkan status verifikasi secara transparan: kejelasan lisensi (MIT, Apache-2.0, AGPL-3.0, Unlicense), kategori reputasi repo berdasarkan bintang, dan tautan sumber asli. TrashSkill tidak menampilkan skor keamanan fiktif — selalu tinjau skrip dan instruksi di repo sebelum memasangnya.</p>
  `,
  faq: `
    <h2>Pertanyaan Umum (FAQ)</h2>
    <div class="faq-item">
      <strong>Apakah semua skill di TrashSkill gratis?</strong>
      <p>Semua repo sumber bersifat publik di GitHub dengan lisensi yang tercantum di tiap baris (MIT, Apache-2.0, AGPL-3.0, atau Unlicense). Pastikan mengikuti syarat lisensi masing-masing repo.</p>
    </div>
    <div class="faq-item">
      <strong>Di mana data Favorit disimpan?</strong>
      <p>Daftar skill favorit disimpan secara lokal di browser kamu menggunakan <code>localStorage</code> sehingga tidak memerlukan login atau akun tambahan.</p>
    </div>
    <div class="faq-item">
      <strong>Mengapa ada perintah <code>npx skills</code> dan <code>git clone</code>?</strong>
      <p>Untuk fleksibilitas: sebagian repo mendukung pemasangan langsung lewat CLI <code>npx skills</code>, sedangkan repo lain lebih mudah diambil lewat <code>git clone</code> manual.</p>
    </div>
  `
};

// State
const state = {
  view: "skills",
  tab: "all",
  category: "Semua",
  query: "",
  sort: "stars",
  layout: "table",
  cliMode: "npx",
  modalMode: "npx",
  auditFilter: "Semua",
  docSection: "overview",
  selectedSkill: null,
  bookmarks: new Set()
};

// Load bookmarks safely
try {
  const saved = JSON.parse(localStorage.getItem("trashskill_bookmarks") || "[]");
  if (Array.isArray(saved)) saved.forEach(k => state.bookmarks.add(k));
} catch {}

function saveBookmarks() {
  try {
    localStorage.setItem("trashskill_bookmarks", JSON.stringify([...state.bookmarks]));
  } catch {}
}

// Compute repo aggregates dynamically after fetching data/skills.json
let repoMap = {};
let REPOS = [];
function buildRepoMap() {
  repoMap = {};
  SKILLS.forEach(s => {
    if (!repoMap[s.repo]) {
      repoMap[s.repo] = { repo: s.repo, owner: s.owner, stars: s.stars, license: s.license, url: s.url, count: 0 };
    }
    repoMap[s.repo].count += 1;
  });
  REPOS = Object.values(repoMap).sort((a, b) => b.stars - a.stars);
}

// Helpers
function esc(str) {
  return String(str).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function fmtStars(n) {
  if (n >= 1000) return (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, "") + "k";
  return String(n);
}
function skillKey(s) { return `${s.repo}::${s.name}`; }
function getInstallCmd(s, mode) {
  if (mode === "npx") return `npx skills add ${s.repo} --skill ${s.name}`;
  return s.install || `git clone https://github.com/${s.repo}.git`;
}
function repoTier(stars) {
  if (stars >= 10000) return { label: "Populer ≥10k★", cls: "status-ok" };
  if (stars >= 1000) return { label: "Menengah ≥1k★", cls: "status-mid" };
  return { label: "Komunitas <1k★", cls: "status-new" };
}

let toastTimer;
function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2100);
}

async function copyText(text, btn, label) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
  showToast(label || "Perintah tersalin");
  if (btn) {
    const prev = btn.innerHTML;
    btn.classList.add("done");
    if (btn.textContent.trim().length > 1) btn.textContent = "Tersalin ✓";
    setTimeout(() => {
      btn.classList.remove("done");
      btn.innerHTML = prev;
    }, 1600);
  }
}

// Navigation
function setView(viewName) {
  state.view = viewName;
  document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v.id === `view-${viewName}`));
  document.querySelectorAll("[data-nav]").forEach(b => b.classList.toggle("active", b.dataset.nav === viewName));
  document.getElementById("mobile-nav").classList.remove("open");
  document.getElementById("mobile-menu-btn").setAttribute("aria-expanded", "false");
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (viewName === "packs") renderPacks();
  if (viewName === "audits") renderAudits();
  if (viewName === "docs") renderDocs();
}

document.querySelectorAll("[data-nav]").forEach(btn => {
  btn.addEventListener("click", () => setView(btn.dataset.nav));
});
document.getElementById("mobile-menu-btn").addEventListener("click", () => {
  const nav = document.getElementById("mobile-nav");
  const open = nav.classList.toggle("open");
  document.getElementById("mobile-menu-btn").setAttribute("aria-expanded", String(open));
});

// Hero CLI & Marquee
function updateHeroCli() {
  const code = document.getElementById("hero-cli-code");
  const cmd = state.cliMode === "npx"
    ? "npx skills add anthropics/skills"
    : "git clone https://github.com/anthropics/skills.git";
  code.innerHTML = `<span class="cli-prompt">$</span>${esc(cmd)}`;
}
document.querySelectorAll("[data-cli-mode]").forEach(btn => {
  btn.addEventListener("click", () => {
    state.cliMode = btn.dataset.cliMode;
    document.querySelectorAll("[data-cli-mode]").forEach(b => b.classList.toggle("active", b === btn));
    updateHeroCli();
    renderSkills();
  });
});
document.getElementById("hero-cli-copy").addEventListener("click", e => {
  const cmd = state.cliMode === "npx"
    ? "npx skills add anthropics/skills"
    : "git clone https://github.com/anthropics/skills.git";
  copyText(cmd, e.currentTarget, "Perintah CLI tersalin");
});

function renderMarquee() {
  const doubled = [...AGENTS, ...AGENTS];
  document.getElementById("agent-marquee").innerHTML = doubled.map(name =>
    `<span class="agent-chip"><span class="agent-dot"></span>${esc(name)}</span>`
  ).join("");
}

// Counts & Category Chips
function renderCategories() {
  const counts = {};
  SKILLS.forEach(s => counts[s.category] = (counts[s.category] || 0) + 1);
  const cats = ["Semua", ...Object.keys(counts).sort((a, b) => counts[b] - counts[a])];
  document.getElementById("category-chips").innerHTML = cats.map(c => {
    const color = CAT_COLORS[c] || "#9aa79e";
    const active = state.category === c ? " active" : "";
    const dot = c === "Semua" ? "" : `<span class="cat-dot" style="background:${color}"></span>`;
    const suffix = c === "Semua" ? "" : ` · ${counts[c]}`;
    return `<button type="button" class="chip${active}" data-cat="${esc(c)}">${dot}${esc(c)}${suffix}</button>`;
  }).join("");

  document.querySelectorAll("#category-chips .chip").forEach(b => {
    b.addEventListener("click", () => {
      state.category = b.dataset.cat;
      renderCategories();
      renderSkills();
    });
  });

  // Footer topics
  document.getElementById("footer-topics").innerHTML = cats.filter(c => c !== "Semua").map(c =>
    `<li><button type="button" data-topic-jump="${esc(c)}">${esc(c)} (${counts[c]})</button></li>`
  ).join("");
  document.querySelectorAll("[data-topic-jump]").forEach(b => {
    b.addEventListener("click", () => {
      state.category = b.dataset.topicJump;
      state.tab = "all";
      updateTabButtons();
      renderCategories();
      setView("skills");
      renderSkills();
    });
  });
}

function updateTabButtons() {
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === state.tab));
  document.getElementById("tab-all-count").textContent = SKILLS.length;
  document.getElementById("tab-pop-count").textContent = SKILLS.filter(s => s.stars >= 1000).length;
  document.getElementById("tab-saved-count").textContent = state.bookmarks.size;
}

function getFilteredSkills() {
  const q = state.query.trim().toLowerCase();
  return SKILLS.filter(s => {
    if (state.tab === "popular" && s.stars < 1000) return false;
    if (state.tab === "saved" && !state.bookmarks.has(skillKey(s))) return false;
    if (state.category !== "Semua" && s.category !== state.category) return false;
    if (q) {
      const hay = `${s.name} ${s.desc} ${s.repo} ${s.category} ${s.license}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }).sort((a, b) => {
    if (state.sort === "name") return a.name.localeCompare(b.name);
    if (state.sort === "category") return a.category.localeCompare(b.category) || b.stars - a.stars || a.name.localeCompare(b.name);
    return b.stars - a.stars || a.name.localeCompare(b.name);
  });
}

function renderSkills() {
  updateTabButtons();
  const list = getFilteredSkills();
  const metaParts = [`${list.length} dari ${SKILLS.length} skill`];
  if (state.category !== "Semua") metaParts.push(`topik ${state.category}`);
  if (state.query.trim()) metaParts.push(`"${state.query.trim()}"`);
  metaParts.push(`mode ${state.cliMode}`);
  document.getElementById("result-meta").textContent = metaParts.join(" · ");

  const container = document.getElementById("skills-container");
  const emptyEl = document.getElementById("skills-empty");
  emptyEl.hidden = list.length > 0;
  if (!list.length) {
    container.innerHTML = "";
    return;
  }

  if (state.layout === "table") {
    container.innerHTML = `
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Skill</th>
              <th>Kategori</th>
              <th>Lisensi</th>
              <th class="num">Bintang Repo</th>
              <th class="num">Aksi</th>
            </tr>
          </thead>
          <tbody>
            ${list.map((s, idx) => {
              const color = CAT_COLORS[s.category] || "#9aa79e";
              const key = skillKey(s);
              const saved = state.bookmarks.has(key);
              const copyleft = s.license === "AGPL-3.0" ? " copyleft" : "";
              return `
                <tr class="${idx < 3 ? "top-3" : ""}">
                  <td class="rank-cell">${idx + 1}</td>
                  <td>
                    <button type="button" class="skill-title-btn" data-open-key="${esc(key)}">${esc(s.name)}</button>
                    <div class="skill-sub">
                      <span class="repo-mono">${esc(s.repo)}</span>
                      ${repoMap[s.repo].count > 1 ? `<span>+${repoMap[s.repo].count - 1} di repo ini</span>` : ""}
                    </div>
                    <div class="skill-desc-line" title="${esc(s.desc)}">${esc(s.desc)}</div>
                  </td>
                  <td><span class="cat-pill"><span class="cat-dot" style="background:${color}"></span>${esc(s.category)}</span></td>
                  <td><span class="license-pill${copyleft}">${esc(s.license)}</span></td>
                  <td class="num"><span class="mono-val">★ ${fmtStars(s.stars)}</span></td>
                  <td class="actions-cell">
                    <button type="button" class="icon-btn" title="Salin perintah ${state.cliMode}" aria-label="Salin install ${esc(s.name)}" data-copy-key="${esc(key)}"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg></button>
                    <button type="button" class="icon-btn${saved ? " bookmarked" : ""}" title="${saved ? "Hapus dari favorit" : "Simpan ke favorit"}" aria-label="Favorit ${esc(s.name)}" data-bookmark-key="${esc(key)}">${saved ? "★" : "☆"}</button>
                  </td>
                </tr>`;
            }).join("")}
          </tbody>
        </table>
      </div>`;
  } else {
    container.innerHTML = `
      <div class="card-grid">
        ${list.map((s, idx) => {
          const color = CAT_COLORS[s.category] || "#9aa79e";
          const key = skillKey(s);
          const saved = state.bookmarks.has(key);
          const cmd = getInstallCmd(s, state.cliMode);
          return `
            <article class="skill-card" style="--cat:${color}">
              <div class="skill-card-top">
                <div>
                  <span style="font-family:var(--font-mono);font-size:11px;color:${idx < 3 ? "var(--amber)" : "var(--muted)"}">#${idx + 1}</span>
                  <h3><button type="button" class="skill-title-btn" data-open-key="${esc(key)}">${esc(s.name)}</button></h3>
                </div>
                <button type="button" class="icon-btn${saved ? " bookmarked" : ""}" aria-label="Favorit ${esc(s.name)}" data-bookmark-key="${esc(key)}">${saved ? "★" : "☆"}</button>
              </div>
              <p>${esc(s.desc)}</p>
              <div class="skill-card-meta">
                <span class="cat-pill"><span class="cat-dot" style="background:${color}"></span>${esc(s.category)}</span>
                <span class="license-pill">${esc(s.license)}</span>
                <span class="mono-val" style="margin-left:auto;font-size:12px">★ ${fmtStars(s.stars)}</span>
              </div>
              <div class="skill-card-cmd">
                <code title="${esc(cmd)}">$ ${esc(cmd)}</code>
                <button type="button" class="copy-pill" data-copy-key="${esc(key)}">Salin</button>
              </div>
            </article>`;
        }).join("")}
      </div>`;
  }

  // Wire row/card events
  container.querySelectorAll("[data-open-key]").forEach(b => {
    b.addEventListener("click", () => openSkillModal(b.dataset.openKey));
  });
  container.querySelectorAll("[data-copy-key]").forEach(b => {
    b.addEventListener("click", () => {
      const s = SKILLS.find(x => skillKey(x) === b.dataset.copyKey);
      if (s) copyText(getInstallCmd(s, state.cliMode), b, `Perintah ${s.name} tersalin`);
    });
  });
  container.querySelectorAll("[data-bookmark-key]").forEach(b => {
    b.addEventListener("click", () => toggleBookmark(b.dataset.bookmarkKey));
  });
}

function toggleBookmark(key) {
  const s = SKILLS.find(x => skillKey(x) === key);
  if (state.bookmarks.has(key)) {
    state.bookmarks.delete(key);
    showToast(`${s ? s.name : "Skill"} dihapus dari favorit`);
  } else {
    state.bookmarks.add(key);
    showToast(`${s ? s.name : "Skill"} disimpan ke favorit`);
  }
  saveBookmarks();
  renderSkills();
  if (state.view === "packs") renderPacks();
  if (state.selectedSkill && skillKey(state.selectedSkill) === key) {
    document.getElementById("modal-bookmark-btn").textContent = state.bookmarks.has(key) ? "Hapus dari Favorit" : "Simpan ke Favorit";
  }
}

// Modal
function openSkillModal(key) {
  const s = SKILLS.find(x => skillKey(x) === key);
  if (!s) return;
  state.selectedSkill = s;
  state.modalMode = state.cliMode;
  const color = CAT_COLORS[s.category] || "#9aa79e";
  document.getElementById("modal-cat-badge").innerHTML = `<span class="cat-pill"><span class="cat-dot" style="background:${color}"></span>${esc(s.category)}</span>`;
  document.getElementById("modal-skill-title").textContent = s.name;
  document.getElementById("modal-skill-desc").textContent = s.desc;
  document.getElementById("modal-repo").textContent = s.repo;
  document.getElementById("modal-stars").textContent = `★ ${fmtStars(s.stars)} (${s.stars.toLocaleString("id-ID")})`;
  document.getElementById("modal-license").textContent = s.license;
  document.getElementById("modal-path").textContent = s.path || "-";
  document.getElementById("modal-github-link").href = s.url;
  document.getElementById("modal-bookmark-btn").textContent = state.bookmarks.has(key) ? "Hapus dari Favorit" : "Simpan ke Favorit";
  updateModalMode();
  document.getElementById("skill-modal").classList.add("open");
}

function updateModalMode() {
  if (!state.selectedSkill) return;
  document.querySelectorAll("[data-modal-mode]").forEach(b => b.classList.toggle("active", b.dataset.modalMode === state.modalMode));
  const cmd = getInstallCmd(state.selectedSkill, state.modalMode);
  document.getElementById("modal-cmd-code").innerHTML = `<span class="cli-prompt">$</span>${esc(cmd)}`;
}

function closeSkillModal() {
  document.getElementById("skill-modal").classList.remove("open");
  state.selectedSkill = null;
}

document.querySelectorAll("[data-modal-mode]").forEach(b => {
  b.addEventListener("click", () => {
    state.modalMode = b.dataset.modalMode;
    updateModalMode();
  });
});
document.getElementById("modal-copy-btn").addEventListener("click", e => {
  if (!state.selectedSkill) return;
  copyText(getInstallCmd(state.selectedSkill, state.modalMode), e.currentTarget, `Perintah ${state.selectedSkill.name} tersalin`);
});
document.getElementById("modal-bookmark-btn").addEventListener("click", () => {
  if (!state.selectedSkill) return;
  toggleBookmark(skillKey(state.selectedSkill));
});
document.getElementById("modal-close-btn").addEventListener("click", closeSkillModal);
document.getElementById("skill-modal").addEventListener("click", e => {
  if (e.target.id === "skill-modal") closeSkillModal();
});

// Packs View
function renderPacks() {
  const savedSkills = SKILLS.filter(s => state.bookmarks.has(skillKey(s)));
  const allPacks = [...CURATED_PACKS];
  const grid = document.getElementById("packs-grid");

  const customCard = `
    <article class="pack-card" style="border-color:var(--border-strong)">
      <div class="pack-top">
        <h3>Pack Favorit Kamu</h3>
        <span class="license-pill">${savedSkills.length} skill</span>
      </div>
      <p class="pack-desc">${savedSkills.length ? "Bundel pribadi otomatis dari semua skill yang kamu simpan dengan ikon bintang." : "Belum ada skill favorit. Klik ikon ☆ pada tabel skill untuk menyusun pack sendiri."}</p>
      <div class="tag-list">
        ${savedSkills.slice(0, 8).map(s => `<span class="mini-tag">${esc(s.name)}</span>`).join("")}
        ${savedSkills.length > 8 ? `<span class="mini-tag">+${savedSkills.length - 8} lagi</span>` : ""}
      </div>
      <div class="pack-actions">
        ${savedSkills.length
          ? `<button type="button" class="btn-primary" id="copy-saved-pack">Salin semua perintah</button>
             <button type="button" class="btn-ghost" id="view-saved-tab">Lihat di Papan Peringkat</button>`
          : `<button type="button" class="btn-ghost" data-nav-inline="skills">Pilih skill dulu</button>`}
      </div>
    </article>`;

  const curatedCards = allPacks.map(p => {
    const items = p.skills.map(n => SKILLS.find(s => s.name === n)).filter(Boolean);
    return `
      <article class="pack-card">
        <div class="pack-top">
          <h3>${esc(p.title)}</h3>
          <span class="license-pill">${items.length} skill</span>
        </div>
        <p class="pack-desc">${esc(p.desc)}</p>
        <div class="tag-list">
          ${items.map(s => `<span class="mini-tag">${esc(s.name)}</span>`).join("")}
        </div>
        <div class="pack-actions">
          <button type="button" class="btn-primary" data-copy-pack="${esc(p.id)}">Salin paket (${state.cliMode})</button>
          <button type="button" class="btn-ghost" data-bookmark-pack="${esc(p.id)}">Simpan semua ke Favorit</button>
        </div>
      </article>`;
  }).join("");

  grid.innerHTML = customCard + curatedCards;

  const copySavedBtn = document.getElementById("copy-saved-pack");
  if (copySavedBtn) {
    copySavedBtn.addEventListener("click", () => {
      const cmds = [...new Set(savedSkills.map(s => getInstallCmd(s, state.cliMode)))].join("\n");
      copyText(cmds, copySavedBtn, `${savedSkills.length} perintah favorit tersalin`);
    });
  }
  const viewSavedBtn = document.getElementById("view-saved-tab");
  if (viewSavedBtn) {
    viewSavedBtn.addEventListener("click", () => {
      state.tab = "saved";
      state.category = "Semua";
      renderCategories();
      setView("skills");
      renderSkills();
    });
  }
  grid.querySelectorAll("[data-nav-inline]").forEach(b => b.addEventListener("click", () => setView(b.dataset.navInline)));
  grid.querySelectorAll("[data-copy-pack]").forEach(b => {
    b.addEventListener("click", () => {
      const p = CURATED_PACKS.find(x => x.id === b.dataset.copyPack);
      const items = p.skills.map(n => SKILLS.find(s => s.name === n)).filter(Boolean);
      const cmds = [...new Set(items.map(s => getInstallCmd(s, state.cliMode)))].join("\n");
      copyText(cmds, b, `Paket "${p.title}" tersalin`);
    });
  });
  grid.querySelectorAll("[data-bookmark-pack]").forEach(b => {
    b.addEventListener("click", () => {
      const p = CURATED_PACKS.find(x => x.id === b.dataset.bookmarkPack);
      p.skills.forEach(n => {
        const s = SKILLS.find(x => x.name === n);
        if (s) state.bookmarks.add(skillKey(s));
      });
      saveBookmarks();
      updateTabButtons();
      renderPacks();
      showToast(`Skill dari "${p.title}" ditambahkan ke Favorit`);
    });
  });
}

// Topics View
function renderTopics() {
  const counts = {};
  const samples = {};
  SKILLS.forEach(s => {
    counts[s.category] = (counts[s.category] || 0) + 1;
    if (!samples[s.category]) samples[s.category] = [];
    if (samples[s.category].length < 4) samples[s.category].push(s.name);
  });
  const ordered = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);
  document.getElementById("topics-grid").innerHTML = ordered.map(cat => {
    const color = CAT_COLORS[cat] || "#9aa79e";
    return `
      <button type="button" class="topic-card" data-open-topic="${esc(cat)}">
        <div class="topic-top">
          <h3 style="display:flex;align-items:center;gap:8px"><span class="cat-dot" style="background:${color};width:9px;height:9px"></span>${esc(cat)}</h3>
          <span class="license-pill">${counts[cat]} skill</span>
        </div>
        <p class="topic-desc">${esc(TOPIC_DESCS[cat] || "")}</p>
        <div class="tag-list">
          ${samples[cat].map(n => `<span class="mini-tag">${esc(n)}</span>`).join("")}
        </div>
      </button>`;
  }).join("");
  document.querySelectorAll("[data-open-topic]").forEach(b => {
    b.addEventListener("click", () => {
      state.category = b.dataset.openTopic;
      state.tab = "all";
      renderCategories();
      setView("skills");
      renderSkills();
    });
  });
}

// Creators View
function renderCreators() {
  document.getElementById("creators-tbody").innerHTML = REPOS.map((r, i) => `
    <tr>
      <td class="rank-cell">${i + 1}</td>
      <td>
        <a href="${esc(r.url)}" target="_blank" rel="noopener" style="font-weight:700;color:var(--text)">${esc(r.repo)}</a>
        <div class="skill-sub"><span class="repo-mono">@${esc(r.owner)}</span></div>
      </td>
      <td class="num"><span class="mono-val">${r.count}</span></td>
      <td><span class="license-pill${r.license === "AGPL-3.0" ? " copyleft" : ""}">${esc(r.license)}</span></td>
      <td class="num"><span class="mono-val">★ ${fmtStars(r.stars)}</span></td>
      <td class="num">
        <button type="button" class="copy-pill" data-filter-repo="${esc(r.repo)}">Lihat skill</button>
      </td>
    </tr>`).join("");
  document.querySelectorAll("[data-filter-repo]").forEach(b => {
    b.addEventListener("click", () => {
      state.query = b.dataset.filterRepo;
      state.category = "Semua";
      state.tab = "all";
      document.getElementById("search-input").value = state.query;
      renderCategories();
      setView("skills");
      renderSkills();
    });
  });
}

// Audits View
function renderAudits() {
  const filters = ["Semua", "MIT", "Apache-2.0", "AGPL-3.0", "Unlicense", "Repo ≥10k★"];
  document.getElementById("audit-filters").innerHTML = filters.map(f =>
    `<button type="button" class="chip${state.auditFilter === f ? " active" : ""}" data-audit-f="${esc(f)}">${esc(f)}</button>`
  ).join("");
  document.querySelectorAll("[data-audit-f]").forEach(b => {
    b.addEventListener("click", () => {
      state.auditFilter = b.dataset.auditF;
      renderAudits();
    });
  });

  const rows = SKILLS.filter(s => {
    if (state.auditFilter === "Semua") return true;
    if (state.auditFilter === "Repo ≥10k★") return s.stars >= 10000;
    return s.license === state.auditFilter;
  }).sort((a, b) => b.stars - a.stars || a.name.localeCompare(b.name));

  document.getElementById("audits-tbody").innerHTML = rows.map((s, i) => {
    const tier = repoTier(s.stars);
    return `
      <tr>
        <td class="rank-cell">${i + 1}</td>
        <td>
          <button type="button" class="skill-title-btn" data-audit-open="${esc(skillKey(s))}">${esc(s.name)}</button>
          <div class="skill-sub"><span class="repo-mono">${esc(s.repo)}</span></div>
        </td>
        <td><span class="license-pill${s.license === "AGPL-3.0" ? " copyleft" : ""}">${esc(s.license)}</span></td>
        <td><span class="status-badge ${tier.cls}">${tier.label}</span></td>
        <td><a href="${esc(s.url)}" target="_blank" rel="noopener" class="status-badge status-ok">Tautan valid ↗</a></td>
      </tr>`;
  }).join("");
  document.querySelectorAll("[data-audit-open]").forEach(b => {
    b.addEventListener("click", () => openSkillModal(b.dataset.auditOpen));
  });
}

// Docs View
function renderDocs() {
  document.querySelectorAll("[data-doc]").forEach(b => b.classList.toggle("active", b.dataset.doc === state.docSection));
  document.getElementById("docs-content").innerHTML = DOCS_SECTIONS[state.docSection] || DOCS_SECTIONS.overview;
}
document.querySelectorAll("[data-doc]").forEach(b => {
  b.addEventListener("click", () => {
    state.docSection = b.dataset.doc;
    renderDocs();
  });
});
document.querySelectorAll("[data-doc-jump]").forEach(b => {
  b.addEventListener("click", () => {
    state.docSection = b.dataset.docJump;
    setView("docs");
    renderDocs();
  });
});
document.querySelectorAll("[data-footer-tab]").forEach(b => {
  b.addEventListener("click", () => {
    state.tab = b.dataset.footerTab;
    state.category = "Semua";
    renderCategories();
    setView("skills");
    renderSkills();
  });
});

// Controls wiring
document.getElementById("search-input").addEventListener("input", e => {
  state.query = e.target.value;
  renderSkills();
});
document.getElementById("sort-select").addEventListener("change", e => {
  state.sort = e.target.value;
  renderSkills();
});
document.querySelectorAll(".tab-btn").forEach(b => {
  b.addEventListener("click", () => {
    state.tab = b.dataset.tab;
    renderSkills();
  });
});
document.querySelectorAll("[data-layout]").forEach(b => {
  b.addEventListener("click", () => {
    state.layout = b.dataset.layout;
    document.querySelectorAll("[data-layout]").forEach(x => x.classList.toggle("active", x === b));
    renderSkills();
  });
});
document.getElementById("reset-filters-btn").addEventListener("click", () => {
  state.query = "";
  state.category = "Semua";
  state.tab = "all";
  document.getElementById("search-input").value = "";
  renderCategories();
  renderSkills();
});

// Keyboard shortcuts (/ for search, Esc to close modal)
document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    closeSkillModal();
    return;
  }
  if (e.key === "/" && state.view === "skills" && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
    e.preventDefault();
    document.getElementById("search-input").focus();
  }
});

// Init
renderMarquee();
renderDocs();

fetch("data/skills.json")
  .then(r => {
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return r.json();
  })
  .then(data => {
    SKILLS = Array.isArray(data) ? data : [];
    buildRepoMap();
    document.getElementById("stat-skills").textContent = SKILLS.length;
    document.getElementById("stat-repos").textContent = REPOS.length;
    renderCategories();
    renderTopics();
    renderCreators();
    renderSkills();
  })
  .catch(() => {
    document.getElementById("stat-skills").textContent = "0";
    document.getElementById("stat-repos").textContent = "0";
    document.getElementById("skills-empty").hidden = false;
    document.getElementById("skills-empty").innerHTML = "<p><strong>Gagal memuat data/skills.json.</strong></p><p>Pastikan file data/skills.json tersedia dan situs dijalankan lewat HTTP server.</p>";
  });
