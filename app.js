/* ==========================================================================
   Foundation Model Principal PM Playbook — Interactive Engine
   ========================================================================== */

const STORAGE_KEY = "fm_pm_playbook_state_v1";

const DEFAULT_STATE = {
  xp: 0,
  theme: "light",
  earnedIds: [],
  crisisChoices: {},
  quizAnswers: {},
  activeTab: "scheduling"
};

let state = loadState();
let currentCrisisIdx = 0;
let currentQuizIdx = 0;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    return { ...DEFAULT_STATE, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

/* ==========================================================================
   Gamification: XP, Rank, Toast & Confetti
   ========================================================================== */
function getRank(xp) {
  if (xp >= 850) return "VP-Ready Strategist";
  if (xp >= 550) return "Principal PM";
  if (xp >= 250) return "Staff PM";
  return "Senior PM";
}

function awardXP(id, amount, reason) {
  if (state.earnedIds.includes(id)) return;
  const prevRank = getRank(state.xp);
  state.earnedIds.push(id);
  state.xp = Math.min(1000, state.xp + amount);
  saveState();
  updateHUD();
  showToast(`+${amount} XP · ${reason}`);
  if (getRank(state.xp) !== prevRank) {
    launchConfetti();
    setTimeout(() => showToast(`🎉 Rank Up! You are now: ${getRank(state.xp)}`), 1100);
  }
}

function updateHUD() {
  const rankEl = document.getElementById("rank-pill");
  const xpText = document.getElementById("xp-text");
  const xpFill = document.getElementById("xp-fill");
  if (!rankEl) return;
  rankEl.textContent = getRank(state.xp);
  xpText.textContent = `${state.xp} / 1000`;
  xpFill.style.width = `${Math.min(100, (state.xp / 1000) * 100)}%`;
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

function launchConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const colors = ["#0071dc", "#ffc220", "#10b981", "#7c3aed", "#ef4444"];
  const pieces = Array.from({ length: 85 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * 120,
    w: 7 + Math.random() * 6,
    h: 5 + Math.random() * 5,
    vx: (Math.random() - 0.5) * 4,
    vy: 3 + Math.random() * 4.5,
    rot: Math.random() * 360,
    vrot: (Math.random() - 0.5) * 10,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));

  let frame = 0;
  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vrot;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    frame++;
    if (frame < 110) requestAnimationFrame(tick);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  tick();
}

/* ==========================================================================
   Tab Navigation & Keyboard Shortcuts
   ========================================================================== */
const TAB_ORDER = [
  "scheduling",
  "loe",
  "alignment",
  "roi",
  "stakeholders",
  "crisis",
  "platform",
  "translator",
  "interview"
];

function switchTab(tabId) {
  if (!TAB_ORDER.includes(tabId)) tabId = "scheduling";
  state.activeTab = tabId;
  saveState();

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.tab === tabId);
  });
  document.querySelectorAll(".tab-panel").forEach(panel => {
    panel.classList.toggle("active", panel.id === `tab-${tabId}`);
  });

  if (history.replaceState) {
    history.replaceState(null, "", `#${tabId}`);
  }
  awardXP(`visit_${tabId}`, 15, `Explored ${tabId.toUpperCase()} module`);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function initTabs() {
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  document.addEventListener("keydown", e => {
    if (["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement.tagName)) return;
    const num = parseInt(e.key, 10);
    if (num >= 1 && num <= TAB_ORDER.length) {
      switchTab(TAB_ORDER[num - 1]);
    }
  });

  const hash = window.location.hash.replace("#", "");
  switchTab(TAB_ORDER.includes(hash) ? hash : state.activeTab || "scheduling");
}

/* ==========================================================================
   Theme & Reset Controls
   ========================================================================== */
function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  const btn = document.getElementById("theme-toggle");
  if (btn) btn.textContent = theme === "dark" ? "☀️ Light" : "🌙 Dark";
  saveState();
}

function initHeaderControls() {
  applyTheme(state.theme || "light");
  document.getElementById("theme-toggle").addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  });
  document.getElementById("reset-progress").addEventListener("click", () => {
    state = { ...DEFAULT_STATE, theme: state.theme, activeTab: state.activeTab };
    saveState();
    updateHUD();
    renderCrisis();
    renderQuiz();
    showToast("Progress reset — ready for a fresh run!");
  });
}

/* ==========================================================================
   Talking Points Drawers (Shared Component on Every Tab)
   ========================================================================== */
