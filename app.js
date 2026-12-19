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

const TYPE_LABELS = {
  "agent-skill": "Agent Skill",
  "cli-tool": "CLI Tool",
  "workflow": "Workflow",
  "skill-collection": "Skill Collection"
};
function typeLabel(type) { return TYPE_LABELS[type] || "Agent Skill"; }
function bookmarkIcon(saved) {
  return `<svg viewBox="0 0 24 24" width="16" height="16" fill="${saved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z"/></svg>`;
}
function typeBadge(s) {
  const type = TYPE_LABELS[s.type] ? s.type : "agent-skill";
  return `<span class="type-badge type-${type}">${esc(typeLabel(type))}</span>`;
}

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
    <p>TrashSkill is a personal curated directory of <strong>92 entries</strong> from <strong>22 GitHub repositories</strong> hand-picked by trashgod. The interface uses a fast navigation structure (dense Leaderboard, Packs, Topics, Creators, Audits, and Docs) with TrashSkill's own stealth terminal character.</p>
    <p>Entries are labeled by type: <strong>Agent Skill</strong> for verified SKILL.md skills, <strong>CLI Tool</strong> for standalone command-line tools, <strong>Workflow</strong> for runnable workflow repos, and <strong>Skill Collection</strong> for bundles containing many SKILL.md files. Every entry links straight to the original repository, with its license and GitHub star count shown clearly.</p>
  `,
  install: `
    <h3>How to Install an Entry</h3>
    <p>Only verified <strong>Agent Skill</strong> and <strong>Skill Collection</strong> entries use <code>npx skills add</code>. Their exact command is stored per entry after checking the real SKILL.md frontmatter name.</p>
    <div class="docs-code">$ npx skills add &lt;owner/repo&gt; --skill &lt;verified-skill-name&gt;</div>
    <p><strong>CLI Tool</strong> entries never get a fake npx command. They use their native verified command instead, such as <code>pip install yt-dlp</code> or <code>pip install rembg</code>. A future Workflow entry would likewise use its verified native command.</p>
    <p>The global mode toggle changes verified skill entries between npx and git clone. It does not change CLI tools or workflows. After cloning a skill repo, read the <code>SKILL.md</code> file at the path shown in the details, then copy that folder into your agent's skill directory.</p>
  `,
  packs: `
    <h3>About Packs</h3>
    <p><strong>Packs</strong> bundle complementary skills so you don't have to copy them one by one. Besides the 4 built-in curated packs (<em>Video & Shorts Studio</em>, <em>Frontend & UI Design</em>, <em>Agent Builder & MCP</em>, and <em>Documents & Security</em>), TrashSkill automatically builds <strong>Your Favorites Pack</strong> from every skill you save with the star icon.</p>
  `,
  ranking: `
    <h3>Ranking & Audits</h3>
    <p>Unlike large directories that rank by CLI install telemetry, TrashSkill's default ranking is sorted by <strong>source-repo GitHub stars</strong>. That is why several skills from the same repo (such as <code>anthropics/skills</code>) show the same star count.</p>
    <p>The <strong>Audits</strong> page shows verification status transparently: license clarity (MIT, Apache-2.0, AGPL-3.0, Unlicense), source-repo reputation tier based on repo stars, and the authentic source link. Filter counts show skill entries and unique repos separately, because several skills can come from one repo. TrashSkill shows no made-up security scores. Always review the scripts and instructions in a repo before installing.</p>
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
      <strong>Why do some entries not use <code>npx skills add</code>?</strong>
      <p>Because not every curated repo is a single agent skill. Agent Skill entries have one verified SKILL.md file, Skill Collection entries bundle many SKILL.md files, and CLI Tool entries such as yt-dlp and rembg install with pip.</p>
    </div>
    <div class="faq-item">
      <strong>What do the four type badges mean?</strong>
      <p>Agent Skill is one verified SKILL.md skill. CLI Tool is a standalone command-line program. Workflow is a runnable repo or pipeline. Skill Collection is a bundle containing many SKILL.md files.</p>
    </div>
  `
};

// State
const state = {
  view: "home",
  tab: "all",
  category: "All",
  type: "All",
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

let syncHistory = true;
let modalOpener = null;
let modalHistorySynced = false;
let lastHandledHash = null;
let urlRestorePending = false;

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
  document.querySelectorAll(".repo-count").forEach(el => { el.textContent = REPOS.length; });
}

// Helpers
function esc(str) {
  return String(str).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function sortByStars(list) {
  return [...list].sort((a, b) => b.stars - a.stars || a.name.localeCompare(b.name));
}
function fmtStars(n) {
  if (n >= 1000) return (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, "") + "k";
  return String(n);
}
function skillKey(s) { return `${s.repo}::${s.name}`; }
function skillCountLabel(n) { return `${n} ${n === 1 ? "skill" : "skills"}`; }
function countUniqueRepos(list) {
  return new Set(list.map(s => s.repo)).size;
}
function skillRepoCountLabel(list) {
  const repos = countUniqueRepos(list);
  return `${skillCountLabel(list.length)} · ${repos} ${repos === 1 ? "repo" : "repos"}`;
}
function skillMdUrl(s) {
  return s.skill_md_url || null;
}
function modalPathLabel(s) {
  if (s.type === "cli-tool") return "N/A (CLI tool)";
  if (s.type === "skill-collection") return "Skill collection (repo root)";
  if (!s.path || s.path === ".") return "SKILL.md (repo root)";
  return `${s.path.replace(/\/+$/, "")}/SKILL.md`;
}
function skillGithubUrl(s) {
  const base = String(s.url || `https://github.com/${s.repo}`).replace(/\/$/, "");
  const path = String(s.path || "").replace(/^\/+|\/+$/g, "");
  if (!path) return base;
  return `${base}/tree/main/${path.split("/").map(encodeURIComponent).join("/")}`;
}
function getInstallCmd(s, mode) {
  if (s.type === "cli-tool" || s.type === "workflow") return s.install;
  if (mode === "npx" && s.install_npx) return s.install_npx;
  return s.install || `git clone https://github.com/${s.repo}.git`;
}
function installMethodLabel(s, mode) {
  const cmd = getInstallCmd(s, mode);
  if (cmd.startsWith("npx skills add")) return "npx";
  if (cmd.startsWith("pip install")) return "pip";
  if (cmd.startsWith("git clone")) return "git clone";
  return "command";
}
function copyInstallLabel(s, mode) {
  return `Copy ${installMethodLabel(s, mode)}`;
}
function repoTier(stars) {
  if (stars >= 10000) return { label: "Repo ≥10k★", cls: "status-ok" };
  if (stars >= 1000) return { label: "Repo 1k-10k★", cls: "status-mid" };
  return { label: "Repo <1k★", cls: "status-new" };
}

