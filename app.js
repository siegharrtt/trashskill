let SKILLS = [];

const CAT_COLORS = {
  "Video": "#e8b33c",
  "Desain": "#e07a5f",
  "Agent": "#7c9cff",
  "3D": "#6fb7d6",
  "Keamanan": "#d66f8a",
  "Dokumen": "#b49ae0",
  "Data": "#38bdf8",
  "Lainnya": "#9aa79e"
};

// Display labels for categories; internal keys in data/skills.json stay unchanged
const CAT_LABELS = {
  "Video": "Video",
  "Desain": "Design",
  "Agent": "Agent",
  "3D": "3D",
  "Keamanan": "Security",
  "Dokumen": "Documents",
  "Data": "Data",
  "Lainnya": "Other"
};
function catLabel(c) { return CAT_LABELS[c] || c; }

const TOPIC_DESCS = {
  "Video": "AI video pipelines, vertical Shorts, motion graphics, subtitles, and audio/ffmpeg processing.",
  "Desain": "Frontend UI/UX, canvas design, data visualization, brand guidelines, and accessibility.",
  "Agent": "AI agent architecture, MCP building, memory management, workflows, and agent evaluation.",
  "3D": "Blender automation, geometry nodes, lighting lookdev, animation, and game asset optimization.",
  "Keamanan": "OWASP security audits, bug bounty, OSINT, pentesting, and prompt injection defense.",
  "Dokumen": "Creating and editing PDF, DOCX, PPTX, and XLSX documents, plus internal communications.",
  "Data": "Setup, querying, and management of data ontologies based on NVIDIA repositories.",
  "Lainnya": "General supporting skills such as frontend testing, analytics, GitHub pro, and writing."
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
    desc: "A short-video production pack: motion graphics, AI presenters, and audio/ffmpeg.",
    skills: ["huashu-motion", "bang-motion", "captions", "ffmpeg-pro", "hotclip", "ai-presenter-video"]
  },
  {
    id: "frontend-ui",
    title: "Frontend & UI Design",
    desc: "Interface design, data visualization, and accessibility audit skills for the modern web.",
    skills: ["frontend-design", "canvas-design", "accessibility-design-checker", "chartjs-dashboards", "d3-visualizations", "brand-guidelines"]
  },
  {
    id: "agent-mcp",
    title: "Agent Builder & MCP",
    desc: "Build AI agents, manage their memory, evaluate them, and wire up their workflows.",
    skills: ["ai-agents-architect", "mcp-builder", "agent-workflows", "agent-memory-architectures", "agent-evaluation", "claude-api"]
  },
  {
    id: "docs-sec",
    title: "Documents & Security",
    desc: "Work-document automation combined with OWASP security review and prompt injection skills.",
    skills: ["pdf", "docx", "pptx", "xlsx", "owasp-security", "prompt-injection-defense"]
  }
];