function renderAllDrawers() {
  Object.entries(TALKING_POINTS).forEach(([key, tp]) => {
    const container = document.getElementById(`drawer-${key}`);
    if (!container) return;
    container.innerHTML = `
      <div class="talking-points-drawer" id="tp-box-${key}">
        <button class="drawer-trigger" type="button" aria-expanded="false">
          <span>🎯 ${tp.title} <span class="drawer-badge">+20 XP</span></span>
          <span class="drawer-chevron">▼</span>
        </button>
        <div class="drawer-body">
          <div class="contrast-grid">
            <div class="weak-box">
              <strong>❌ What a Senior PM Might Say:</strong>
              <p style="margin-top:6px;">${tp.weak}</p>
            </div>
            <div class="strong-box">
              <strong>✅ What a Principal PM Says:</strong>
              <p style="margin-top:6px;">${tp.strong}</p>
            </div>
          </div>
          <ul class="tp-list">
            ${tp.bullets.map(b => `<li>${b.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")}</li>`).join("")}
          </ul>
        </div>
      </div>
    `;
    const box = container.querySelector(".talking-points-drawer");
    const trigger = container.querySelector(".drawer-trigger");
    trigger.addEventListener("click", () => {
      const isOpen = box.classList.toggle("open");
      trigger.setAttribute("aria-expanded", String(isOpen));
      if (isOpen) awardXP(`tp_${key}`, 20, `Unlocked Principal talking points (${key})`);
    });
  });
}

/* ==========================================================================
   TAB 1: Scheduling & Dynamic Gantt Simulator
   ========================================================================== */
function renderStageGates() {
  const grid = document.getElementById("stage-gates-grid");
  if (!grid) return;
  grid.innerHTML = STAGE_GATES.map(
    g => `
    <div class="gate-card">
      <div class="gate-num">${g.num}</div>
      <h4>${g.title}</h4>
      <p>${g.desc}</p>
    </div>
  `
  ).join("");
}

function updateGanttSimulator() {
  const strategy = document.getElementById("sched-strategy").value;
  const scale = document.getElementById("sched-scale").value;
  const multimodal = document.getElementById("sched-multimodal").checked;
  const privacy = document.getElementById("sched-privacy").checked;
  const freeze = document.getElementById("sched-freeze").checked;
  const gpuReady = document.getElementById("sched-gpu").checked;

  const gpuDelay = gpuReady ? 0 : 1.5;
  const multiAdd = multimodal ? 1.5 : 0;
  const scaleAdd = scale === "large" ? 2.0 : scale === "small" ? -0.8 : 0;
  const privacyAdd = privacy ? 0.6 : 0;

  let tasks = [];
  if (strategy === "shadow") {
    tasks = [
      { name: "Data Stitching & Eval Harness", sub: "Data Eng + Sci", start: 0, dur: 1.5, color: "#0071dc", critical: true },
      { name: "Offline FM Pre-Training (Batch)", sub: "Applied Science", start: 1.0 + gpuDelay, dur: 2.0 + multiAdd, color: "#7c3aed", critical: true },
      { name: "Embeddings into Legacy Rankers", sub: "Search + RecSys MLE", start: 2.8 + gpuDelay + multiAdd, dur: 1.5, color: "#10b981", critical: true },
      { name: "Ads Privacy & Calibration Check", sub: "WMC + Legal", start: 2.5 + gpuDelay, dur: 1.2 + privacyAdd, color: "#f59e0b", critical: false },
      { name: "1% → 100% Ramp (Batch Features)", sub: "Experimentation", start: 4.3 + gpuDelay + multiAdd, dur: 1.2, color: "#06b6d4", critical: true }
    ];
  } else if (strategy === "bigbang") {
    const trainStart = 2.0 + gpuDelay;
    const trainDur = 3.2 + multiAdd + Math.max(0, scaleAdd);
    const distillStart = trainStart + trainDur - 0.5;
    const distillDur = 2.2 + Math.max(0, scaleAdd * 0.7);
    const rampStart = distillStart + distillDur;
    tasks = [
      { name: "3-Domain Data & ID Unification", sub: "Search + RecSys + Ads DE", start: 0, dur: 2.5, color: "#0071dc", critical: true },
      { name: "Ads Privacy & Clean-Room Audit", sub: "Legal + WMC", start: 0.5, dur: 2.0 + privacyAdd, color: "#f59e0b", critical: false },
      { name: "Unified FM Pre-Training (All 3)", sub: "Central Science", start: trainStart, dur: trainDur, color: "#7c3aed", critical: true },
      { name: "Online Distillation & P99 Infra", sub: "ML Infra / SRE", start: distillStart, dur: distillDur, color: "#ec4899", critical: true },
      { name: "Simultaneous 3-Domain Ramp", sub: "High-Risk Cutover", start: rampStart, dur: 2.2, color: "#ef4444", critical: true }
    ];
  } else {
    // Staged Dual-Track (Recommended)
    const trainStart = 1.5 + gpuDelay;
    const trainDur = Math.max(1.8, 2.5 + multiAdd + scaleAdd * 0.6);
    const h1WinStart = 2.2 + gpuDelay * 0.5;
    const distillStart = trainStart + trainDur - 0.6;
    const distillDur = Math.max(1.2, 1.8 + scaleAdd * 0.5);
    const recsysRamp = distillStart + distillDur;
    const searchAdsRamp = recsysRamp + 1.1;
    tasks = [
      { name: "Gate 0: Data Audit & Eval Harness", sub: "DE + Exp Platform", start: 0, dur: 1.8, color: "#0071dc", critical: true },
      { name: "Track B: Frozen Embeddings Quick Win", sub: "Horizon-1 Revenue!", start: h1WinStart, dur: 1.8, color: "#10b981", critical: false },
      { name: "Track A: Core FM Pre-Training", sub: "Applied Science", start: trainStart, dur: trainDur, color: "#7c3aed", critical: true },
      { name: "Distillation & Shadow P99 (<40ms)", sub: "ML Infra + Serving", start: distillStart, dur: distillDur, color: "#ec4899", critical: true },
      { name: "Stage 1: RecSys & Search Online GA", sub: "1% → 100% Ramp", start: recsysRamp, dur: 1.5, color: "#06b6d4", critical: true },
      { name: "Stage 2: Ads Calibration & WMC GA", sub: "Sovereign Head + ECE", start: searchAdsRamp, dur: 1.4 + privacyAdd, color: "#f59e0b", critical: true }
    ];
  }

  // Compute metrics & freeze collision (Freeze = Month 9.5 to Month 11.0, i.e., Oct 15 - Nov 30)
  let rawEnd = Math.max(...tasks.map(t => t.start + t.dur));
  let freezeCollision = freeze && rawEnd > 9.5 && rawEnd <= 11.8;
  let adjustedGA = freezeCollision ? Math.max(12.2, rawEnd + 1.5) : rawEnd;

  const ttfd =
    strategy === "staged"
      ? Math.round((tasks[1].start + tasks[1].dur) * 10) / 10
      : strategy === "shadow"
      ? Math.round(rawEnd * 10) / 10
      : Math.round(adjustedGA * 10) / 10;

  let risk = "Low";
  let riskColor = "var(--mint)";
  let riskSub = "Clean buffer before Freeze";
  let conf = 88;
  let badgeClass = "badge-green";
  let badgeText = "Healthy Dual-Track";

  if (freezeCollision || strategy === "bigbang" || scale === "large") {
    risk = "High";
    riskColor = "var(--coral)";
    riskSub = freezeCollision ? "Collides with Holiday Freeze!" : "High infra & alignment risk";
    conf = strategy === "bigbang" ? 42 : 58;
    badgeClass = "badge-red";
    badgeText = freezeCollision ? "❄️ Freeze Collision!" : "⚠️ High Execution Risk";
  } else if (!gpuReady || multimodal) {
    risk = "Medium";
    riskColor = "var(--amber)";
    riskSub = "Tight margin before Oct 15";
    conf = 74;
    badgeClass = "badge-amber";
    badgeText = "Tight Schedule — Monitor";
  }

  document.getElementById("kpi-ttfd").textContent = `Month ${Math.min(12, Math.ceil(ttfd))}`;
  document.getElementById("kpi-ga").textContent = adjustedGA > 12 ? `Month ${Math.ceil(adjustedGA)} (Jan+)` : `Month ${Math.ceil(adjustedGA)}`;
  const riskEl = document.getElementById("kpi-risk");
  riskEl.textContent = risk;
  riskEl.style.color = riskColor;
  document.getElementById("kpi-risk-sub").textContent = riskSub;
  document.getElementById("kpi-conf").textContent = `${conf}%`;

  const badge = document.getElementById("sched-verdict-badge");
  badge.className = `badge ${badgeClass}`;
  badge.textContent = badgeText;

  // Render Gantt
  const months = ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10❄", "M11❄", "M12"];
  let html = `<div class="gantt-header"><div style="text-align:left; padding-left:4px;">Workstream</div>`;
  months.forEach((m, i) => {
    const isFreeze = freeze && (i === 9 || i === 10);
    html += `<div class="gantt-col-label ${isFreeze ? "freeze" : ""}">${m}</div>`;
  });
  html += `</div>`;

  tasks.forEach(t => {
    const leftPct = Math.min(96, (t.start / 12) * 100);
    const widthPct = Math.min(100 - leftPct, (t.dur / 12) * 100);
    const freezeOverlay = freeze
      ? `<div class="gantt-freeze-overlay" style="left:${(9.5 / 12) * 100}%; width:${(1.5 / 12) * 100}%;" title="Retail Holiday Code Freeze"></div>`
      : "";
    html += `
      <div class="gantt-row">
        <div class="gantt-task-name">${t.name}<span>${t.sub}</span></div>
        <div class="gantt-track">
          ${freezeOverlay}
          <div class="gantt-bar ${t.critical ? "critical" : ""}" style="left:${leftPct}%; width:${Math.max(7, widthPct)}%; background:${t.color};">
            ${t.dur.toFixed(1)}m
          </div>
        </div>
      </div>
    `;
  });
  document.getElementById("gantt-container").innerHTML = html;

  // Alert callout
  const alertBox = document.getElementById("sched-alert-box");
  if (freezeCollision) {
    alertBox.innerHTML = `
      <div class="callout callout-danger">
        <strong>🚨 Holiday Code Freeze Collision Detected!</strong>
        Your critical path finishes around Month ${rawEnd.toFixed(1)}, colliding with the Oct 15–Nov 30 retail freeze. Principal PM fix: cut scope (defer Multi-Modal or 13B online serving) OR pre-authorize a low-risk Track-B batch-embedding launch for Peak and move full online GA to January.
      </div>
    `;
  } else if (strategy === "bigbang") {
    alertBox.innerHTML = `
      <div class="callout callout-warn">
        <strong>⚠️ Big-Bang Anti-Pattern Warning</strong>
        Waiting until Month ${Math.ceil(adjustedGA)} for first revenue creates massive executive fatigue and couples Search, RecSys, and Ads release risks together. Switch to Staged Dual-Track to capture Month 4 wins!
      </div>
    `;
  } else {
    alertBox.innerHTML = `
      <div class="callout callout-success">
        <strong>✅ Executive-Ready Schedule</strong>
        Track B delivers measurable revenue by Month ${Math.ceil(ttfd)}, while Track A clears GA before the Holiday Code Freeze with a safe rollback buffer.
      </div>
    `;
  }
}

function renderDecisionRoadmap(activeId) {
  const pillsEl = document.getElementById("decision-phase-pills");
  const detailEl = document.getElementById("decision-phase-detail");
  if (!pillsEl || !detailEl) return;

  const current = DECISION_ROADMAP.find(p => p.id === activeId) || DECISION_ROADMAP[0];

  pillsEl.innerHTML = DECISION_ROADMAP.map(
    p => `
    <button class="phase-pill ${p.id === current.id ? "active" : ""}" data-phase="${p.id}" type="button">
      ${p.pill}
    </button>
  `
  ).join("");

  pillsEl.querySelectorAll(".phase-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      renderDecisionRoadmap(btn.dataset.phase);
      awardXP("explore_decisions", 25, "Mapped Program Decisions & Watch-Outs");
    });
  });

  detailEl.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
      <div>
        <h3 style="font-family:var(--font-display); font-size:1.12rem;">${current.headline}</h3>
        <div style="font-size:0.82rem; color:var(--text-muted); margin-top:2px;">
          <strong>When:</strong> ${current.timing} · <strong>Where:</strong> ${current.forum}
        </div>
      </div>
      <span class="badge badge-green">🚦 Go Rule: ${current.goRule}</span>
    </div>
    <div class="decision-card-grid">
      <div class="decision-box" style="border-top:3px solid var(--spark-blue);">
        <h4>🧭 Key Calls to Make</h4>
        <ul>${current.decisions.map(d => `<li>${d}</li>`).join("")}</ul>
      </div>
      <div class="decision-box" style="border-top:3px solid var(--violet);">
        <h4>👤 Who Makes the Call</h4>
        <ul>${current.owners.map(o => `<li>${o}</li>`).join("")}</ul>
      </div>
    </div>
    <div class="callout callout-danger" style="margin-top:14px; margin-bottom:0;">
      <strong>⚠️ Watch-Out Points (Where Programs Commonly Stumble)</strong>
      <ul style="margin:6px 0 0 18px;">
        ${current.watchouts.map(w => `<li>${w}</li>`).join("")}
      </ul>
    </div>
  `;
}

function initSchedulingTab() {
  renderDecisionRoadmap(DECISION_ROADMAP[0].id);
  renderStageGates();
  ["sched-strategy", "sched-scale", "sched-multimodal", "sched-privacy", "sched-freeze", "sched-gpu"].forEach(id => {
    document.getElementById(id).addEventListener("change", () => {
      updateGanttSimulator();
      awardXP("sim_gantt", 30, "Ran Schedule & Gantt Simulator");
    });
  });
  updateGanttSimulator();
}

/* ==========================================================================
   TAB 2: LOE & Team Sizing Estimator
   ========================================================================== */
function updateLOECalculator() {
  const domains = parseInt(document.getElementById("loe-domains").value, 10);
  const dataMat = document.getElementById("loe-data").value;
  const serving = document.getElementById("loe-serving").value;
  const team = parseInt(document.getElementById("loe-team").value, 10);
  const omni = document.getElementById("loe-omni").checked;
  const adsWall = document.getElementById("loe-ads-wall").checked;

  document.getElementById("loe-domains-val").textContent = `${domains} Domain${domains > 1 ? "s" : ""}`;
  document.getElementById("loe-team-val").textContent = `${team} FTEs`;

  // Discipline EM calculations
  const dataMult = dataMat === "siloed" ? 1.55 : dataMat === "partial" ? 1.0 : 0.6;
  const dataEM = Math.round((14 + domains * 9 + (omni ? 10 : 0)) * dataMult);
  const sciEM = Math.round(14 + domains * 8 + (omni ? 4 : 0));
  const infraBase = serving === "batch" ? 8 : serving === "distilled" ? 22 : 36;
  const infraEM = Math.round(infraBase + domains * 6);
  const evalEM = Math.round(8 + domains * 5 + (adsWall && domains === 3 ? 8 : adsWall ? 4 : 0));
  const pmEM = Math.round((dataEM + sciEM + infraEM + evalEM) * 0.14);

  const totalEM = dataEM + sciEM + infraEM + evalEM + pmEM;

  // Brooks's Law efficiency factor (optimal pod density ~16-22 FTEs; beyond 24 coordination tax rises)
  const efficiency = team <= 12 ? 0.94 : team <= 22 ? 0.86 : Math.max(0.58, 0.86 - (team - 22) * 0.014);
  const minSerialFloor = serving === "batch" ? 3.5 : 5.0 + (domains - 1) * 0.8;
  const p50 = Math.max(minSerialFloor, totalEM / (team * efficiency));
  const p90 = p50 * 1.3;

  // GPU Compute est ($M)
  const gpuTrain = (0.8 + domains * 0.7 + (omni ? 0.6 : 0)) * (serving === "realtime" ? 1.4 : 1.0);
  const gpuServeShadow = serving === "batch" ? 0.4 : serving === "distilled" ? 1.4 : 3.2;
  const gpuTotal = gpuTrain + gpuServeShadow;

  const tshirt = totalEM < 35 ? "S" : totalEM < 75 ? "M" : totalEM < 145 ? "L" : "XL";

  document.getElementById("loe-tshirt-badge").textContent = `Size: ${tshirt}`;
  document.getElementById("loe-total-em").textContent = `${totalEM} EM`;
  document.getElementById("loe-p50").textContent = `${p50.toFixed(1)} mo`;
  document.getElementById("loe-p90").textContent = `${p90.toFixed(1)} mo`;
  document.getElementById("loe-gpu").textContent = `$${gpuTotal.toFixed(1)}M`;

  const breakdown = [
    { label: "Data Engineering & Omnichannel ID Stitching", em: dataEM, color: "#0071dc" },
    { label: "ML Infra, Distillation & Online Serving", em: infraEM, color: "#ec4899" },
    { label: "Applied Science & Foundation Pre-Training", em: sciEM, color: "#7c3aed" },
    { label: "Eval Harness, Experimentation & Privacy/Ads Wall", em: evalEM, color: "#f59e0b" },
    { label: "Principal PM / TPM Governance & Alignment", em: pmEM, color: "#10b981" }
  ];

  document.getElementById("loe-bars-container").innerHTML = breakdown
    .map(b => {
      const pct = Math.round((b.em / totalEM) * 100);
      return `
        <div class="loe-bar-row">
          <div class="loe-bar-meta">
            <span>${b.label}</span>
            <span>${b.em} EM (${pct}%)</span>
          </div>
          <div class="loe-bar-track">
            <div class="loe-bar-fill" style="width:${pct}%; background:${b.color};"></div>
          </div>
        </div>
      `;
    })
    .join("");

  const brooksEl = document.getElementById("loe-brooks-alert");
  if (team > 26) {
    brooksEl.innerHTML = `
      <div class="callout callout-warn">
        <strong>⚠️ Brooks's Law Coordination Tax (${Math.round(efficiency * 100)}% Effective Velocity)</strong>
        At ${team} FTEs, cross-pod alignment overhead rises sharply and serial gates (GPU training wall-clock + A/B statistical power) prevent linear speedup. Split into 2–3 autonomous pods with crisp API contracts instead of one giant squad.
      </div>
    `;
  } else {
    brooksEl.innerHTML = `
      <div class="callout">
        <strong>💡 Principal PM Estimation Insight</strong>
        Notice that Applied Science is only <strong>${Math.round((sciEM / totalEM) * 100)}%</strong> of total effort — Data, Serving Infra, and Eval/Governance make up the remaining <strong>${100 - Math.round((sciEM / totalEM) * 100)}%</strong>. Always commit externally to the <strong>P90 (${p90.toFixed(1)} mo)</strong> date!
      </div>
    `;
  }
}

function initLOETab() {
  ["loe-domains", "loe-data", "loe-serving", "loe-team", "loe-omni", "loe-ads-wall"].forEach(id => {
    document.getElementById(id).addEventListener("input", () => {
      updateLOECalculator();
      awardXP("sim_loe", 30, "Calibrated LOE & Team Sizing Estimator");
    });
  });
  updateLOECalculator();
}

/* ==========================================================================
   TAB 3: Search vs. RecSys vs. Ads Conflict Explorer
   ========================================================================== */
function renderConflictDetail(conflictId) {
  const c = ALIGNMENT_CONFLICTS.find(x => x.id === conflictId) || ALIGNMENT_CONFLICTS[0];
  document.querySelectorAll(".conflict-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.id === c.id);
  });
  document.getElementById("conflict-detail").innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:12px;">
      <h3 style="font-family:var(--font-display); font-size:1.15rem;">${c.title}</h3>
      <span class="badge badge-red">${c.severity}</span>
    </div>
    <div class="callout callout-warn">
      <strong>🔬 Technical &amp; Organizational Root Cause</strong>
      ${c.cause}
    </div>
    <div class="callout callout-danger">
      <strong>💥 Business &amp; P&amp;L Impact If Ignored</strong>
      ${c.impact}
    </div>
    <div class="callout callout-success">
      <strong>🏆 Principal PM Resolution Pattern</strong>
      ${c.resolution}
    </div>
  `;
}

function initAlignmentTab() {
  const listEl = document.getElementById("conflict-list");
  listEl.innerHTML = ALIGNMENT_CONFLICTS.map(
    (c, idx) => `
    <button class="conflict-btn ${idx === 0 ? "active" : ""}" data-id="${c.id}">
      <div class="c-title">${c.title}</div>
      <div class="c-tags">${c.tags}</div>
    </button>
  `
  ).join("");

  listEl.querySelectorAll(".conflict-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      renderConflictDetail(btn.dataset.id);
      awardXP("sim_alignment", 30, "Explored 3-Domain Conflict Patterns");
    });
  });
  renderConflictDetail(ALIGNMENT_CONFLICTS[0].id);
}

/* ==========================================================================
   TAB 4: CFO ROI Simulator
   ========================================================================== */
function updateROISimulator() {
  const gmvB = parseFloat(document.getElementById("roi-gmv").value);
  const liftPct = parseFloat(document.getElementById("roi-lift").value);
  const marginPct = parseFloat(document.getElementById("roi-margin").value);
  const adsLiftM = parseFloat(document.getElementById("roi-ads").value);
  const gpuM = parseFloat(document.getElementById("roi-gpu").value);
  const engM = parseFloat(document.getElementById("roi-eng").value);

  document.getElementById("roi-gmv-val").textContent = `$${gmvB}B`;
  document.getElementById("roi-lift-val").textContent = `+${liftPct.toFixed(2)}%`;
  document.getElementById("roi-margin-val").textContent = `${marginPct.toFixed(1)}%`;
  document.getElementById("roi-ads-val").textContent = `$${adsLiftM}M`;
  document.getElementById("roi-gpu-val").textContent = `$${gpuM}M`;
  document.getElementById("roi-eng-val").textContent = `$${engM}M`;

  const retailProfitM = gmvB * 1000 * (liftPct / 100) * (marginPct / 100);
  const adsProfitM = adsLiftM * 0.72; // ~72% retail media contribution margin
  const totalProfitM = retailProfitM + adsProfitM;
  const totalCostM = gpuM + engM;
  const netM = totalProfitM - totalCostM;
  const mult = totalCostM > 0 ? totalProfitM / totalCostM : 0;
  const paybackMo = totalProfitM > 0 ? (totalCostM / totalProfitM) * 12 : 99;

  document.getElementById("roi-profit").textContent = `$${totalProfitM.toFixed(1)}M`;
  document.getElementById("roi-cost").textContent = `$${totalCostM.toFixed(1)}M`;
  const netEl = document.getElementById("roi-net");
  netEl.textContent = `${netM >= 0 ? "+" : "-"}$${Math.abs(netM).toFixed(1)}M`;
  netEl.style.color = netM >= 0 ? "var(--mint)" : "var(--coral)";
  document.getElementById("roi-mult").textContent = `${mult.toFixed(2)}x`;
  document.getElementById("roi-payback").textContent = paybackMo > 36 ? "Payback: >3 yrs" : `Payback: ~${paybackMo.toFixed(1)} mo`;

  const badge = document.getElementById("roi-verdict-badge");
  const insight = document.getElementById("roi-insight-box");

  if (mult >= 1.5) {
    badge.className = "badge badge-green";
    badge.textContent = "✅ CFO APPROVED";
    insight.innerHTML = `<div class="callout callout-success"><strong>Strong Unit Economics (${mult.toFixed(2)}x Return)</strong>Retail Margin contributes <strong>$${retailProfitM.toFixed(1)}M</strong> and High-Margin Ads contributes <strong>$${adsProfitM.toFixed(1)}M</strong> — easily covering $${totalCostM.toFixed(1)}M in GPU + Team burn.</div>`;
  } else if (mult >= 1.0) {
    badge.className = "badge badge-amber";
    badge.textContent = "⚠️ NEEDS DISTILLATION / ADS";
    insight.innerHTML = `<div class="callout callout-warn"><strong>Borderline Business Case (${mult.toFixed(2)}x Return)</strong>Payback is ~${paybackMo.toFixed(1)} months. Finance will push back unless you either (a) cut GPU serving COGS via FP8 distillation/caching or (b) onboard Sponsored Ads earlier to capture 70%+ margin lift.</div>`;
  } else {
    badge.className = "badge badge-red";
    badge.textContent = "❌ REJECTED — NEGATIVE ROI";
    insight.innerHTML = `<div class="callout callout-danger"><strong>Underwater Unit Economics (${mult.toFixed(2)}x)</strong>Serving GPUs + Eng cost ($${totalCostM.toFixed(1)}M) exceeds incremental contribution margin ($${totalProfitM.toFixed(1)}M). Principal PM move: switch to offline batch embeddings or tiered top-200 serving before pitching Finance!</div>`;
  }

  // Bar Chart
  const maxVal = Math.max(retailProfitM, adsProfitM, gpuM, engM, 10);
  const cols = [
    { label: "Retail Margin", val: retailProfitM, color: "#0071dc" },
    { label: "Ads Profit (72%)", val: adsProfitM, color: "#10b981" },
    { label: "GPU COGS", val: gpuM, color: "#ef4444" },
    { label: "Eng + Sci Cost", val: engM, color: "#f59e0b" }
  ];
  document.getElementById("roi-chart").innerHTML = cols
    .map(c => {
      const h = Math.max(8, Math.round((c.val / maxVal) * 125));
      return `
        <div class="roi-col">
          <div class="roi-bar-val">$${c.val.toFixed(1)}M</div>
          <div class="roi-bar" style="height:${h}px; background:${c.color};"></div>
          <div class="roi-bar-lbl">${c.label}</div>
        </div>
      `;
    })
    .join("");
}

function initROITab() {
  ["roi-gmv", "roi-lift", "roi-margin", "roi-ads", "roi-gpu", "roi-eng"].forEach(id => {
    document.getElementById(id).addEventListener("input", () => {
      updateROISimulator();
      awardXP("sim_roi", 30, "Modeled CFO Unit Economics");
    });
  });
  updateROISimulator();
}

/* ==========================================================================
   TAB 5: Stakeholder Objection Decoder
   ========================================================================== */
function renderStakeholderDetail(id) {
  const s = STAKEHOLDERS.find(x => x.id === id) || STAKEHOLDERS[0];
  document.querySelectorAll(".stakeholder-card").forEach(card => {
    card.classList.toggle("active", card.dataset.id === s.id);
  });
  document.getElementById("stakeholder-detail").innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
      <h3 style="font-family:var(--font-display); font-size:1.18rem;">${s.avatar} ${s.role} <span style="font-weight:500; color:var(--text-muted);">— ${s.org}</span></h3>
      <span class="badge badge-blue">${s.power}</span>
    </div>
    <p style="font-size:0.9rem; margin-bottom:10px;"><strong>What Keeps Them Up at Night:</strong> ${s.keepsUp}</p>
    <div class="callout callout-danger">
      <strong>🗣️ Their #1 Objection</strong>
      ${s.objection}
    </div>
    <div class="callout callout-success">
      <strong>🏆 The Winning Principal PM Pitch</strong>
      ${s.pitch}
    </div>
    <p style="font-size:0.84rem; color:var(--text-muted); margin-top:8px;"><strong>Co-Owned KPI Hook:</strong> <span class="badge badge-violet">${s.kpiHook}</span></p>
  `;
}

function renderDirectory(filter = "") {
  const tbody = document.getElementById("directory-tbody");
  if (!tbody) return;
  const q = filter.trim().toLowerCase();
  const rows = PROGRAM_DIRECTORY.filter(
    r =>
      !q ||
      r.item.toLowerCase().includes(q) ||
      r.primary.toLowerCase().includes(q) ||
      r.secondary.toLowerCase().includes(q) ||
      r.ask.toLowerCase().includes(q)
  );
  tbody.innerHTML = rows
    .map(
      r => `
      <tr>
        <td><strong>${r.item}</strong></td>
        <td><span class="badge badge-blue">${r.primary}</span></td>
        <td style="font-size:0.82rem; color:var(--text-muted);">${r.secondary}</td>
        <td><span class="badge badge-amber">${r.when}</span></td>
        <td style="font-size:0.84rem;">${r.ask}</td>
      </tr>
    `
    )
    .join("");
}

function initStakeholdersTab() {
  const dirSearch = document.getElementById("directory-search");
  if (dirSearch) {
    dirSearch.addEventListener("input", e => {
      renderDirectory(e.target.value);
      awardXP("use_directory", 25, "Searched Who-to-Call Program Directory");
    });
  }
  renderDirectory();

  const grid = document.getElementById("stakeholder-grid");
  grid.innerHTML = STAKEHOLDERS.map(
    (s, idx) => `
    <div class="stakeholder-card ${idx === 0 ? "active" : ""}" data-id="${s.id}" role="button" tabindex="0">
      <div class="stakeholder-avatar">${s.avatar}</div>
      <div class="stakeholder-role">${s.role}</div>
      <div class="stakeholder-org">${s.org}</div>
    </div>
  `
  ).join("");

  grid.querySelectorAll(".stakeholder-card").forEach(card => {
    card.addEventListener("click", () => {
      renderStakeholderDetail(card.dataset.id);
      awardXP("sim_stakeholders", 30, "Decoded Stakeholder Objections");
    });
  });
  renderStakeholderDetail(STAKEHOLDERS[0].id);
}

/* ==========================================================================
   TAB 6: Crisis Simulator
   ========================================================================== */
function updateCrisisScoreUI() {
  const solved = Object.values(state.crisisChoices).filter(c => c.tier === "best").length;
  document.getElementById("crisis-score-display").textContent = `${solved} / ${CRISIS_SCENARIOS.length} Optimal`;
}

function renderCrisis() {
  const sc = CRISIS_SCENARIOS[currentCrisisIdx];
  const saved = state.crisisChoices[sc.id];

  document.getElementById("crisis-title").textContent = sc.title;
  document.getElementById("crisis-meta").textContent = `Crisis ${currentCrisisIdx + 1} of ${CRISIS_SCENARIOS.length} · ${sc.tag}`;

  let html = `
    <div class="callout callout-warn" style="margin-bottom:16px;">
      <strong>🚨 War-Room Situation</strong>
      ${sc.situation}
    </div>
  `;

  sc.choices.forEach((ch, i) => {
    let cls = "crisis-choice";
    if (saved && saved.index === i) {
      cls += ch.tier === "best" ? " chosen-best" : ch.tier === "mid" ? " chosen-mid" : " chosen-bad";
    }
    html += `<button class="${cls}" data-choice="${i}">${ch.label}</button>`;
  });

  if (saved) {
    const ch = sc.choices[saved.index];
    const calloutCls = ch.tier === "best" ? "callout-success" : ch.tier === "mid" ? "callout-warn" : "callout-danger";
    html += `
      <div class="callout ${calloutCls}" style="margin-top:14px;">
        <strong>${ch.outcome}</strong>
        ${ch.debrief}
      </div>
    `;
  }

  const body = document.getElementById("crisis-body");
  body.innerHTML = html;

  body.querySelectorAll(".crisis-choice").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.dataset.choice, 10);
      const ch = sc.choices[idx];
      state.crisisChoices[sc.id] = { index: idx, tier: ch.tier };
      saveState();
      if (ch.tier === "best") {
        awardXP(`crisis_${sc.id}`, ch.xp, `Aced ${sc.title.split(":")[0]}`);
      } else {
        showToast(`${ch.outcome} — Try finding the Principal PM play!`);
      }
      updateCrisisScoreUI();
      renderCrisis();
    });
  });
  updateCrisisScoreUI();
}