let toastTimer;
function showToast(msg) {
  const el = document.getElementById("toast");
  if (window.currentLang === "id") {
    msg = msg
      .replace("Good stuff secured.", "Barang bagus berhasil diamankan.")
      .replace("Couldn't copy. Command selected instead.", "Gagal menyalin. Perintah dipilih sebagai gantinya.")
      .replace("No installable skill commands in this pack. CLI tools are excluded.", "Tidak ada perintah skill yang bisa diinstall di paket ini. Tool CLI dikecualikan.")
      .replace(/ removed from favorites$/, " dihapus dari favorit")
      .replace(/ saved to favorites$/, " disimpan ke favorit")
      .replace(/^Skills from "(.+)" added to Favorites$/, 'Skill dari "$1" ditambahkan ke Favorit')
      .replace(/^(\d+) skill commands copied, (\d+) CLI tools excluded$/, "$1 perintah skill disalin, $2 tool CLI dikecualikan")
      .replace(/^(\d+) skill commands copied$/, "$1 perintah skill disalin");
  }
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
    const copied = document.execCommand("copy");
    if (!copied) {
      ta.remove();
      const code = btn?.closest(".skill-card-cmd, .modal, .cli-bar")?.querySelector("code") || document.getElementById("modal-cmd-code");
      if (code) {
        const range = document.createRange();
        range.selectNodeContents(code);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
      }
      showToast("Couldn't copy. Command selected instead.");
      return;
    }
    ta.remove();
  }
  showToast(label ? `${label}. Good stuff secured.` : "Command copied. Good stuff secured.");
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
const VIEWS = ["home", "skills", "packs", "topics", "creators", "audits", "docs", "notfound"];
function parseHashState() {
  const raw = window.location.hash.replace(/^#/, "");
  const [viewPart, queryPart = ""] = raw.split("?");
  const view = !viewPart ? "home" : (VIEWS.includes(viewPart.toLowerCase()) && viewPart.toLowerCase() !== "notfound" ? viewPart.toLowerCase() : "notfound");
  return { view, params: new URLSearchParams(queryPart) };
}
function viewFromHash() {
  return parseHashState().view;
}
function buildSkillsHash() {
  const parts = [];
  const add = (key, value) => parts.push(`${key}=${encodeURIComponent(value)}`);
  if (state.query.trim()) add("q", state.query.trim());
  if (state.category !== "All") add("category", state.category);
  if (state.type !== "All") add("type", state.type);
  if (state.tab !== "all") add("tab", state.tab);
  if (state.sort !== "stars") add("sort", state.sort);
  if (state.selectedSkill) {
    const s = state.selectedSkill;
    parts.push(`skill=${s.repo.split("/").map(encodeURIComponent).join("/")}/${encodeURIComponent(s.name)}`);
  }
  return `#skills${parts.length ? `?${parts.join("&")}` : ""}`;
}
function syncUrlState(mode = "replace") {
  if (!syncHistory || urlRestorePending) return;
  let target;
  if (state.view === "home") target = window.location.pathname + window.location.search;
  else if (state.view === "skills") target = buildSkillsHash();
  else if (state.view === "notfound") target = window.location.hash || "#notfound";
  else target = `#${state.view}`;
  const current = window.location.pathname + window.location.search + window.location.hash;
  const targetFull = target.startsWith("#") ? window.location.pathname + window.location.search + target : target;
  if (current !== targetFull) history[mode === "push" ? "pushState" : "replaceState"](null, "", target);
  lastHandledHash = window.location.hash;
}
const SORT_LABELS = { stars: "★ Most repo stars", name: "Name A-Z", category: "Category" };
function syncSortControl() {
  const label = document.getElementById("sort-button-label");
  if (label) label.textContent = SORT_LABELS[state.sort] || SORT_LABELS.stars;
  document.querySelectorAll("[data-sort-value]").forEach(option => {
    option.setAttribute("aria-selected", String(option.dataset.sortValue === state.sort));
    option.classList.toggle("selected", option.dataset.sortValue === state.sort);
  });
}
function applySkillsParams(params) {
  state.query = params.get("q") || "";
  const category = params.get("category") || "All";
  const categoryByLabel = Object.keys(CAT_LABELS).find(k => CAT_LABELS[k].toLowerCase() === category.toLowerCase());
  state.category = category === "All" ? "All" : (categoryByLabel || category);
  const type = params.get("type") || "All";
  state.type = type === "All" || TYPE_LABELS[type] ? type : "All";
  const tab = params.get("tab") || "all";
  state.tab = ["all", "popular", "saved"].includes(tab) ? tab : "all";
  const sort = params.get("sort") || "stars";
  state.sort = ["stars", "name", "category"].includes(sort) ? sort : "stars";
  const searchInput = document.getElementById("search-input");
  if (searchInput) searchInput.value = state.query;
syncSortControl();
  syncSearchChrome();
}
function restoreFromUrl() {
  const { view, params } = parseHashState();
  const previousSyncHistory = syncHistory;
  syncHistory = false;
  try {
    if (view === "skills") applySkillsParams(params);
    setView(view, { fromHash: true });
    if (view === "skills") {
      renderCategories();
      renderSkills();
      const skillParam = params.get("skill");
      if (skillParam && SKILLS.length) {
        const parts = skillParam.split("/");
        const name = parts.pop();
        const repo = parts.join("/");
        const found = SKILLS.find(s => s.repo === repo && s.name === name);
        if (found) {
          if (!state.selectedSkill || skillKey(state.selectedSkill) !== skillKey(found)) {
            modalOpener = document.querySelector(`[data-open-key="${CSS.escape(skillKey(found))}"]`) || modalOpener;
            openSkillModal(skillKey(found));
          }
        } else if (state.selectedSkill) closeSkillModal();
      } else if (state.selectedSkill) {
        closeSkillModal();
      }
    } else if (state.selectedSkill) {
      closeSkillModal();
    }
  } finally {
    syncHistory = previousSyncHistory;
    lastHandledHash = window.location.hash;
  }
}
function setView(viewName, options = {}) {
  if (!VIEWS.includes(viewName)) viewName = "notfound";
  state.view = viewName;
  if (syncHistory && !options.fromHash) syncUrlState(options.replaceHash ? "replace" : "push");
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
function handleHistoryNavigation() {
  if (window.location.hash === lastHandledHash && state.view === viewFromHash()) return;
  restoreFromUrl();
}
window.addEventListener("hashchange", handleHistoryNavigation);
window.addEventListener("popstate", handleHistoryNavigation);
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
    document.querySelectorAll("[data-cli-mode]").forEach(b => b.classList.toggle("active", b.dataset.cliMode === btn.dataset.cliMode));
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

function renderHomePicks() {
  const container = document.getElementById("home-picks-list");
  if (!container) return;
  let picks = sortByStars(SKILLS.filter(s => s.featured)).slice(0, 3);
  if (!picks.length) {
    const seenRepos = new Set();
    picks = sortByStars(SKILLS).filter(s => {
      if (seenRepos.has(s.repo)) return false;
      seenRepos.add(s.repo);
      return true;
    }).slice(0, 3);
  }
  const pickNotes = {
    "grill-me": ["Interrogate the plan before code exists.", "Curator note: featured because planning questions belong before implementation."],
    "hyperframes": ["Turn HTML into video with real timing control.", "Curator note: strong pick when you want code-driven video timing without a heavy timeline editor."],
    "find-skills": ["Find the next useful skill without digging blindly.", "Curator note: featured as the discovery entry point for this catalog."]
  };
  const pickIcons = {
    "grill-me": '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="m10 9-2 2 2 2"/><path d="m14 9 2 2-2 2"/></svg>',
    "hyperframes": '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 9h4M3 15h4M17 9h4M17 15h4"/></svg>',
    "find-skills": '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>'
  };
  container.innerHTML = picks.map((s, idx) => {
    const note = pickNotes[s.name] || [s.desc, "Selected for the curated directory."];
    return `
    <article class="pick-card">
      <div class="pick-art"><span class="pick-icon-badge">${pickIcons[s.name] || pickIcons["find-skills"]}</span><span>${String(idx + 1).padStart(2, "0")}</span></div>
      <button type="button" class="top3-name" data-home-pick="${esc(skillKey(s))}">${esc(s.name)}</button>
      <p class="pick-benefit">${esc(note[0])}</p>
      <p class="pick-reason">${esc(note[1])}</p>
      <div class="top3-meta">${esc(s.repo)} · ${esc(s.license)} · ★ ${fmtStars(s.stars)}</div>
      <div class="top3-type">${typeBadge(s)}</div>
    </article>`;
  }).join("");
  container.querySelectorAll("[data-home-pick]").forEach(b => {
    b.addEventListener("click", () => openSkillModal(b.dataset.homePick));
  });
}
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
function resetFilters(overrides = {}) {
  state.query = "";
  state.category = "All";
  state.tab = "all";
  state.type = "All";
  Object.assign(state, overrides);
  const searchInput = document.getElementById("search-input");
  if (searchInput) searchInput.value = state.query;
  syncSearchChrome();
  renderCategories();
  renderSkills();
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
      resetFilters({ category: b.dataset.topicJump });
      setView("skills");
    });
  });
}