const DOCS_SECTIONS = {
  overview: `
    <h3>TrashSkill Overview</h3>
    <p>TrashSkill is a personal curated directory of <strong>84 skills</strong> from <strong>15 GitHub repositories</strong> hand-picked by trashgod. The interface uses a fast navigation structure (dense Leaderboard, Packs, Topics, Creators, Audits, and Docs) with TrashSkill's own stealth terminal character.</p>
    <p>Every entry links straight to the original repository, with its license and GitHub star count shown clearly. You can mark skills as <strong>Favorites</strong> to build your own install bundle.</p>
  `,
  install: `
    <h3>How to Install a Skill</h3>
    <p>TrashSkill offers two command formats, switchable via the toggle on the home page and inside each skill's detail view:</p>
    <p><strong>1. <code>npx skills</code> mode (concise)</strong></p>
    <div class="docs-code">$ npx skills add &lt;owner/repo&gt; --skill &lt;skill-name&gt;</div>
    <p><strong>2. <code>git clone</code> mode (manual, from the source repo)</strong></p>
    <div class="docs-code">$ git clone https://github.com/&lt;owner/repo&gt;.git</div>
    <p>After cloning, read the <code>SKILL.md</code> file at the path shown in the skill details, then copy that folder into your agent's skill directory (Claude Code, Cursor, Codex, Gemini CLI, Windsurf, Cline, and more).</p>
  `,
  packs: `
    <h3>About Packs</h3>
    <p><strong>Packs</strong> bundle complementary skills so you don't have to copy them one by one. Besides the 4 built-in curated packs (<em>Video & Shorts Studio</em>, <em>Frontend & UI Design</em>, <em>Agent Builder & MCP</em>, and <em>Documents & Security</em>), TrashSkill automatically builds <strong>Your Favorites Pack</strong> from every skill you save with the star icon.</p>
  `,
  ranking: `
    <h3>Ranking & Audits</h3>
    <p>Unlike large directories that rank by CLI install telemetry, TrashSkill's default ranking is sorted by <strong>source-repo GitHub stars</strong>. That is why several skills from the same repo (such as <code>anthropics/skills</code>) show the same star count.</p>
    <p>The <strong>Audits</strong> page shows verification status transparently: license clarity (MIT, Apache-2.0, AGPL-3.0, Unlicense), repo reputation tier based on stars, and the authentic source link. TrashSkill shows no made-up security scores. always review the scripts and instructions in a repo before installing.</p>
  `,
  faq: `
    <h3>Frequently Asked Questions (FAQ)</h3>
    <div class="faq-item">
      <strong>Are all skills on TrashSkill free?</strong>
      <p>All source repos are public on GitHub under the license shown on each row (MIT, Apache-2.0, AGPL-3.0, or Unlicense). Make sure to follow each repo's license terms.</p>
    </div>
    <div class="faq-item">
      <strong>Where is Favorites data stored?</strong>
      <p>Your favorites list is stored locally in your browser using <code>localStorage</code>, so no login or extra account is needed.</p>
    </div>
    <div class="faq-item">
      <strong>Why are there both <code>npx skills</code> and <code>git clone</code> commands?</strong>
      <p>For flexibility: some repos support direct installation via the <code>npx skills</code> CLI, while others are easier to grab with a manual <code>git clone</code>.</p>
    </div>
  `
};

// State
const state = {
  view: "home",
  tab: "all",
  category: "All",
  query: "",
  sort: "stars",
  layout: (typeof window !== "undefined" && window.matchMedia && window.matchMedia("(max-width: 680px)").matches) ? "card" : "table",
  cliMode: "npx",
  modalMode: "npx",
  auditFilter: "All",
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
function skillCountLabel(n) { return `${n} ${n === 1 ? "skill" : "skills"}`; }
function skillGithubUrl(s) {
  const base = String(s.url || `https://github.com/${s.repo}`).replace(/\/$/, "");
  const path = String(s.path || "").replace(/^\/+|\/+$/g, "");
  if (!path) return base;
  return `${base}/tree/main/${path.split("/").map(encodeURIComponent).join("/")}`;
}
function getInstallCmd(s, mode) {
  if (mode === "npx") return `npx skills add ${s.repo} --skill ${s.name}`;
  return s.install || `git clone https://github.com/${s.repo}.git`;
}
function repoTier(stars) {
  if (stars >= 10000) return { label: "Popular ≥10k★", cls: "status-ok" };
  if (stars >= 1000) return { label: "Mid-sized ≥1k★", cls: "status-mid" };
  return { label: "Community <1k★", cls: "status-new" };
}

let toastTimer;
function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 3000);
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
  showToast(label || "Command copied");
  if (btn) {
    if (!btn.dataset.copyLabel) btn.dataset.copyLabel = btn.innerHTML;
    btn.classList.add("done");
    if (btn.textContent.trim().length > 1) btn.textContent = "Copied ✓";
    clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(() => {
      btn.classList.remove("done");
      btn.innerHTML = btn.dataset.copyLabel;
    }, 1800);
  }
}