function initCrisisTab() {
  document.getElementById("crisis-prev").addEventListener("click", () => {
    currentCrisisIdx = (currentCrisisIdx - 1 + CRISIS_SCENARIOS.length) % CRISIS_SCENARIOS.length;
    renderCrisis();
  });
  document.getElementById("crisis-next").addEventListener("click", () => {
    currentCrisisIdx = (currentCrisisIdx + 1) % CRISIS_SCENARIOS.length;
    renderCrisis();
  });
  renderCrisis();
}

/* ==========================================================================
   TAB 7: Build vs Open-Weight vs Buy Scorer
   ========================================================================== */
function updateBuildBuyScorer() {
  const moat = parseInt(document.getElementById("pb-moat").value, 10);
  const qps = parseInt(document.getElementById("pb-qps").value, 10);
  const priv = parseInt(document.getElementById("pb-priv").value, 10);
  const speed = parseInt(document.getElementById("pb-speed").value, 10);
  const lang = parseInt(document.getElementById("pb-lang").value, 10);

  document.getElementById("pb-moat-val").textContent = `${moat} / 10`;
  document.getElementById("pb-qps-val").textContent = `${qps} / 10`;
  document.getElementById("pb-priv-val").textContent = `${priv} / 10`;
  document.getElementById("pb-speed-val").textContent = `${speed} / 10`;
  document.getElementById("pb-lang-val").textContent = `${lang} / 10`;

  const buildScore = moat * 1.4 + qps * 1.1 + priv * 1.0 - speed * 0.5;
  const openScore = lang * 1.2 + qps * 0.9 + priv * 1.0 + speed * 0.6 + moat * 0.6;
  const buyScore = speed * 1.5 + lang * 1.3 - qps * 1.0 - priv * 0.9 - moat * 0.5;

  let badge = "Hybrid: Open-Weight + Proprietary Behavioral FM";
  let badgeCls = "badge-blue";
  let title = "Recommended: Hybrid Architecture (Walmart Sweet Spot)";
  let desc =
    "Fine-tune & distill open-weight encoders (e.g., Qwen/Llama/E5 class) for catalog text & query understanding, while pre-training a proprietary Behavioral Sequence Foundation Model on Walmart's unique omnichannel click + store-receipt data.";

  if (buyScore > openScore && buyScore > buildScore) {
    badge = "Buy / Managed API (Offline / Low-QPS Only)";
    badgeCls = "badge-amber";
    title = "Recommended: Commercial API for Fast Offline Enrichment";
    desc =
      "High speed + general language needs with low QPS/privacy pressure favor a commercial API — ideal for offline catalog tagging, attribute extraction, or synthetic eval judging, though rarely viable for 100k+ QPS online ranking.";
  } else if (buildScore > openScore + 4) {
    badge = "Build Proprietary Behavioral FM";
    badgeCls = "badge-violet";
    title = "Recommended: Custom Proprietary Behavioral Foundation Model";
    desc =
      "Extreme proprietary data moat, ultra-low latency at 100k+ QPS, and strict Ads/receipt privacy strongly justify custom pre-training on tokenized user-item-store interaction sequences.";
  }

  const bEl = document.getElementById("pb-rec-badge");
  bEl.className = `badge ${badgeCls}`;
  bEl.textContent = badge;

  document.getElementById("pb-result-box").innerHTML = `
    <div class="callout">
      <strong>${title}</strong>
      ${desc}
    </div>
    <div class="grid-3" style="margin-top:12px;">
      <div class="kpi-tile">
        <div class="kpi-label">Build Custom Score</div>
        <div class="kpi-num" style="color:var(--violet);">${Math.max(0, Math.round(buildScore))}</div>
      </div>
      <div class="kpi-tile">
        <div class="kpi-label">Fine-Tune Open-Weight</div>
        <div class="kpi-num" style="color:var(--spark-blue);">${Math.max(0, Math.round(openScore))}</div>
      </div>
      <div class="kpi-tile">
        <div class="kpi-label">Buy / API Score</div>
        <div class="kpi-num" style="color:var(--amber);">${Math.max(0, Math.round(buyScore))}</div>
      </div>
    </div>
  `;
}