function updateTabButtons() {
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === state.tab));
  document.getElementById("tab-all-count").textContent = SKILLS.length;
  document.getElementById("tab-pop-count").textContent = skillRepoCountLabel(SKILLS.filter(s => s.stars >= 1000));
  document.getElementById("tab-saved-count").textContent = state.bookmarks.size;
}

function getFilteredSkills(options = {}) {
  const q = state.query.trim().toLowerCase();
  const filtered = SKILLS.filter(s => {
    if (state.tab === "popular" && s.stars < 1000) return false;
    if (state.tab === "saved" && !state.bookmarks.has(skillKey(s))) return false;
    if (state.category !== "All" && s.category !== state.category) return false;
    if (!options.ignoreType && state.type !== "All" && s.type !== state.type) return false;
    if (q) {
      const hay = `${s.name} ${s.desc} ${s.repo} ${s.category} ${catLabel(s.category)} ${s.type} ${typeLabel(s.type)} ${s.license}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  if (state.sort === "name") return filtered.sort((a, b) => a.name.localeCompare(b.name));
  if (state.sort === "category") return sortByStars(filtered).sort((a, b) => catLabel(a.category).localeCompare(catLabel(b.category)));
  return sortByStars(filtered);
}

function renderTypeFilters() {
  const scoped = getFilteredSkills({ ignoreType: true });
  document.querySelectorAll("[data-type-count]").forEach(el => {
    const type = el.dataset.typeCount;
    el.textContent = type === "All" ? scoped.length : scoped.filter(s => s.type === type).length;
  });
  document.querySelectorAll("[data-type]").forEach(b => {
    const active = b.dataset.type === state.type;
    b.classList.toggle("active", active);
    b.setAttribute("aria-pressed", String(active));
  });
}

function renderSkills() {
  updateTabButtons();
  renderTypeFilters();
  const list = getFilteredSkills();
  const metaParts = [`${list.length} of ${SKILLS.length} entries`];
  if (state.category !== "All") metaParts.push(`topic ${catLabel(state.category)}`);
  if (state.type !== "All") metaParts.push(`type ${typeLabel(state.type)}`);
  if (state.query.trim()) metaParts.push(`"${state.query.trim()}"`);
  metaParts.push(`${state.cliMode} mode`);
  document.getElementById("result-meta").textContent = metaParts.join(" · ");
  const resetAllBtn = document.getElementById("reset-all-filters-btn");
  if (resetAllBtn) {
    resetAllBtn.hidden = !(state.query.trim() || state.category !== "All" || state.tab !== "all" || state.type !== "All");
  }
  const activeFilters = [];
  if (state.query.trim()) activeFilters.push({ key: "query", label: `"${state.query.trim()}"` });
  if (state.category !== "All") activeFilters.push({ key: "category", label: catLabel(state.category) });
  if (state.type !== "All") activeFilters.push({ key: "type", label: typeLabel(state.type) });
  if (state.tab !== "all") activeFilters.push({ key: "tab", label: state.tab === "popular" ? "From ≥1k★ repos" : "Favorites" });
  const activeChips = document.getElementById("active-filter-chips");
  if (activeChips) {
    activeChips.innerHTML = activeFilters.map(f => `<button type="button" class="active-filter-chip" data-remove-filter="${f.key}">${esc(f.label)} ×</button>`).join("");
    activeChips.querySelectorAll("[data-remove-filter]").forEach(b => b.addEventListener("click", () => {
      if (b.dataset.removeFilter === "query") { state.query = ""; document.getElementById("search-input").value = ""; syncSearchChrome(); }
      if (b.dataset.removeFilter === "category") state.category = "All";
      if (b.dataset.removeFilter === "type") state.type = "All";
      if (b.dataset.removeFilter === "tab") state.tab = "all";
      renderCategories(); renderSkills();
    }));
  }
  const filterCount = document.getElementById("filters-active-count");
  if (filterCount) filterCount.textContent = activeFilters.length;
  if (state.view === "skills") syncUrlState("replace");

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
                      ${typeBadge(s)}
                    </div>
                    <div class="skill-desc-line" title="${esc(s.desc)}">${esc(s.desc)}</div>
                  </td>
                  <td><span class="cat-pill"><span class="cat-dot" style="background:${color}"></span>${esc(catLabel(s.category))}</span></td>
                  <td><span class="license-pill${copyleft}">${esc(s.license)}</span></td>
                  <td class="num"><span class="mono-val">★ ${fmtStars(s.stars)}</span></td>
                  <td class="actions-cell">
                    <button type="button" class="icon-btn" title="${copyInstallLabel(s, state.cliMode)} command" aria-label="${copyInstallLabel(s, state.cliMode)} command for ${esc(s.name)}" data-copy-key="${esc(key)}"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg></button>
                    <button type="button" class="icon-btn${saved ? " bookmarked" : ""}" title="${saved ? "Remove from favorites" : "Save to favorites"}" aria-label="Favorite ${esc(s.name)}" data-bookmark-key="${esc(key)}">${bookmarkIcon(saved)}</button>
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
                <div class="skill-card-identity">
                  <span class="repo-monogram" aria-hidden="true">${esc(s.owner.slice(0, 2).toUpperCase())}</span>
                  <div>
                  <span style="font-family:var(--font-mono);font-size:12px;color:${idx < 3 ? "var(--amber)" : "var(--muted)"}">#${idx + 1}</span>
                  <h3><button type="button" class="skill-title-btn" data-open-key="${esc(key)}">${esc(s.name)}</button></h3>
                  <div class="skill-card-repo">${esc(s.repo)}</div>
                  </div>
                </div>
                <button type="button" class="icon-btn${saved ? " bookmarked" : ""}" aria-label="Favorite ${esc(s.name)}" data-bookmark-key="${esc(key)}">${bookmarkIcon(saved)}</button>
              </div>
              <p>${esc(s.desc)}</p>
              <div class="skill-card-meta">
                <span class="cat-pill"><span class="cat-dot" style="background:${color}"></span>${esc(catLabel(s.category))}</span>
                ${typeBadge(s)}
                <span class="license-pill">${esc(s.license)}</span>
                <span class="mono-val" style="margin-left:auto;font-size:12px">★ ${fmtStars(s.stars)}</span>
              </div>
              <div class="skill-card-cmd">
                <code title="${esc(cmd)}">$ ${esc(cmd)}</code>
                <button type="button" class="copy-pill" data-copy-key="${esc(key)}">${copyInstallLabel(s, state.cliMode)}</button>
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
function setBackgroundInert(inert) {
  document.querySelectorAll("header.navbar, main, footer").forEach(el => { el.inert = inert; });
}
function rememberRecentSkill(key) {
  const recent = JSON.parse(localStorage.getItem("trashskill-recent") || "[]").filter(k => k !== key);
  recent.unshift(key);
  localStorage.setItem("trashskill-recent", JSON.stringify(recent.slice(0, 5)));
}
function openSkillModal(key) {
  rememberRecentSkill(key);
  const s = SKILLS.find(x => skillKey(x) === key);
  if (!s) return;
  const modal = document.getElementById("skill-modal");
  if (!modal.classList.contains("open")) {
    if (document.activeElement && document.activeElement !== document.body) modalOpener = document.activeElement;
  }
  state.selectedSkill = s;
  state.modalMode = state.cliMode;
  const color = CAT_COLORS[s.category] || "#9aa79e";
  document.getElementById("modal-cat-badge").innerHTML = `<span class="cat-pill"><span class="cat-dot" style="background:${color}"></span>${esc(catLabel(s.category))}</span> ${typeBadge(s)}`;
  document.getElementById("modal-skill-title").textContent = s.name;
  document.getElementById("modal-skill-desc").textContent = s.desc;
  document.getElementById("modal-repo").textContent = s.repo;
  document.getElementById("modal-stars").textContent = `★ ${fmtStars(s.stars)} (${s.stars.toLocaleString("en-US")})`;
  document.getElementById("modal-license").textContent = s.license;
  document.getElementById("modal-path").textContent = modalPathLabel(s);
  const skillMdLink = document.getElementById("modal-skill-md-link");
  const mdUrl = skillMdUrl(s);
  skillMdLink.hidden = !mdUrl;
  if (mdUrl) skillMdLink.href = mdUrl;
  document.getElementById("modal-github-link").href = `https://github.com/${s.repo}`;
  document.getElementById("modal-bookmark-btn").textContent = state.bookmarks.has(key) ? "Remove from Favorites" : "Save to Favorites";
  const copyBtn = document.getElementById("modal-copy-btn");
  clearTimeout(copyBtn._copyTimer);
  copyBtn.classList.remove("done");
  copyBtn.textContent = copyInstallLabel(s, state.modalMode);
  copyBtn.dataset.copyLabel = copyBtn.textContent;
  updateModalMode();
  modal.classList.add("open");
  setBackgroundInert(true);
  if (syncHistory && state.view === "skills") {
    syncUrlState("push");
    modalHistorySynced = true;
  } else if (!syncHistory && state.view === "skills") {
    modalHistorySynced = true;
  }
  document.getElementById("modal-close-btn").focus();
}

function updateModalMode() {
  if (!state.selectedSkill) return;
  const s = state.selectedSkill;
  const nativeOnly = s.type === "cli-tool" || s.type === "workflow";
  const switchEl = document.getElementById("modal-mode-switch");
  const noteEl = document.getElementById("modal-install-note");
  if (switchEl) switchEl.hidden = nativeOnly;
  if (noteEl) {
    noteEl.hidden = !nativeOnly;
    noteEl.textContent = nativeOnly
      ? `This is a standalone ${typeLabel(s.type).toLowerCase()} repo, not an installable SKILL.md entry. Use its native ${installMethodLabel(s, state.modalMode)} command.`
      : "";
  }
  document.querySelectorAll("[data-modal-mode]").forEach(b => b.classList.toggle("active", b.dataset.modalMode === state.modalMode));
  const cmd = getInstallCmd(s, state.modalMode);
  document.getElementById("modal-install-label").textContent = `Install Command · ${typeLabel(s.type)} · ${installMethodLabel(s, state.modalMode)}`;
  document.getElementById("modal-cmd-code").innerHTML = `<span class="cli-prompt">$</span>${esc(cmd)}`;
  const copyBtn = document.getElementById("modal-copy-btn");
  copyBtn.textContent = copyInstallLabel(s, state.modalMode);
  copyBtn.dataset.copyLabel = copyBtn.textContent;
}

function closeSkillModal() {
  const modal = document.getElementById("skill-modal");
  if (!modal.classList.contains("open") && !state.selectedSkill) return;
  modal.classList.remove("open");
  state.selectedSkill = null;
  setBackgroundInert(false);
  if (syncHistory && modalHistorySynced && state.view === "skills") syncUrlState("push");
  modalHistorySynced = false;
  if (modalOpener && document.contains(modalOpener)) modalOpener.focus();
  modalOpener = null;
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

function packCopyPayload(items) {
  const eligible = items.filter(s => s.type !== "cli-tool");
  const excluded = items.length - eligible.length;
  const cmds = [...new Set(eligible.map(s => getInstallCmd(s, state.cliMode)))];
  return { cmds, eligible, excluded };
}
function copyPackItems(items, btn, label) {
  const payload = packCopyPayload(items);
  if (!payload.cmds.length) {
    showToast("No installable skill commands in this pack. CLI tools are excluded.");
    return;
  }
  const suffix = payload.excluded ? ` CLI tools excluded: ${payload.excluded}.` : "";
  copyText(payload.cmds.join("\n"), btn, `${label} ${payload.cmds.length} skill commands copied.${suffix}`);
}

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
      <p class="pack-desc">${savedSkills.length ? "An automatic personal bundle of every skill you saved with the star icon. Standalone CLI tools are excluded from pack copy commands." : "Your stash is empty. Save a skill with the bookmark icon to build your own pack."}</p>
      <div class="tag-list">
        ${savedSkills.slice(0, 8).map(s => `<span class="mini-tag">${esc(s.name)}</span>`).join("")}
        ${savedSkills.length > 8 ? `<span class="mini-tag">+${savedSkills.length - 8} more</span>` : ""}
      </div>
      <div class="pack-actions">
        ${savedSkills.length
          ? `<button type="button" class="btn-primary" id="copy-saved-pack">Copy pack</button>
             <button type="button" class="btn-ghost" id="view-saved-tab">View on Leaderboard</button>`
          : `<button type="button" class="btn-ghost" data-nav-inline="skills">Browse skills</button>`}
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
      copyPackItems(savedSkills, copySavedBtn, "Favorites pack:");
    });
  }
  const viewSavedBtn = document.getElementById("view-saved-tab");
  if (viewSavedBtn) {
    viewSavedBtn.addEventListener("click", () => {
      resetFilters({ tab: "saved" });
      setView("skills");
    });
  }
  grid.querySelectorAll("[data-nav-inline]").forEach(b => b.addEventListener("click", () => {
    if (b.dataset.navInline === "skills") resetFilters();
    setView(b.dataset.navInline);
  }));
  grid.querySelectorAll("[data-copy-pack]").forEach(b => {
    b.addEventListener("click", () => {
      const p = CURATED_PACKS.find(x => x.id === b.dataset.copyPack);
      const items = p.skills.map(n => SKILLS.find(s => s.name === n)).filter(Boolean);
      copyPackItems(items, b, `"${p.title}" pack:`);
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
      resetFilters({ category: b.dataset.openTopic });
      setView("skills");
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
      resetFilters({ query: b.dataset.filterRepo });
      setView("skills");
    });
  });
}