// Navigation + hash routing (#skills, #packs, #topics, #creators, #audits, #docs)
const VIEWS = ["home", "skills", "packs", "topics", "creators", "audits", "docs"];
function viewFromHash() {
  const name = window.location.hash.replace(/^#/, "").toLowerCase();
  if (!name) return "home";
  return VIEWS.includes(name) ? name : "skills";
}
function setView(viewName, options = {}) {
  if (!VIEWS.includes(viewName)) viewName = "skills";
  state.view = viewName;
  if (viewName === "home") {
    const cleanUrl = window.location.pathname + window.location.search;
    if (window.location.hash) {
      if (options.replaceHash) history.replaceState(null, "", cleanUrl);
      else if (!options.fromHash) history.pushState(null, "", cleanUrl);
    }
  } else {
    const targetHash = `#${viewName}`;
    if (window.location.hash !== targetHash) {
      if (options.replaceHash) history.replaceState(null, "", targetHash);
      else if (!options.fromHash) history.pushState(null, "", targetHash);
    }
  }
  document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v.id === `view-${viewName}`));
  document.querySelectorAll("[data-nav]").forEach(b => {
    const isActive = b.dataset.nav === viewName;
    b.classList.toggle("active", isActive);
    if (isActive && b.classList.contains("nav-btn")) b.setAttribute("aria-current", "page");
    else b.removeAttribute("aria-current");
  });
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
window.addEventListener("hashchange", () => {
  const viewName = viewFromHash();
  setView(viewName, { fromHash: true, replaceHash: window.location.hash !== `#${viewName}` });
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
  copyText(cmd, e.currentTarget, "CLI command copied");
});

function renderMarquee() {
  const doubled = [...AGENTS, ...AGENTS];
  document.getElementById("agent-marquee").innerHTML = doubled.map(name =>
    `<span class="agent-chip"><span class="agent-dot"></span>${esc(name)}</span>`
  ).join("");
}