function initPlatformTab() {
  ["pb-moat", "pb-qps", "pb-priv", "pb-speed", "pb-lang"].forEach(id => {
    document.getElementById(id).addEventListener("input", () => {
      updateBuildBuyScorer();
      awardXP("sim_platform", 30, "Evaluated Build vs. Open-Weight vs. Buy");
    });
  });
  updateBuildBuyScorer();
}

/* ==========================================================================
   TAB 8: Executive Tech & Jargon Translator
   ========================================================================== */
function renderJargonCards(filter = "") {
  const grid = document.getElementById("jargon-grid");
  if (!grid) return;
  const q = filter.trim().toLowerCase();
  const items = JARGON_CARDS.filter(
    j =>
      !q ||
      j.term.toLowerCase().includes(q) ||
      j.tag.toLowerCase().includes(q) ||
      j.analogy.toLowerCase().includes(q) ||
      j.whyPmCares.toLowerCase().includes(q) ||
      j.whoToCall.toLowerCase().includes(q)
  );

  grid.innerHTML = items
    .map(
      j => `
      <div class="jargon-card">
        <div class="jargon-head">
          <div class="jargon-name">${j.term}</div>
          <span class="badge badge-blue">${j.tag}</span>
        </div>
        <div class="jargon-analogy">${j.analogy}</div>
        <div class="jargon-meta-row"><strong>💼 Why a PM Cares:</strong> ${j.whyPmCares}</div>
        <div class="jargon-meta-row"><strong>📞 Who to Talk To:</strong> <span class="badge badge-violet">${j.whoToCall}</span></div>
        <div class="jargon-ask"><strong>🎤 Smart Question to Ask in the Meeting:</strong><br/>${j.ask}</div>
      </div>
    `
    )
    .join("");
}