// Audits View
function renderAudits() {
  const filters = [
    { key: "All", label: "All", list: SKILLS },
    { key: "MIT", label: "MIT", list: SKILLS.filter(s => s.license === "MIT") },
    { key: "Apache-2.0", label: "Apache-2.0", list: SKILLS.filter(s => s.license === "Apache-2.0") },
    { key: "AGPL-3.0", label: "AGPL-3.0", list: SKILLS.filter(s => s.license === "AGPL-3.0") },
    { key: "Unlicense", label: "Unlicense", list: SKILLS.filter(s => s.license === "Unlicense") },
    { key: "stars-10k", label: "≥10k stars", list: SKILLS.filter(s => s.stars >= 10000) }
  ];
  if (!filters.some(f => f.key === state.auditFilter)) state.auditFilter = "All";
  document.getElementById("audit-filters").innerHTML = filters.map(f =>
    `<button type="button" class="chip${state.auditFilter === f.key ? " active" : ""}" data-audit-f="${esc(f.key)}" title="Counts show skill entries and unique source repos">${esc(f.label)} · ${skillRepoCountLabel(f.list)}</button>`
  ).join("");
  document.querySelectorAll("[data-audit-f]").forEach(b => {
    b.addEventListener("click", () => {
      state.auditFilter = b.dataset.auditF;
      renderAudits();
    });
  });

  const activeFilter = filters.find(f => f.key === state.auditFilter) || filters[0];
  const rows = activeFilter.list;
  const sortedRows = sortByStars(rows);
  const summary = document.getElementById("audit-summary");
  if (summary) summary.textContent = `Showing ${skillCountLabel(rows.length)} from ${countUniqueRepos(rows)} unique ${countUniqueRepos(rows) === 1 ? "repo" : "repos"}. Counts separate skill entries from source repos.`;

  document.getElementById("audits-tbody").innerHTML = sortedRows.map((s, i) => {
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
    resetFilters({ tab: b.dataset.footerTab });
    setView("skills");
  });
});
const footerAllSkillsBtn = document.getElementById("footer-all-skills");
if (footerAllSkillsBtn) {
  footerAllSkillsBtn.addEventListener("click", () => {
    resetFilters();
    setView("skills");
  });
}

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
const sortButton = document.getElementById("sort-button");
const sortMenu = document.getElementById("sort-menu");
const sortBackdrop = document.getElementById("sort-backdrop");
function setSortMenu(open, focusSelected = false) {
  sortMenu.hidden = !open;
  sortBackdrop.hidden = !open;
  sortButton.setAttribute("aria-expanded", String(open));
  if (open && focusSelected) {
    const selected = sortMenu.querySelector('[aria-selected="true"]') || sortMenu.querySelector("[data-sort-value]");
    selected?.focus();
  }
}
function chooseSort(value) {
  state.sort = value;
  syncSortControl();
  setSortMenu(false);
  renderSkills();
  sortButton.focus();
}
sortButton.addEventListener("click", () => setSortMenu(sortMenu.hidden, true));
sortButton.addEventListener("keydown", e => {
  if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
    e.preventDefault();
    setSortMenu(true, true);
  }
});
sortBackdrop.addEventListener("click", () => { setSortMenu(false); sortButton.focus(); });
sortMenu.querySelectorAll("[data-sort-value]").forEach(option => {
  option.addEventListener("click", () => chooseSort(option.dataset.sortValue));
  option.addEventListener("keydown", e => {
    const options = [...sortMenu.querySelectorAll("[data-sort-value]")];
    const index = options.indexOf(option);
    if (e.key === "ArrowDown") { e.preventDefault(); options[(index + 1) % options.length].focus(); }
    if (e.key === "ArrowUp") { e.preventDefault(); options[(index - 1 + options.length) % options.length].focus(); }
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); chooseSort(option.dataset.sortValue); }
    if (e.key === "Escape") { e.preventDefault(); setSortMenu(false); sortButton.focus(); }
  });
});
document.addEventListener("click", e => {
  if (!sortMenu.hidden && !e.target.closest(".sort-control")) setSortMenu(false);
});
syncSortControl();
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
document.querySelectorAll("[data-type]").forEach(b => {
  b.addEventListener("click", () => {
    state.type = b.dataset.type;
    renderSkills();
  });
});
document.getElementById("reset-filters-btn").addEventListener("click", () => resetFilters());
document.getElementById("reset-all-filters-btn").addEventListener("click", () => resetFilters());
function setFilterSheet(open) {
  document.body.classList.toggle("filters-open", open);
  document.getElementById("filter-sheet-backdrop").hidden = !open;
  document.getElementById("filter-sheet-bar").hidden = !open;
}
document.getElementById("filters-open-btn").addEventListener("click", () => setFilterSheet(true));
document.getElementById("filter-sheet-apply").addEventListener("click", () => setFilterSheet(false));
document.getElementById("filter-sheet-backdrop").addEventListener("click", () => setFilterSheet(false));
document.getElementById("filter-sheet-reset").addEventListener("click", () => resetFilters());