// Counts & Category Chips
function tabScopedSkills() {
  if (state.tab === "popular") return SKILLS.filter(s => s.stars >= 1000);
  if (state.tab === "saved") return SKILLS.filter(s => state.bookmarks.has(skillKey(s)));
  return SKILLS;
}
function renderCategories() {
  const globalCounts = {};
  SKILLS.forEach(s => globalCounts[s.category] = (globalCounts[s.category] || 0) + 1);
  const scoped = tabScopedSkills();
  const counts = {};
  scoped.forEach(s => counts[s.category] = (counts[s.category] || 0) + 1);
  const cats = ["All", ...Object.keys(globalCounts).sort((a, b) => globalCounts[b] - globalCounts[a])];
  document.getElementById("category-chips").innerHTML = cats.map(c => {
    const color = CAT_COLORS[c] || "#9aa79e";
    const active = state.category === c ? " active" : "";
    const dot = c === "All" ? "" : `<span class="cat-dot" style="background:${color}"></span>`;
    const count = c === "All" ? scoped.length : (counts[c] || 0);
    return `<button type="button" class="chip${active}" data-cat="${esc(c)}">${dot}${esc(catLabel(c))} · ${count}</button>`;
  }).join("");

  document.querySelectorAll("#category-chips .chip").forEach(b => {
    b.addEventListener("click", () => {
      state.category = b.dataset.cat;
      renderCategories();
      renderSkills();
    });
  });

  // Footer topics
  document.getElementById("footer-topics").innerHTML = cats.filter(c => c !== "All").map(c =>
    `<li><button type="button" data-topic-jump="${esc(c)}">${esc(catLabel(c))} (${globalCounts[c]})</button></li>`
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
    if (state.category !== "All" && s.category !== state.category) return false;
    if (q) {
      const hay = `${s.name} ${s.desc} ${s.repo} ${s.category} ${catLabel(s.category)} ${s.license}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }).sort((a, b) => {
    if (state.sort === "name") return a.name.localeCompare(b.name);
    if (state.sort === "category") return catLabel(a.category).localeCompare(catLabel(b.category)) || b.stars - a.stars || a.name.localeCompare(b.name);
    return b.stars - a.stars || a.name.localeCompare(b.name);
  });
}

function renderSkills() {
  updateTabButtons();
  const list = getFilteredSkills();
  const metaParts = [`${list.length} of ${SKILLS.length} skills`];
  if (state.category !== "All") metaParts.push(`topic ${catLabel(state.category)}`);
  if (state.query.trim()) metaParts.push(`"${state.query.trim()}"`);
  metaParts.push(`${state.cliMode} mode`);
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
              <th>Category</th>
              <th>License</th>
              <th class="num">Repo Stars</th>
              <th class="num">Action</th>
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
                      ${repoMap[s.repo].count > 1 ? `<span>+${repoMap[s.repo].count - 1} more in this repo</span>` : ""}
                    </div>
                    <div class="skill-desc-line" title="${esc(s.desc)}">${esc(s.desc)}</div>
                  </td>
                  <td><span class="cat-pill"><span class="cat-dot" style="background:${color}"></span>${esc(catLabel(s.category))}</span></td>
                  <td><span class="license-pill${copyleft}">${esc(s.license)}</span></td>
                  <td class="num"><span class="mono-val">★ ${fmtStars(s.stars)}</span></td>
                  <td class="actions-cell">
                    <button type="button" class="icon-btn" title="Copy ${state.cliMode} command" aria-label="Copy install command for ${esc(s.name)}" data-copy-key="${esc(key)}"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg></button>
                    <button type="button" class="icon-btn${saved ? " bookmarked" : ""}" title="${saved ? "Remove from favorites" : "Save to favorites"}" aria-label="Favorite ${esc(s.name)}" data-bookmark-key="${esc(key)}">${saved ? "★" : "☆"}</button>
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
                  <div class="skill-card-repo">${esc(s.repo)}</div>
                </div>
                <button type="button" class="icon-btn${saved ? " bookmarked" : ""}" aria-label="Favorite ${esc(s.name)}" data-bookmark-key="${esc(key)}">${saved ? "★" : "☆"}</button>
              </div>
              <p>${esc(s.desc)}</p>
              <div class="skill-card-meta">
                <span class="cat-pill"><span class="cat-dot" style="background:${color}"></span>${esc(catLabel(s.category))}</span>
                <span class="license-pill">${esc(s.license)}</span>
                <span class="mono-val" style="margin-left:auto;font-size:12px">★ ${fmtStars(s.stars)}</span>
              </div>
              <div class="skill-card-cmd">
                <code title="${esc(cmd)}">$ ${esc(cmd)}</code>
                <button type="button" class="copy-pill" data-copy-key="${esc(key)}">Copy</button>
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
      if (s) copyText(getInstallCmd(s, state.cliMode), b, `${s.name} command copied`);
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
    showToast(`${s ? s.name : "Skill"} removed from favorites`);
  } else {
    state.bookmarks.add(key);
    showToast(`${s ? s.name : "Skill"} saved to favorites`);
  }
  saveBookmarks();
  renderCategories();
  renderSkills();
  if (state.view === "packs") renderPacks();
  if (state.selectedSkill && skillKey(state.selectedSkill) === key) {
    document.getElementById("modal-bookmark-btn").textContent = state.bookmarks.has(key) ? "Remove from Favorites" : "Save to Favorites";
  }
}

// Modal
function openSkillModal(key) {
  const s = SKILLS.find(x => skillKey(x) === key);
  if (!s) return;
  state.selectedSkill = s;
  state.modalMode = state.cliMode;
  const color = CAT_COLORS[s.category] || "#9aa79e";
  document.getElementById("modal-cat-badge").innerHTML = `<span class="cat-pill"><span class="cat-dot" style="background:${color}"></span>${esc(catLabel(s.category))}</span>`;
  document.getElementById("modal-skill-title").textContent = s.name;
  document.getElementById("modal-skill-desc").textContent = s.desc;
  document.getElementById("modal-repo").textContent = s.repo;
  document.getElementById("modal-stars").textContent = `★ ${fmtStars(s.stars)} (${s.stars.toLocaleString("en-US")})`;
  document.getElementById("modal-license").textContent = s.license;
  document.getElementById("modal-path").textContent = s.path || "-";
  document.getElementById("modal-github-link").href = skillGithubUrl(s);
  document.getElementById("modal-bookmark-btn").textContent = state.bookmarks.has(key) ? "Remove from Favorites" : "Save to Favorites";
  const copyBtn = document.getElementById("modal-copy-btn");
  clearTimeout(copyBtn._copyTimer);
  copyBtn.classList.remove("done");
  copyBtn.textContent = "Copy";
  copyBtn.dataset.copyLabel = "Copy";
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
  copyText(getInstallCmd(state.selectedSkill, state.modalMode), e.currentTarget, `${state.selectedSkill.name} command copied`);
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
    <article class="pack-card favorites-pack" style="--pack-accent:var(--accent)">
      <div class="pack-top">
        <h3><span class="pack-dot"></span>Your Favorites Pack</h3>
        <span class="license-pill">${skillCountLabel(savedSkills.length)}</span>
      </div>
      <p class="pack-desc">${savedSkills.length ? "An automatic personal bundle of every skill you saved with the star icon." : "No favorite skills yet. Click the ☆ icon in the skills table to build your own pack."}</p>
      <div class="tag-list">
        ${savedSkills.slice(0, 8).map(s => `<span class="mini-tag">${esc(s.name)}</span>`).join("")}
        ${savedSkills.length > 8 ? `<span class="mini-tag">+${savedSkills.length - 8} more</span>` : ""}
      </div>
      <div class="pack-actions">
        ${savedSkills.length
          ? `<button type="button" class="btn-primary" id="copy-saved-pack">Copy pack</button>
             <button type="button" class="btn-ghost" id="view-saved-tab">View on Leaderboard</button>`
          : `<button type="button" class="btn-ghost" data-nav-inline="skills">Pick skills first</button>`}
      </div>
    </article>`;

  const packAccents = ["#e8b33c", "#e07a5f", "#7c9cff", "#d66f8a"];
  const curatedCards = allPacks.map((p, pi) => {
    const items = p.skills.map(n => SKILLS.find(s => s.name === n)).filter(Boolean);
    const accent = packAccents[pi % packAccents.length];
    return `
      <article class="pack-card" style="--pack-accent:${accent}">
        <div class="pack-top">
          <h3><span class="pack-dot"></span>${esc(p.title)}</h3>
          <span class="license-pill">${skillCountLabel(items.length)}</span>
        </div>
        <p class="pack-desc">${esc(p.desc)}</p>
        <div class="tag-list">
          ${items.map(s => `<span class="mini-tag">${esc(s.name)}</span>`).join("")}
        </div>
        <div class="pack-actions">
          <button type="button" class="${pi === 0 ? "btn-primary" : "btn-ghost"}" data-copy-pack="${esc(p.id)}">Copy pack</button>
          <button type="button" class="btn-ghost" data-bookmark-pack="${esc(p.id)}">Save all to Favorites</button>
        </div>
      </article>`;
  }).join("");

  grid.innerHTML = customCard + curatedCards;

  const copySavedBtn = document.getElementById("copy-saved-pack");
  if (copySavedBtn) {
    copySavedBtn.addEventListener("click", () => {
      const cmds = [...new Set(savedSkills.map(s => getInstallCmd(s, state.cliMode)))].join("\n");
      copyText(cmds, copySavedBtn, `${savedSkills.length} favorite commands copied`);
    });
  }
  const viewSavedBtn = document.getElementById("view-saved-tab");
  if (viewSavedBtn) {
    viewSavedBtn.addEventListener("click", () => {
      state.tab = "saved";
      state.category = "All";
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
      copyText(cmds, b, `"${p.title}" pack copied`);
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
      renderCategories();
      renderPacks();
      showToast(`Skills from "${p.title}" added to Favorites`);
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
          <h3 style="display:flex;align-items:center;gap:8px"><span class="cat-dot" style="background:${color};width:9px;height:9px"></span>${esc(catLabel(cat))}</h3>
          <span class="license-pill">${counts[cat]} skills</span>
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
        <button type="button" class="copy-pill" data-filter-repo="${esc(r.repo)}">View skills</button>
      </td>
    </tr>`).join("");
  document.querySelectorAll("[data-filter-repo]").forEach(b => {
    b.addEventListener("click", () => {
      state.query = b.dataset.filterRepo;
      state.category = "All";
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
  const filters = ["All", "MIT", "Apache-2.0", "AGPL-3.0", "Unlicense", "Repos ≥10k★"];
  const filterCount = f => f === "All" ? SKILLS.length
    : f === "Repos ≥10k★" ? SKILLS.filter(s => s.stars >= 10000).length
    : SKILLS.filter(s => s.license === f).length;
  document.getElementById("audit-filters").innerHTML = filters.map(f =>
    `<button type="button" class="chip${state.auditFilter === f ? " active" : ""}" data-audit-f="${esc(f)}">${esc(f)} · ${filterCount(f)}</button>`
  ).join("");
  document.querySelectorAll("[data-audit-f]").forEach(b => {
    b.addEventListener("click", () => {
      state.auditFilter = b.dataset.auditF;
      renderAudits();
    });
  });

  const rows = SKILLS.filter(s => {
    if (state.auditFilter === "All") return true;
    if (state.auditFilter === "Repos ≥10k★") return s.stars >= 10000;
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
        <td><a href="${esc(s.url)}" target="_blank" rel="noopener" class="valid-link">Valid link ↗</a></td>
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
    state.category = "All";
    renderCategories();
    setView("skills");
    renderSkills();
  });
});

// Controls wiring
function syncSearchChrome() {
  const hasText = state.query.length > 0;
  const clearBtn = document.getElementById("search-clear-btn");
  const kbd = document.getElementById("search-kbd");
  if (clearBtn) clearBtn.hidden = !hasText;
  if (kbd) kbd.hidden = hasText;
}
document.getElementById("search-input").addEventListener("input", e => {
  state.query = e.target.value;
  syncSearchChrome();
  renderSkills();
});
const searchClearBtn = document.getElementById("search-clear-btn");
if (searchClearBtn) {
  searchClearBtn.addEventListener("click", () => {
    state.query = "";
    const inp = document.getElementById("search-input");
    inp.value = "";
    syncSearchChrome();
    renderSkills();
    inp.focus();
  });
}
document.getElementById("sort-select").addEventListener("change", e => {
  state.sort = e.target.value;
  renderSkills();
});
document.querySelectorAll(".tab-btn").forEach(b => {
  b.addEventListener("click", () => {
    state.tab = b.dataset.tab;
    renderCategories();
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
  state.category = "All";
  state.tab = "all";
  document.getElementById("search-input").value = "";
  syncSearchChrome();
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
document.querySelectorAll("[data-layout]").forEach(x => x.classList.toggle("active", x.dataset.layout === state.layout));
renderMarquee();
renderDocs();
setView(viewFromHash(), { fromHash: true, replaceHash: true });

fetch("data/skills.json")
  .then(r => {
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return r.json();
  })
  .then(data => {
    SKILLS = Array.isArray(data) ? data : [];
    buildRepoMap();
    document.getElementById("stat-skills").textContent = SKILLS.length;
    const hs = document.getElementById("home-stat-skills"); if (hs) hs.textContent = SKILLS.length;
    document.getElementById("stat-repos").textContent = REPOS.length;
    const hr = document.getElementById("home-stat-repos"); if (hr) hr.textContent = REPOS.length;
    renderCategories();
    renderTopics();
    renderCreators();
    renderSkills();
  })
  .catch(() => {
    document.getElementById("stat-skills").textContent = "0";
    document.getElementById("stat-repos").textContent = "0";
    document.getElementById("skills-empty").hidden = false;
    document.getElementById("skills-empty").innerHTML = "<p><strong>Failed to load data/skills.json.</strong></p><p>Make sure the data/skills.json file exists and the site is served over HTTP.</p>";
  });

// Home view controls
document.querySelectorAll("[data-go-skills]").forEach(btn => {
  btn.addEventListener("click", () => setView("skills"));
});
const homeAboutBtn = document.getElementById("home-about-btn");
if (homeAboutBtn) {
  homeAboutBtn.addEventListener("click", () => {
    const el = document.getElementById("home-about-section");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  });
}
const homeCliCopy = document.getElementById("home-cli-copy");
if (homeCliCopy) {
  homeCliCopy.addEventListener("click", () => {
    copyText("npx skills add anthropics/skills", homeCliCopy, "CLI command copied");
  });
}