function initTranslatorTab() {
  const narrations = {
    all: "<strong>💡 The Big Idea in 1 Sentence:</strong> We borrow shopper behavior <em>only during training</em> to teach the catalog encoder which items belong together, then throw the behavior tower away — so at serving time, any brand-new SKU gets a behavior-smart 3-part ID using <strong>only</strong> its title and image!",
    "1": "<strong>1️⃣ Stage 1 — Offline Alignment (Training Only):</strong> Two towers run side-by-side offline. The frozen Behavior Teacher already knows shoppers buy Tortilla Chips with Salsa. A 'magnetic pull' loss bends the Content Encoder so its catalog-only map puts Chips and Salsa next to each other. Once training finishes, we delete the Behavior Teacher!",
    "2": "<strong>2️⃣ Stage 2 — 3-Part Postal Code (RQ-VAE):</strong> Now we feed ONLY the trained Content Encoder's output into a 3-level postal code generator: Broad Aisle (14) → Occasion Cluster (88) → Specific Niche (07). Zero live clicks or engagement metrics touch this step, so IDs stay rock-solid and never drift.",
    "3": "<strong>3️⃣ Stage 3 — Day-0 Cold Start (Production):</strong> A brand-new SKU arrives with 0 clicks and 0 orders. It passes through the frozen Content Encoder + RQ-VAE in milliseconds and gets [14, 88, 07] instantly — automatically surfacing to Salsa shoppers on Day 0 with zero feedback-loop risk!"
  };

  const stepBar = document.getElementById("semid-step-bar");
  if (stepBar) {
    stepBar.querySelectorAll(".arch-step-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const stage = btn.dataset.stage;
        stepBar.querySelectorAll(".arch-step-btn").forEach(b => b.classList.toggle("active", b === btn));
        ["1", "2", "3"].forEach(s => {
          const g = document.getElementById(`svg-stage-${s}`);
          if (g) g.classList.toggle("dimmed", stage !== "all" && stage !== s);
        });
        const box = document.getElementById("semid-narration");
        if (box) box.innerHTML = narrations[stage] || narrations.all;
        awardXP("explore_semid_arch", 30, "Mastered Aligned Semantic ID Architecture");
      });
    });
  }

  const search = document.getElementById("jargon-search");
  if (search) {
    search.addEventListener("input", e => {
      renderJargonCards(e.target.value);
      awardXP("use_translator", 30, "Used Executive Tech Translator");
    });
  }
  renderJargonCards();
}