// Keyboard shortcuts (/ for search, Esc to close modal)
document.addEventListener("keydown", e => {
  const modal = document.getElementById("skill-modal");
  if (modal.classList.contains("open") && e.key === "Tab") {
    const focusable = [...modal.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')]
      .filter(el => !el.hidden && el.offsetParent !== null);
    if (!focusable.length) { e.preventDefault(); return; }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    } else if (!modal.contains(document.activeElement)) {
      e.preventDefault();
      first.focus();
    }
    return;
  }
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
{
  const initial = parseHashState();
  urlRestorePending = initial.view === "skills" && initial.params.has("skill");
  if (initial.view === "skills") applySkillsParams(initial.params);
  setView(initial.view, { fromHash: true });
  lastHandledHash = window.location.hash;
}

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
    document.getElementById("stat-repos").textContent = countUniqueRepos(SKILLS);
    const hr = document.getElementById("home-stat-repos"); if (hr) hr.textContent = countUniqueRepos(SKILLS);
    const categoryCount = new Set(SKILLS.map(s => s.category)).size;
    ["home-cta-count", "home-line-entries"].forEach(id => { const el = document.getElementById(id); if (el) el.textContent = SKILLS.length; });
    const lineRepos = document.getElementById("home-line-repos"); if (lineRepos) lineRepos.textContent = countUniqueRepos(SKILLS);
    const lineCats = document.getElementById("home-line-categories"); if (lineCats) lineCats.textContent = categoryCount;
    const footerCounts = document.getElementById("footer-counts"); if (footerCounts) footerCounts.textContent = `${SKILLS.length} entries · ${countUniqueRepos(SKILLS)} repos · ${categoryCount} categories`;
    Object.keys(TYPE_LABELS).forEach(type => {
      const el = document.getElementById(`home-type-${type}`);
      if (el) el.textContent = SKILLS.filter(s => s.type === type).length;
    });
    renderHomePicks();
    renderCategories();
    renderTopics();
    renderCreators();
    renderSkills();
    urlRestorePending = false;
    restoreFromUrl();
  })
  .catch(() => {
    document.getElementById("stat-skills").textContent = "0";
    document.getElementById("stat-repos").textContent = "0";
    document.getElementById("skills-empty").hidden = false;
    document.getElementById("skills-empty").innerHTML = "<p><strong>Failed to load data/skills.json.</strong></p><p>Make sure the data/skills.json file exists and the site is served over HTTP.</p>";
  });