/* ==========================================================================
   TAB 9: Rapid-Fire Mock Interview & Panel Questions
   ========================================================================== */
function updateQuizScoreUI() {
  const answered = Object.keys(state.quizAnswers).length;
  const correct = Object.entries(state.quizAnswers).filter(
    ([idx, ans]) => INTERVIEW_QUIZ[Number(idx)]?.correct === ans
  ).length;
  document.getElementById("quiz-score-display").textContent = `${correct} / ${INTERVIEW_QUIZ.length} Correct (${answered} done)`;
}

function renderQuiz() {
  const item = INTERVIEW_QUIZ[currentQuizIdx];
  const picked = state.quizAnswers[currentQuizIdx];

  document.getElementById("quiz-counter").textContent = `Question ${currentQuizIdx + 1} of ${INTERVIEW_QUIZ.length}`;

  let html = `<p style="font-weight:700; font-size:0.98rem; margin-bottom:14px;">${item.q}</p>`;
  item.options.forEach((opt, i) => {
    let cls = "quiz-option";
    if (picked !== undefined) {
      if (i === item.correct) cls += " correct";
      else if (i === picked) cls += " wrong";
    }
    html += `<button class="${cls}" data-opt="${i}" ${picked !== undefined ? "disabled" : ""}>${opt}</button>`;
  });

  if (picked !== undefined) {
    const isRight = picked === item.correct;
    html += `
      <div class="callout ${isRight ? "callout-success" : "callout-warn"}" style="margin-top:12px;">
        <strong>${isRight ? "✅ Spot-On Principal PM Instinct!" : "💡 Principal PM Calibration:"}</strong>
        ${item.explanation}
      </div>
    `;
  }

  const container = document.getElementById("quiz-container");
  container.innerHTML = html;

  container.querySelectorAll(".quiz-option").forEach(btn => {
    btn.addEventListener("click", () => {
      const optIdx = parseInt(btn.dataset.opt, 10);
      state.quizAnswers[currentQuizIdx] = optIdx;
      saveState();
      if (optIdx === item.correct) {
        awardXP(`quiz_${currentQuizIdx}`, 40, `Nailed Interview Q${currentQuizIdx + 1}`);
      } else {
        showToast("Good practice — read the Principal calibration note!");
      }
      updateQuizScoreUI();
      renderQuiz();
    });
  });
  updateQuizScoreUI();
}

function renderPanelQuestions(filter = "") {
  const q = filter.trim().toLowerCase();
  const filtered = PANEL_QUESTIONS.filter(
    item =>
      !q ||
      item.persona.toLowerCase().includes(q) ||
      item.tags.toLowerCase().includes(q) ||
      item.q.toLowerCase().includes(q)
  );
  document.getElementById("panel-questions-grid").innerHTML = filtered
    .map(
      item => `
      <div class="kpi-tile">
        <div class="kpi-label" style="color:var(--spark-blue);">${item.persona}</div>
        <div style="font-size:0.88rem; margin-top:6px; font-weight:600;">"${item.q}"</div>
      </div>
    `
    )
    .join("");
}

function initInterviewTab() {
  document.getElementById("quiz-prev").addEventListener("click", () => {
    currentQuizIdx = (currentQuizIdx - 1 + INTERVIEW_QUIZ.length) % INTERVIEW_QUIZ.length;
    renderQuiz();
  });
  document.getElementById("quiz-next").addEventListener("click", () => {
    currentQuizIdx = (currentQuizIdx + 1) % INTERVIEW_QUIZ.length;
    renderQuiz();
  });
  document.getElementById("panel-q-search").addEventListener("input", e => {
    renderPanelQuestions(e.target.value);
  });
  renderQuiz();
  renderPanelQuestions();
}

/* ==========================================================================
   Floating One-Tap Voice Feedback Widget (Oracle OCI Backend)
   ========================================================================== */
const FEEDBACK_ENDPOINT = "https://cancer-use-canyon-stayed.trycloudflare.com/api/feedback";

function initVoiceFeedback() {
  const openBtn = document.getElementById("vf-open-btn");
  const backdrop = document.getElementById("vf-backdrop");
  const closeBtn = document.getElementById("vf-close-btn");
  const micBtn = document.getElementById("vf-mic-btn");
  const textEl = document.getElementById("vf-text");
  const sendBtn = document.getElementById("vf-send-btn");
  const statusEl = document.getElementById("vf-status");
  const contextEl = document.getElementById("vf-context-label");
  const previewEl = document.getElementById("vf-audio-preview");
  if (!openBtn || !backdrop) return;

  let selectedTag = "Simplify This";
  let speechLang = "en-US";
  let isRecording = false;
  let mediaRecorder = null;
  let audioChunks = [];
  let recordedBlob = null;
  let recordedMime = "audio/webm";
  let recognition = null;
  let recStartMs = 0;
  let recTimer = null;
  let baseTextBeforeRec = "";

  function getActiveTabLabel() {
    const activeBtn = document.querySelector(".tab-btn.active");
    return activeBtn ? activeBtn.textContent.trim().replace(/\s+/g, " ") : state.activeTab;
  }

  function openModal() {
    contextEl.textContent = `About: ${getActiveTabLabel()}`;
    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    if (isRecording) stopRecording();
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
  }

  openBtn.addEventListener("click", openModal);
  closeBtn.addEventListener("click", closeModal);
  backdrop.addEventListener("click", e => {
    if (e.target === backdrop) closeModal();
  });

  // Tag chips
  document.querySelectorAll(".vf-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".vf-chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      selectedTag = chip.dataset.tag;
    });
  });

  // Language toggle
  document.querySelectorAll(".vf-lang-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".vf-lang-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      speechLang = btn.dataset.lang;
    });
  });

  let stopResolve = null;

  function stopRecording() {
    isRecording = false;
    clearInterval(recTimer);
    micBtn.classList.remove("recording");
    micBtn.innerHTML = "<span>🎙️ Tap to Speak Again</span>";
    if (recognition) {
      try { recognition.stop(); } catch {}
      recognition = null;
    }
    if (mediaRecorder && mediaRecorder.state !== "inactive") {
      return new Promise(resolve => {
        stopResolve = resolve;
        try {
          mediaRecorder.stop();
        } catch {
          stopResolve = null;
          resolve();
        }
      });
    }
    statusEl.textContent = "Ready to send!";
    return Promise.resolve();
  }

  async function startRecording() {
    recordedBlob = null;
    audioChunks = [];
    previewEl.style.display = "none";
    previewEl.innerHTML = "";
    baseTextBeforeRec = textEl.value.trim();

    let micOk = false;
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const preferredTypes = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg"];
        const mimeType = preferredTypes.find(t => MediaRecorder.isTypeSupported(t)) || "";
        recordedMime = mimeType || "audio/webm";
        mediaRecorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);

        mediaRecorder.ondataavailable = ev => {
          if (ev.data && ev.data.size > 0) audioChunks.push(ev.data);
        };
        mediaRecorder.onstop = () => {
          stream.getTracks().forEach(t => t.stop());
          if (audioChunks.length > 0) {
            recordedBlob = new Blob(audioChunks, { type: recordedMime });
            const url = URL.createObjectURL(recordedBlob);
            previewEl.innerHTML = `<audio controls src="${url}" style="width:100%; height:36px;"></audio>`;
            previewEl.style.display = "block";
            statusEl.textContent = "✅ Voice clip recorded — ready to send!";
          }
          if (stopResolve) {
            const fn = stopResolve;
            stopResolve = null;
            fn();
          }
        };
        mediaRecorder.start(500);
        micOk = true;
      } catch (err) {
        statusEl.textContent = `Mic blocked (${err.name || "permission"}) — open in Chrome/Safari or type below.`;
      }
    }

    // Start live Speech-to-Text slightly after MediaRecorder to avoid macOS/iOS mic contention
    let srOk = false;
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SR) {
      try {
        recognition = new SR();
        recognition.lang = speechLang;
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.onresult = event => {
          let finalStr = "";
          let interimStr = "";
          for (let i = 0; i < event.results.length; i++) {
            const res = event.results[i];
            if (res.isFinal) finalStr += res[0].transcript;
            else interimStr += res[0].transcript;
          }
          const combined = [baseTextBeforeRec, (finalStr + interimStr).trim()].filter(Boolean).join(" ");
          textEl.value = combined;
        };
        recognition.onerror = ev => {
          if (micOk) {
            statusEl.textContent = "Recording audio clip (live text unavailable in this browser — audio will still be saved!).";
          } else {
            statusEl.textContent = `Voice unavailable (${ev.error}) — open in Chrome/Safari or type your note below.`;
          }
        };
        setTimeout(() => {
          if (isRecording && recognition) {
            try { recognition.start(); } catch {}
          }
        }, micOk ? 180 : 0);
        srOk = true;
      } catch {}
    }

    if (!micOk && !srOk) {
      statusEl.textContent = "Mic not supported in this window — open in Chrome/Safari or type below.";
      return;
    }

    isRecording = true;
    recStartMs = Date.now();
    micBtn.classList.add("recording");
    statusEl.textContent = micOk ? "🔴 Listening & recording audio... tap again to stop." : "🔴 Listening (speech-to-text)... tap again to stop.";
    const updateTimer = () => {
      const sec = Math.floor((Date.now() - recStartMs) / 1000);
      const m = Math.floor(sec / 60);
      const s = String(sec % 60).padStart(2, "0");
      micBtn.innerHTML = `<span>⏹️ Stop Recording (${m}:${s})</span>`;
    };
    updateTimer();
    recTimer = setInterval(updateTimer, 500);
  }

  micBtn.addEventListener("click", () => {
    if (isRecording) stopRecording();
    else startRecording();
  });

  function blobToBase64(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  sendBtn.addEventListener("click", async () => {
    if (isRecording) {
      await stopRecording();
    }

    const transcript = textEl.value.trim();
    if (!transcript && !recordedBlob) {
      statusEl.textContent = "Please speak or type a quick note first.";
      return;
    }

    sendBtn.disabled = true;
    statusEl.textContent = "Sending...";

    try {
      let audio_b64 = "";
      if (recordedBlob) {
        audio_b64 = await blobToBase64(recordedBlob);
      }
      const duration_sec = recStartMs ? Math.max(1, Math.round((Date.now() - recStartMs) / 1000)) : null;

      const resp = await fetch(FEEDBACK_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          transcript,
          audio_b64,
          audio_mime: recordedMime,
          tab: getActiveTabLabel(),
          tag: selectedTag,
          duration_sec
        })
      });

      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);

      textEl.value = "";
      recordedBlob = null;
      previewEl.style.display = "none";
      previewEl.innerHTML = "";
      statusEl.textContent = "✅ Sent! Thank you.";
      awardXP("sent_voice_feedback", 25, "Submitted Voice Feedback");
      setTimeout(() => {
        statusEl.textContent = "Ready";
        closeModal();
      }, 1100);
    } catch (err) {
      statusEl.textContent = "⚠️ Could not reach server — please try again.";
    } finally {
      sendBtn.disabled = false;
    }
  });
}