// Home view controls
document.querySelectorAll("[data-go-skills]").forEach(btn => {
  btn.addEventListener("click", () => {
    resetFilters();
    setView("skills");
  });
});
const homePicksLeaderboardBtn = document.getElementById("home-picks-leaderboard");
if (homePicksLeaderboardBtn) {
  homePicksLeaderboardBtn.addEventListener("click", () => {
    state.sort = "stars";
    syncSortControl();
    resetFilters();
    setView("skills");
  });
}
const homeSearchForm = document.getElementById("home-search-form");
if (homeSearchForm) {
  homeSearchForm.addEventListener("submit", e => {
    e.preventDefault();
    const q = document.getElementById("home-search-input").value.trim();
    resetFilters({ query: q });
    setView("skills");
  });
}
document.querySelectorAll("[data-home-query]").forEach(b => {
  b.addEventListener("click", () => {
    resetFilters({ query: b.dataset.homeQuery });
    setView("skills");
  });
});
const homeAboutBtn = document.getElementById("home-about-btn");
if (homeAboutBtn) {
  homeAboutBtn.addEventListener("click", () => {
    const el = document.getElementById("home-about-section");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  });
}
const homeCliCopy = document.getElementById("home-cli-copy");
if (homeCliCopy) homeCliCopy.addEventListener("click", () => copyText("npx skills add anthropics/skills", homeCliCopy, "CLI command copied"));