/* ==========================================================================
   Wikipedia-Style Instant Hover Definitions
   ========================================================================== */
function initGlossaryHover() {
  if (typeof GLOSSARY_TERMS === "undefined" || !GLOSSARY_TERMS.length) return;

  const lookup = new Map();
  GLOSSARY_TERMS.forEach(item => lookup.set(item.term.toLowerCase(), item));

  // Longest terms first so multi-word phrases match before single words
  const escaped = GLOSSARY_TERMS
    .map(i => i.term)
    .sort((a, b) => b.length - a.length)
    .map(t => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const termRegex = new RegExp(`\\b(${escaped.join("|")})\\b`, "gi");
  const testRegex = new RegExp(`\\b(${escaped.join("|")})\\b`, "i");

  const SKIP_TAGS = new Set([
    "SCRIPT", "STYLE", "INPUT", "TEXTAREA", "SELECT", "OPTION",
    "BUTTON", "CODE", "PRE", "SVG", "AUDIO", "CANVAS"
  ]);

  // Create single shared floating popover
  const pop = document.createElement("div");
  pop.className = "gloss-popover";
  pop.setAttribute("role", "tooltip");
  document.body.appendChild(pop);

  function showPopover(target) {
    const item = lookup.get((target.dataset.term || "").toLowerCase());
    if (!item) return;
    pop.innerHTML = `
      <div class="gloss-pop-head">
        <span class="gloss-pop-title">${item.term}</span>
        <span class="gloss-pop-cat">${item.cat}</span>
      </div>
      <div>${item.def}</div>
    `;
    pop.classList.add("visible");

    const rect = target.getBoundingClientRect();
    const popW = pop.offsetWidth || 310;
    const popH = pop.offsetHeight || 90;

    let left = rect.left + rect.width / 2 - popW / 2;
    left = Math.max(12, Math.min(window.innerWidth - popW - 12, left));

    let top = rect.top - popH - 10;
    if (top < 12) {
      top = rect.bottom + 10;
    }
    pop.style.left = `${left}px`;
    pop.style.top = `${top}px`;
  }

  function hidePopover() {
    pop.classList.remove("visible");
  }

  function annotateNode(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const p = node.parentElement;
        if (!p || SKIP_TAGS.has(p.tagName) || p.closest(".gloss-term, .gloss-popover, svg, button")) {
          return NodeFilter.FILTER_REJECT;
        }
        return testRegex.test(node.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });

    const nodes = [];
    let n;
    while ((n = walker.nextNode())) {
      termRegex.lastIndex = 0;
      nodes.push(n);
    }

    nodes.forEach(textNode => {
      const text = textNode.nodeValue;
      termRegex.lastIndex = 0;
      const frag = document.createDocumentFragment();
      let lastIdx = 0;
      let match;
      while ((match = termRegex.exec(text)) !== null) {
        if (match.index > lastIdx) {
          frag.appendChild(document.createTextNode(text.slice(lastIdx, match.index)));
        }
        const span = document.createElement("span");
        span.className = "gloss-term";
        span.tabIndex = 0;
        span.dataset.term = match[0].toLowerCase();
        span.textContent = match[0];
        frag.appendChild(span);
        lastIdx = match.index + match[0].length;
      }
      if (lastIdx < text.length) {
        frag.appendChild(document.createTextNode(text.slice(lastIdx)));
      }
      if (textNode.parentNode) {
        textNode.parentNode.replaceChild(frag, textNode);
      }
    });
  }

  const mainEl = document.querySelector("main");
  if (!mainEl) return;

  annotateNode(mainEl);

  // Re-annotate dynamically rendered cards/simulators safely
  let mutTimer = null;
  const observer = new MutationObserver(() => {
    clearTimeout(mutTimer);
    mutTimer = setTimeout(() => {
      observer.disconnect();
      annotateNode(mainEl);
      observer.observe(mainEl, { childList: true, subtree: true });
    }, 80);
  });
  observer.observe(mainEl, { childList: true, subtree: true });

  // Delegated hover & keyboard focus events
  document.addEventListener("mouseover", e => {
    const t = e.target.closest && e.target.closest(".gloss-term");
    if (t) showPopover(t);
  });
  document.addEventListener("mouseout", e => {
    const t = e.target.closest && e.target.closest(".gloss-term");
    if (t) hidePopover();
  });
  document.addEventListener("focusin", e => {
    const t = e.target.closest && e.target.closest(".gloss-term");
    if (t) showPopover(t);
  });
  document.addEventListener("focusout", e => {
    const t = e.target.closest && e.target.closest(".gloss-term");
    if (t) hidePopover();
  });
  window.addEventListener("scroll", hidePopover, { passive: true });
}

/* ==========================================================================
   Bootstrap
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initHeaderControls();
  renderAllDrawers();
  initSchedulingTab();
  initLOETab();
  initAlignmentTab();
  initROITab();
  initStakeholdersTab();
  initCrisisTab();
  initPlatformTab();
  initTranslatorTab();
  initInterviewTab();
  initTabs();
  initVoiceFeedback();
  initGlossaryHover();
  updateHUD();
});