// Redesign P2: theme and command palette
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  localStorage.setItem("trashskill-theme", theme);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "light" ? "#fafafa" : "#09090b");
  const btn = document.getElementById("theme-toggle");
  if (btn) {
    btn.innerHTML = theme === "light"
      ? '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'
      : '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
    btn.setAttribute("aria-label", theme === "light" ? "Switch to dark theme" : "Switch to light theme");
  }
}
applyTheme(localStorage.getItem("trashskill-theme") || (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"));
document.getElementById("theme-toggle").addEventListener("click", () => {
  applyTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light");
});

let paletteReturnFocus = null;
let paletteIndex = 0;
let paletteItems = [];
function paletteActions() {
  return [
    { label: "Favorites", hint: "Quick action", run: () => { resetFilters({ tab: "saved" }); setView("skills"); } },
    { label: "Browse packs", hint: "Quick action", run: () => setView("packs") },
    { label: "Reset filters", hint: "Quick action", run: () => { resetFilters(); setView("skills"); } },
    { label: "Switch theme", hint: "Quick action", run: () => applyTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light") }
  ];
}
function renderPalette() {
  const q = document.getElementById("palette-input").value.trim().toLowerCase();
  const skills = SKILLS.filter(s => !q || `${s.name} ${s.repo} ${s.desc}`.toLowerCase().includes(q)).slice(0, 8)
    .map(s => ({ label: s.name, hint: s.repo, run: () => { setView("skills"); openSkillModal(skillKey(s)); } }));
  const packs = CURATED_PACKS.filter(p => !q || p.name.toLowerCase().includes(q)).slice(0, 3)
    .map(p => ({ label: p.name, hint: "Pack", run: () => setView("packs") }));
  const actions = paletteActions().filter(a => !q || a.label.toLowerCase().includes(q));
  const recentKeys = q ? [] : JSON.parse(localStorage.getItem("trashskill-recent") || "[]");
  const recent = recentKeys.map(key => SKILLS.find(s => skillKey(s) === key)).filter(Boolean)
    .map(s => ({ label: s.name, hint: "Recent", run: () => { setView("skills"); openSkillModal(skillKey(s)); } }));
  paletteItems = [...recent, ...actions, ...skills, ...packs];
  paletteIndex = Math.min(paletteIndex, Math.max(0, paletteItems.length - 1));
  document.getElementById("palette-results").innerHTML = paletteItems.length
    ? paletteItems.map((item, i) => `<button type="button" role="option" aria-selected="${i === paletteIndex}" class="palette-item${i === paletteIndex ? " active" : ""}" data-palette-index="${i}"><span>${esc(item.label)}</span><small>${esc(item.hint)}</small></button>`).join("")
    : '<p class="palette-empty">Nothing but trash here.</p>';
  document.querySelectorAll("[data-palette-index]").forEach(b => b.addEventListener("click", () => runPaletteItem(Number(b.dataset.paletteIndex))));
}
function openPalette() {
  paletteReturnFocus = document.activeElement;
  paletteIndex = 0;
  document.getElementById("command-palette").hidden = false;
  document.getElementById("palette-input").value = "";
  renderPalette();
  document.getElementById("palette-input").focus();
}
function closePalette() {
  document.getElementById("command-palette").hidden = true;
  if (paletteReturnFocus && document.contains(paletteReturnFocus)) paletteReturnFocus.focus();
}
function runPaletteItem(index) {
  const item = paletteItems[index];
  if (!item) return;
  closePalette();
  item.run();
}
document.getElementById("palette-input").addEventListener("input", () => { paletteIndex = 0; renderPalette(); });
document.getElementById("palette-input").addEventListener("keydown", e => {
  if (e.key === "ArrowDown") { e.preventDefault(); paletteIndex = Math.min(paletteIndex + 1, paletteItems.length - 1); renderPalette(); }
  if (e.key === "ArrowUp") { e.preventDefault(); paletteIndex = Math.max(paletteIndex - 1, 0); renderPalette(); }
  if (e.key === "Enter") { e.preventDefault(); runPaletteItem(paletteIndex); }
  if (e.key === "Escape") { e.preventDefault(); closePalette(); }
});
document.getElementById("command-palette").addEventListener("click", e => {
  if (e.target.id === "command-palette") closePalette();
});
document.addEventListener("keydown", e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    document.getElementById("command-palette").hidden ? openPalette() : closePalette();
  }
});


// Bilingual UI chrome. Technical identifiers and install commands stay untouched.
const I18N_ID = {
  "Skills":"Skill","Packs":"Paket","Topics":"Topik","Creators":"Kreator","Audits":"Audit","Docs":"Dokumen","Menu":"Menu",
  "Handpicked by trashgod":"Dipilih langsung oleh trashgod","Find the good stuff.":"Temukan yang bagus.","Skip the trash.":"Lewati yang sampah.",
  "Handpicked AI skills and CLI tools, with source links and install instructions.":"Skill AI dan tool CLI pilihan, lengkap dengan tautan sumber dan cara install.",
  "Search":"Cari","Try:":"Coba:","About the creator":"Tentang kreator","entries":"entri","repos":"repo","categories":"kategori",
  "Trashgod's Picks":"Pilihan Trashgod","View full star leaderboard →":"Lihat leaderboard bintang lengkap →",
  "Interrogate the plan before code exists.":"Interogasi rencananya sebelum kode dibuat.",
  "Curator note: featured because planning questions belong before implementation.":"Catatan kurator: pertanyaan perencanaan memang harus datang sebelum implementasi.",
  "Turn HTML into video with real timing control.":"Ubah HTML jadi video dengan kontrol timing nyata.",
  "Curator note: strong pick when you want code-driven video timing without a heavy timeline editor.":"Catatan kurator: pilihan kuat saat kamu ingin timing video berbasis kode tanpa editor timeline yang berat.",
  "Find the next useful skill without digging blindly.":"Temukan skill berguna berikutnya tanpa menggali membabi buta.",
  "Curator note: featured as the discovery entry point for this catalog.":"Catatan kurator: titik awal penemuan untuk katalog ini.",
  "Skills Directory":"Direktori Skill","Skill Leaderboard":"Leaderboard Skill","Reset all filters":"Reset semua filter","Filters":"Filter","Reset":"Reset","Apply":"Terapkan",
  "★ Most repo stars":"★ Bintang repo terbanyak","Name A-Z":"Nama A-Z","Category":"Kategori","Table":"Tabel","Cards":"Kartu",
  "All":"Semua","Favorites":"Favorit","Install mode":"Mode install","Type":"Tipe","All types":"Semua tipe",
  "Nothing but trash here.":"Tidak ada yang cocok di sini.","Try a different search keyword, or reset the category, type, and tab filters.":"Coba kata kunci lain, atau reset filter kategori, tipe, dan tab.",
  "Your stash is empty.":"Simpananmu masih kosong.","Browse skills":"Jelajahi skill","Copy pack":"Salin paket","View on Leaderboard":"Lihat di Leaderboard",
  "Curated Packs":"Paket Pilihan","Curated packs":"Paket pilihan","About Packs":"Tentang Paket","About packs":"Tentang paket",
  "Creators & Source Repos":"Kreator & Repo Sumber","Source Repos":"Repo Sumber","GitHub Stars":"Bintang GitHub",
  "Audits & Licenses":"Audit & Lisensi","Audits & licenses":"Audit & lisensi","License":"Lisensi","Repo Reputation":"Reputasi Repo","Clear Licenses":"Lisensi Jelas",
  "Documentation":"Dokumentasi","Overview":"Ringkasan","How to Install":"Cara Install","How to install":"Cara install","Ranking & Audits":"Peringkat & Audit","Ranking & audits":"Peringkat & audit","FAQ":"FAQ",
  "View SKILL.md":"Lihat SKILL.md","Open Repository":"Buka Repository","Save to Favorites":"Simpan ke Favorit","Copy Install Command":"Salin Perintah Install",
  "Install Command":"Perintah Install","Path in Repo":"Path di Repo","Source Repository":"Repository Sumber",
  "Looks like this page got trashed.":"Sepertinya halaman ini sudah dibuang.","The good stuff is still in the directory.":"Yang bagus masih ada di direktori.","Back to the good stuff":"Kembali ke yang bagus",
  "Searching the junkyard…":"Mencari di tempat rongsokan…","Arrow keys to choose · Enter to open · Escape to close":"Tombol panah untuk memilih · Enter untuk membuka · Escape untuk menutup",
  "Install guide and compatible agents":"Panduan install dan agent yang kompatibel","Works with agents":"Kompatibel dengan agent",
  "Verified SKILL.md entries installed with npx skills add or git clone.":"Entri SKILL.md terverifikasi, diinstall dengan npx skills add atau git clone.",
  "Standalone command-line tools installed with their native command, such as pip.":"Tool command-line mandiri, diinstall dengan perintah aslinya, misalnya pip.",
  "Bundles containing many SKILL.md files, opened as a collection.":"Bundel berisi banyak file SKILL.md, dibuka sebagai koleksi.",
  "Runnable workflow repos cloned and run directly, not installed as skills.":"Repo workflow yang di-clone dan dijalankan langsung, bukan diinstall sebagai skill.",
  "Explore all 92 entries by work domain. Click a topic card to open the leaderboard with that filter already applied.":"Jelajahi semua 92 entri berdasarkan bidang kerja. Klik kartu topik untuk membuka leaderboard dengan filter itu.",
  "A transparent summary of the license and source-repo reputation for every skill on TrashSkill.":"Ringkasan transparan lisensi dan reputasi repo sumber untuk setiap skill di TrashSkill.",
  "One clean shelf instead of":"Satu rak bersih, bukan","open GitHub tabs.":"tab GitHub terbuka.",
  "Search, filter by topic and type, and copy verified install commands for":"Cari, filter berdasarkan topik dan tipe, lalu salin perintah install terverifikasi untuk",
  "curated entries across":"entri pilihan dari","repositories. Only verified SKILL.md entries use npx skills add.":"repository. Hanya entri SKILL.md terverifikasi yang memakai npx skills add.",
  "The":"Ke-","source GitHub repositories included in the TrashSkill curation, sorted by repo stars.":"repository GitHub sumber dalam kurasi TrashSkill, diurutkan berdasarkan bintang repo.",
  "Built by":"Dibuat oleh",". No garbage. Just good tools. All skills remain the property of their respective repo owners.":". Tanpa sampah. Hanya tool bagus. Semua skill tetap milik pemilik repo masing-masing.",
  "All skills":"Semua skill","Popular repos":"Repo populer","This site's repo":"Repo situs ini","Try it now":"Coba sekarang","GitHub Repo ↗":"Repo GitHub ↗",
  "Browse 92 entries →":"Jelajahi 92 entri →","Copy":"Salin","Save":"Simpan","Remove":"Hapus","Close":"Tutup","Switch theme":"Ganti tema","Quick action":"Aksi cepat","Favorites":"Favorit","Browse packs":"Jelajahi paket","Reset filters":"Reset filter"
};
const I18N_PLACEHOLDERS_ID = {
  "Search skills, repos, or keywords…":"Cari skill, repo, atau kata kunci…",
  "Search skills, tools, repositories":"Cari skill, tool, repository",
  "Search skills, tools, repositories...":"Cari skill, tool, repository...",
  "Search skills and packs":"Cari skill dan paket","Search skills, tools, repositories…":"Cari skill, tool, repository…"
};

const I18N_KEYS = {
  en:{curatedEntries:"Curated Entries",categories:"Categories",whatSite:"What is this site?",builtCurated:"Built & curated by",builderRole:"Builder · Curator · Web3 & AI",navSkills:"Skills",navPacks:"Packs",navTopics:"Topics",navCreators:"Creators",navAudits:"Audits",navDocs:"Docs",footerBrowse:"Browse",footerAgents:"AI Agents",footerProject:"Project",footerSource:"Source Repo",action:"Action",source:"Source",skillRepo:"Skill & Repo",browseEntries:"Browse {n} entries →",agents:"{n} agents",showing:"Showing {skills} skills from {repos} unique repos",footerCounts:"{entries} entries · {repos} repos · {categories} categories",title:"TrashSkill | AI Skill Directory Curated by trashgod"},
  id:{curatedEntries:"Entri Pilihan",categories:"Kategori",whatSite:"Apa situs ini?",builtCurated:"Dibuat & dikurasi oleh",builderRole:"Builder · Kurator · Web3 & AI",navSkills:"Skill",navPacks:"Paket",navTopics:"Topik",navCreators:"Kreator",navAudits:"Audit",navDocs:"Dokumen",footerBrowse:"Jelajahi",footerAgents:"Agent AI",footerProject:"Proyek",footerSource:"Repo Sumber",action:"Aksi",source:"Sumber",skillRepo:"Skill & Repo",browseEntries:"Jelajahi {n} entri →",agents:"{n} agent",showing:"Menampilkan {skills} skill dari {repos} repo unik",footerCounts:"{entries} entri · {repos} repo · {categories} kategori",title:"TrashSkill | Direktori Skill AI Pilihan trashgod"}
};
function t(key, vars = {}) {
  let text = I18N_KEYS[currentLang]?.[key] || I18N_KEYS.en[key] || key;
  Object.entries(vars).forEach(([name, value]) => { text = text.replaceAll(`{${name}}`, value); });
  return text;
}
let currentLang = localStorage.getItem("trashskill_lang") === "id" ? "id" : "en";
let applyingI18n = false;
function translateNode(root) {
  if (applyingI18n) return;
  applyingI18n = true;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(node => {
    if (node.parentElement?.closest("code, pre, .skill-card-cmd, .cli-bar")) return;
    const raw = node.nodeValue;
    const trimmed = raw.trim();
    if (!trimmed) return;
    if (!node._en) node._en = trimmed;
    let translated = node._en;
    if (currentLang === "id") {
      translated = (I18N_ID[node._en] || node._en)
        .replace(/^(\d+) of (\d+) entries/, "$1 dari $2 entri")
        .replace(/^Showing (\d+) skills from (\d+) unique repos\./, "Menampilkan $1 skill dari $2 repo unik.")
        .replace(/^From ≥1k★ repos · (\d+) skills · (\d+) repos$/, "Dari repo ≥1k★ · $1 skill · $2 repo")
        .replace(/^Browse (\d+) entries( →)?$/, "Jelajahi $1 entri$2")
        .replace(/(\d+) skills · (\d+) repos/g, "$1 skill · $2 repo").replace(/^(\d+) skills$/, "$1 skill").replace(/^(\d+) skill$/, "$1 skill")
        .replace(/^All · (\d+)$/, "Semua · $1")
        .replace(/^Favorites (\d+)$/, "Favorit $1")
        .replace(/^Filters (\d+)$/, "Filter $1");
    }
    const next = raw.replace(trimmed, translated);
    if (next !== raw) node.nodeValue = next;
  });
  const ATTR_ID = {
    "Switch to light theme":"Ganti ke tema terang","Switch to dark theme":"Ganti ke tema gelap",
    "Save to favorites":"Simpan ke favorit","Remove from favorites":"Hapus dari favorit",
    "Copy install command":"Salin perintah install","Close":"Tutup","Close modal":"Tutup modal",
    "Open filters":"Buka filter","Clear search":"Bersihkan pencarian","Language":"Bahasa",
    "Main navigation":"Navigasi utama","Mobile navigation":"Navigasi mobile","Sort skills":"Urutkan skill","View mode":"Mode tampilan"
  };
  root.querySelectorAll?.("[aria-label], [title]").forEach(el => {
    ["aria-label","title"].forEach(attr => {
      const value = el.getAttribute(attr);
      if (!value) return;
      const key = "_en_" + attr.replace("-","");
      if (!el[key] || Object.values(ATTR_ID).includes(el[key])) el[key] = value;
      if (currentLang === "id") {
        let next = ATTR_ID[el[key]] || el[key];
        next = next.replace(/^Favorite (.+)$/, "Favoritkan $1").replace(/^Copy (.+)$/, "Salin $1");
        el.setAttribute(attr, next);
      } else el.setAttribute(attr, el[key]);
    });
  });
  root.querySelectorAll?.("[placeholder]").forEach(el => {
    if (!el._enPlaceholder) el._enPlaceholder = el.getAttribute("placeholder");
    el.setAttribute("placeholder", currentLang === "id" ? (I18N_PLACEHOLDERS_ID[el._enPlaceholder] || el._enPlaceholder) : el._enPlaceholder);
  });
  applyingI18n = false;
}
function applyLanguage(lang) {
  currentLang = lang === "id" ? "id" : "en";
  window.currentLang = currentLang;
  localStorage.setItem("trashskill_lang", currentLang);
  document.documentElement.lang = currentLang;
  document.querySelectorAll("[data-lang]").forEach(btn => btn.setAttribute("aria-pressed", String(btn.dataset.lang === currentLang)));
  document.title = t("title");
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-html]").forEach(el => {
    if (!el._enHtml) el._enHtml = el.innerHTML;
    el.innerHTML = currentLang === "id" ? (el.dataset.i18nHtmlId || el._enHtml) : el._enHtml;
  });
  if (typeof SKILLS !== "undefined" && SKILLS.length) {
    renderHomePicks(); renderSkills(); renderPacks(); renderTopics(); renderCreators(); renderAudits(); renderDocs(); syncSortControl();
  }
  translateNode(document.body);
}
document.querySelectorAll("[data-lang]").forEach(btn => btn.addEventListener("click", () => applyLanguage(btn.dataset.lang)));
new MutationObserver(mutations => {
  if (applyingI18n || currentLang !== "id") return;
  mutations.forEach(m => m.addedNodes.forEach(node => {
    if (node.nodeType === 1) translateNode(node);
    else if (node.nodeType === 3 && node.parentElement) translateNode(node.parentElement);
  }));
}).observe(document.body, { childList: true, subtree: true });
applyLanguage(currentLang);
