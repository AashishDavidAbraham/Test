/* SAC Learn GCEST103 Engineering Mechanics Core Engine */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const PKEY = "em-guide-progress-v1";
const MOD_TITLES = {
  "1": "Module 1: Statics & Beams",
  "2": "Module 2: Friction, Centroids & MOI",
  "3": "Module 3: Rectilinear & Connected Dynamics",
  "4": "Module 4: Curvilinear, Projectiles & Rotation"
};

function loadProg() {
  try { return JSON.parse(localStorage.getItem(PKEY) || '{"done":[],"quiz":{}}'); }
  catch { return { done: [], quiz: {} }; }
}
function saveProg(p) {
  try { localStorage.setItem(PKEY, JSON.stringify(p)); } catch {}
}

function topics() {
  return $$(".topic").filter(t => t.dataset.mod && t.dataset.mod !== "0");
}

/* ---------- Player (Step-by-step + Animation + Challenge Mode) ---------- */
function makePlayer(host, render, onBeforeAction) {
  host.innerHTML = "";
  const stage = document.createElement("div"); stage.className = "stage";
  const cap = document.createElement("div"); cap.className = "cap";
  const ctrl = document.createElement("div"); ctrl.className = "ctrl";

  const bFirst = mkBtn("⏮", "First step");
  const bPrev = mkBtn("◀ Back", "Previous step");
  const bNext = mkBtn("Next ▶", "Next step");
  const bLast = mkBtn("⏭", "Last step");
  const bPlay = mkBtn("▶ Play", "Animate / Play steps");
  bPlay.classList.add("pri");
  const rng = document.createElement("input");
  rng.type = "range"; rng.min = 0; rng.max = 0; rng.value = 0;
  const cnt = document.createElement("span"); cnt.className = "cnt";
  const bChal = mkBtn("Challenge", "Hide solution until you predict it");
  bChal.innerHTML = `<svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' style='vertical-align:-2px;margin-right:4px'><path d='M9 18h6'/><path d='M10 22h4'/><path d='M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2v.3h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z'/></svg>Challenge`;
  bChal.classList.add("btn-challenge");

  ctrl.append(bFirst, bPrev, bNext, bLast, bPlay, rng, cnt, bChal);
  host.append(stage, cap, ctrl);

  let frames = [], idx = 0, timer = null, challengeOn = false, revealed = false;

  function mkBtn(txt, title) {
    const b = document.createElement("button");
    b.type = "button"; b.className = "btn"; b.textContent = txt; b.title = title;
    return b;
  }
  function stopPlay() {
    if (timer) { clearInterval(timer); timer = null; }
    bPlay.textContent = "▶ Play";
  }
  function paint() {
    if (!frames.length) return;
    idx = Math.max(0, Math.min(idx, frames.length - 1));
    rng.max = Math.max(0, frames.length - 1);
    rng.value = idx;
    cnt.textContent = `Step ${idx + 1} / ${frames.length}`;
    bFirst.disabled = bPrev.disabled = idx === 0;
    bNext.disabled = bLast.disabled = idx === frames.length - 1;
    const f = frames[idx];
    render(f, idx, frames, stage);
    if (challengeOn && !revealed && f.challenge) {
      cap.innerHTML = `<div class="cap-challenge"><span><strong>Challenge:</strong> ${f.challenge}</span><button type="button" class="btn pri reveal-step-btn">Reveal Answer</button></div>`;
      cap.querySelector(".reveal-step-btn").onclick = () => { revealed = true; paint(); };
    } else {
      cap.innerHTML = f.cap || "";
    }
  }
  function go(n) {
    stopPlay();
    revealed = false;
    idx = n;
    paint();
  }
  bFirst.onclick = () => { if (!onBeforeAction || onBeforeAction()) go(0); };
  bPrev.onclick = () => { if (!onBeforeAction || onBeforeAction()) go(idx - 1); };
  bNext.onclick = () => { if (!onBeforeAction || onBeforeAction()) go(idx + 1); };
  bLast.onclick = () => { if (!onBeforeAction || onBeforeAction()) go(frames.length - 1); };
  rng.oninput = () => { stopPlay(); revealed = false; idx = +rng.value; paint(); };
  bChal.onclick = () => {
    challengeOn = !challengeOn;
    revealed = false;
    bChal.classList.toggle("on", challengeOn);
    paint();
  };
  bPlay.onclick = () => {
    if (timer) { stopPlay(); return; }
    if (idx >= frames.length - 1) idx = 0;
    bPlay.textContent = "⏸ Pause";
    timer = setInterval(() => {
      if (idx >= frames.length - 1) { stopPlay(); return; }
      revealed = false;
      idx++;
      paint();
    }, 1150);
  };

  return {
    set(newFrames, startIdx = 0) {
      stopPlay();
      frames = newFrames || [];
      revealed = false;
      idx = Math.max(0, Math.min(startIdx, frames.length - 1));
      paint();
    },
    stop: stopPlay
  };
}

/* ---------- Bench Registry ---------- */
const BENCHES = {};
function bench(id, spec) { BENCHES[id] = spec; }

function initWidget(el) {
  if (el.dataset.inited) return;
  el.dataset.inited = "1";
  const id = el.dataset.bench;
  const spec = BENCHES[id];
  if (!spec) return;

  const top = $(".bench-top", el);
  if (top && !$(".bench-focus-btn", top)) {
    const fb = document.createElement("button");
    const focusIco = `<svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round' style='vertical-align:-1px;margin-right:4px'><polyline points='15 3 21 3 21 9'/><polyline points='9 21 3 21 3 15'/><line x1='21' y1='3' x2='14' y2='10'/><line x1='3' y1='21' x2='10' y2='14'/></svg>`;
    fb.type = "button"; fb.className = "bench-focus-btn"; fb.innerHTML = focusIco + "Focus";
    fb.onclick = () => {
      const on = el.classList.toggle("focus-mode");
      fb.innerHTML = on ? "✕ Exit Focus" : (focusIco + "Focus");
    };
    top.appendChild(fb);
  }
  if (spec.init) spec.init(el);
}

/* ---------- Reusable Physics Bench Factory (Numeric Inputs + Canvas + Stepper) ---------- */
function createPhysicsBench(id, cfg) {
  bench(id, {
    init(el) {
      const inputsEl = $(".inputs", el);
      const chipsEl = $(".chips", el);
      const playerHost = $(".player", el);
      const state = {};
      cfg.params.forEach(p => { state[p.k] = p.val; });

      // Build numeric input fields with - / + steppers (NO sliders)
      if (inputsEl) {
        inputsEl.innerHTML = "";
        if (cfg.subcases && cfg.subcases.length) {
          const wrap = document.createElement("label");
          wrap.className = "num-field";
          wrap.innerHTML = `<span>Scenario</span>`;
          const sel = document.createElement("select");
          cfg.subcases.forEach((sc, i) => {
            const o = document.createElement("option");
            o.value = sc.id; o.textContent = sc.label;
            if (i === 0) o.selected = true;
            sel.appendChild(o);
          });
          state.subcase = cfg.subcases[0].id;
          sel.onchange = () => { state.subcase = sel.value; rebuild(); };
          wrap.appendChild(sel);
          inputsEl.appendChild(wrap);
        }
        cfg.params.forEach(p => {
          const field = document.createElement("div");
          field.className = "num-field";
          field.innerHTML = `<span>${p.l}</span>`;
          const ctrl = document.createElement("div");
          ctrl.className = "num-ctrl";
          const bMinus = document.createElement("button");
          bMinus.type = "button"; bMinus.className = "num-step"; bMinus.textContent = "−";
          const inp = document.createElement("input");
          inp.type = "number"; inp.min = p.min; inp.max = p.max; inp.step = p.step; inp.value = p.val;
          inp.dataset.key = p.k;
          const bPlus = document.createElement("button");
          bPlus.type = "button"; bPlus.className = "num-step"; bPlus.textContent = "+";

          const applyVal = (v) => {
            let num = parseFloat(v);
            if (isNaN(num)) return;
            num = Math.max(p.min, Math.min(p.max, Math.round(num * 1000) / 1000));
            state[p.k] = num;
            inp.value = num;
            rebuild();
          };
          bMinus.onclick = () => applyVal((state[p.k] || 0) - p.step);
          bPlus.onclick = () => applyVal((state[p.k] || 0) + p.step);
          inp.oninput = () => applyVal(inp.value);

          ctrl.append(bMinus, inp, bPlus);
          field.appendChild(ctrl);
          inputsEl.appendChild(field);
        });
      }

      if (chipsEl) {
        chipsEl.addEventListener("click", e => {
          const chip = e.target.closest(".chip[data-fill]");
          if (!chip) return;
          try {
            const vals = JSON.parse(chip.dataset.fill);
            Object.entries(vals).forEach(([k, v]) => {
              state[k] = v;
              const inp = inputsEl?.querySelector(`input[data-key="${k}"]`);
              if (inp) inp.value = v;
              const sel = inputsEl?.querySelector("select");
              if (k === "subcase" && sel) sel.value = v;
            });
            rebuild();
          } catch {}
        });
      }

      let rafId = null;
      let animT = 0;

      const player = makePlayer(playerHost, (frame, fIdx, allFrames, stage) => {
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
        stage.innerHTML = "";
        const wrap = document.createElement("div");
        wrap.className = "lab-canvas-wrap";
        const cvs = document.createElement("canvas");
        cvs.width = 860; cvs.height = 360;
        wrap.appendChild(cvs);
        stage.appendChild(wrap);

        const roDiv = document.createElement("div");
        roDiv.className = "lab-readouts";
        (frame.readouts || []).forEach(r => {
          const pill = document.createElement("div");
          pill.className = "lab-ro-pill";
          pill.innerHTML = `<span>${r.k}:</span><b>${r.v}</b>`;
          roDiv.appendChild(pill);
        });
        stage.appendChild(roDiv);

        const ctx = cvs.getContext("2d");
        const drawLoop = () => {
          animT += 0.016;
          ctx.clearRect(0, 0, cvs.width, cvs.height);
          // Grid backdrop
          ctx.strokeStyle = "rgba(148,163,184,0.09)";
          ctx.lineWidth = 1;
          for (let gx = 40; gx < cvs.width; gx += 40) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, cvs.height); ctx.stroke(); }
          for (let gy = 40; gy < cvs.height; gy += 40) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(cvs.width, gy); ctx.stroke(); }
          cfg.draw(ctx, cvs.width, cvs.height, state, frame, animT);
          if (el.closest(".topic.show")) rafId = requestAnimationFrame(drawLoop);
        };
        drawLoop();
      });

      function rebuild() {
        const frames = cfg.frames(state);
        player.set(frames, 0);
      }
      rebuild();
    }
  });
}

/* ---------- Canvas Vector / Arrow Helper ---------- */
function drawVec(ctx, x1, y1, x2, y2, color, label, lw = 3) {
  const dx = x2 - x1, dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 2) return;
  const ang = Math.atan2(dy, dx);
  ctx.save();
  ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = lw;
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - 11 * Math.cos(ang - 0.36), y2 - 11 * Math.sin(ang - 0.36));
  ctx.lineTo(x2 - 11 * Math.cos(ang + 0.36), y2 - 11 * Math.sin(ang + 0.36));
  ctx.closePath(); ctx.fill();
  if (label) {
    ctx.font = "700 13px 'JetBrains Mono', monospace";
    ctx.fillText(label, x2 + 8 * Math.cos(ang), y2 + 8 * Math.sin(ang) - 4);
  }
  ctx.restore();
}

/* ---------- Slide Decks (PowerPoint-style) ---------- */
function wireSlideDecks() {
  $$(".slide-deck").forEach(deck => {
    const slides = $$(".sd-slide", deck);
    if (!slides.length) return;
    let idx = 0;
    const prevBtn = $(".sd-prev", deck);
    const nextBtn = $(".sd-next", deck);
    const cnt = $(".sd-cnt", deck);
    const dotsEl = $(".sd-dots", deck);
    if (dotsEl) {
      dotsEl.innerHTML = slides.map((_, i) => `<button type="button" class="sd-dot${i === 0 ? " on" : ""}" aria-label="Slide ${i + 1}"></button>`).join("");
      $$(".sd-dot", dotsEl).forEach((d, i) => d.onclick = () => show(i));
    }
    function show(n) {
      idx = (n + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle("on", i === idx));
      $$(".sd-dot", deck).forEach((d, i) => d.classList.toggle("on", i === idx));
      if (cnt) cnt.textContent = `Slide ${idx + 1} / ${slides.length}`;
      if (prevBtn) prevBtn.disabled = idx === 0;
      if (nextBtn) nextBtn.disabled = idx === slides.length - 1;
    }
    if (prevBtn) prevBtn.onclick = () => show(idx - 1);
    if (nextBtn) nextBtn.onclick = () => show(idx + 1);
    show(0);
  });
}

/* ---------- Block Diagrams ---------- */
function wireBlockDiagrams() {
  document.addEventListener("click", e => {
    const node = e.target.closest(".bd-node");
    if (!node) return;
    const wrap = node.closest(".bd-wrap");
    if (!wrap) return;
    $$(".bd-node", wrap).forEach(n => n.classList.remove("on"));
    node.classList.add("on");
    const detail = $(".bd-detail", wrap);
    if (detail && node.dataset.detail) detail.innerHTML = node.dataset.detail;
  });
}

/* ---------- Navigation, Progress, Routing ---------- */
function buildNav() {
  const acc = $("#rail-accordion");
  const homeMods = $("#home-mods");
  if (!acc || !homeMods) return;

  const grouped = { "1": [], "2": [], "3": [], "4": [] };
  topics().forEach(t => {
    const m = t.dataset.mod;
    if (grouped[m]) grouped[m].push(t);
  });

  acc.innerHTML = "";
  homeMods.innerHTML = "";

  const MOD_DESC = {
    "1": "Force resolution, Varignon moments, 3D vectors, Lami equilibrium & beam reactions",
    "2": "Coulomb & ladder friction, composite centroids, area & mass moments of inertia",
    "3": "Rectilinear kinematics, Newton's 2nd law, D'Alembert lifts & pulley systems",
    "4": "Curvilinear n-t motion, banking, projectile varieties & rigid-body rotation"
  };
  const SUB_ICO = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`;

  Object.entries(grouped).forEach(([m, list]) => {
    const grp = document.createElement("div");
    grp.className = "rail-mod-group open";
    grp.dataset.mod = m;
    grp.innerHTML = `
      <button type="button" class="rail-mod-header">
        <span class="rail-mod-chevron">▶</span>
        <span class="rail-mod-num">M${m}</span>
        <span class="rail-mod-title">${MOD_TITLES[m].replace(/^Module \d+: /, "")}</span>
        <span class="rail-mod-prog" data-mprog="${m}">0/${list.length}</span>
      </button>
      <ul class="rail-mod-topics">
        ${list.map(t => `<li><a href="#${t.id}" data-topic="${t.id}"><span class="tick" data-tick="${t.id}"></span><span>${t.dataset.title || $("h1", t)?.textContent || t.id}</span></a></li>`).join("")}
      </ul>`;
    grp.querySelector(".rail-mod-header").onclick = () => grp.classList.toggle("open");
    acc.appendChild(grp);

    const card = document.createElement("div");
    card.className = "mod-card";
    card.innerHTML = `
      <div class="mod-card-head">
        <div class="mod-num-badge">${m}</div>
        <div>
          <span class="eyebrow">Module ${m} · ${list.length} Topics</span>
          <h3>${MOD_TITLES[m].replace(/^Module \d+: /, "")}</h3>
          <p class="mod-desc">${MOD_DESC[m] || ""}</p>
        </div>
      </div>
      <div class="mod-sub-list">
        ${list.map(t => `
          <a class="mod-sub-row" href="#${t.id}">
            <span class="mod-sub-ico">${SUB_ICO}</span>
            <span class="mod-sub-meta">
              <b>${t.dataset.title || $("h1", t)?.textContent}</b>
              <small>Notes · Block Diagram · Interactive Lab · MCQ</small>
            </span>
            <span class="mod-sub-arrow">→</span>
          </a>`).join("")}
      </div>
      <div class="mod-card-foot">
        <div class="mod-prog-wrap">
          <div class="mod-prog-track"><i data-mprogbar="${m}" style="width:0%"></i></div>
          <span class="mod-prog-txt" data-mprog="${m}">0/${list.length}</span>
        </div>
        <a class="btn" href="#${list[0]?.id || "home"}">Slides</a>
      </div>`;
    homeMods.appendChild(card);
  });

  // Topic footers
  const all = topics();
  all.forEach((t, i) => {
    if ($(".topic-foot", t)) return;
    const prev = all[i - 1], next = all[i + 1];
    const foot = document.createElement("div");
    foot.className = "topic-foot";
    foot.innerHTML = `
      ${prev ? `<a class="btn" href="#${prev.id}">← ${prev.dataset.title || "Previous"}</a>` : `<a class="btn" href="#home">← Overview</a>`}
      <button type="button" class="btn done-btn" data-done-btn="${t.id}">Mark Completed</button>
      <span class="sp"></span>
      ${next ? `<a class="btn pri" href="#${next.id}">${next.dataset.title || "Next"} →</a>` : `<a class="btn pri" href="#pyq-bank">Solved PYQs →</a>`}`;
    t.appendChild(foot);
  });

  document.addEventListener("click", e => {
    const btn = e.target.closest(".done-btn");
    if (!btn) return;
    const id = btn.dataset.doneBtn;
    const p = loadProg();
    const ix = p.done.indexOf(id);
    if (ix >= 0) p.done.splice(ix, 1); else p.done.push(id);
    saveProg(p);
    paintProgress();
  });
}

function paintProgress() {
  const p = loadProg();
  const all = topics();
  const doneSet = new Set(p.done);
  $$("[data-tick]").forEach(el => el.classList.toggle("done", doneSet.has(el.dataset.tick)));
  $$("[data-done-btn]").forEach(btn => {
    const on = doneSet.has(btn.dataset.doneBtn);
    btn.classList.toggle("isdone", on);
    btn.textContent = on ? "✓ Completed" : "Mark Completed";
  });
  const count = all.filter(t => doneSet.has(t.id)).length;
  const pct = all.length ? Math.round((count / all.length) * 100) : 0;
  const fill = $("#prog-bar-fill");
  const txt = $("#prog-text");
  if (fill) fill.style.width = pct + "%";
  if (txt) txt.textContent = `${count} / ${all.length} topics completed (${pct}%)`;

  ["1", "2", "3", "4"].forEach(m => {
    const mTopics = all.filter(t => t.dataset.mod === m);
    const mDone = mTopics.filter(t => doneSet.has(t.id)).length;
    const mpct = mTopics.length ? Math.round((mDone / mTopics.length) * 100) : 0;
    $$(`[data-mprog="${m}"]`).forEach(el => el.textContent = `${mDone}/${mTopics.length}`);
    $$(`[data-mprogbar="${m}"]`).forEach(el => el.style.width = mpct + "%");
  });
}

function route() {
  let hash = (location.hash || "").replace(/^#/, "").trim();
  const validEl = hash ? document.getElementById(hash) : null;
  const target = (validEl && (validEl.id === "home" || validEl.classList.contains("topic"))) ? validEl : $("#home");
  if (!target) return;

  $$(".home, .topic").forEach(s => s.classList.remove("show"));
  $$(".rail-mod-topics a, .nav-link, .rail-action-item").forEach(a => a.classList.remove("on"));

  target.classList.add("show");
  const activeId = target.id;

  $$(`a[href="#${activeId}"]`).forEach(a => a.classList.add("on"));
  const activeRailLink = $(`.rail-mod-topics a[href="#${activeId}"]`);
  if (activeRailLink) {
    activeRailLink.closest(".rail-mod-group")?.classList.add("open");
    activeRailLink.scrollIntoView({ block: "nearest" });
  }

  const bc = $("#page-breadcrumbs");
  if (bc) {
    if (activeId === "home") {
      bc.innerHTML = `<span class="cur">Overview</span>`;
    } else if (target.dataset.mod && target.dataset.mod !== "0") {
      bc.innerHTML = `<a href="#home">Home</a><span>/</span><span>${MOD_TITLES[target.dataset.mod]}</span><span>/</span><span class="cur">${target.dataset.title || activeId}</span>`;
    } else {
      bc.innerHTML = `<a href="#home">Home</a><span>/</span><span class="cur">${target.dataset.title || activeId}</span>`;
    }
  }

  $$(".bench", target).forEach(initWidget);
  window.scrollTo({ top: 0, behavior: "instant" });
  $("#rail")?.classList.remove("open");
  $("#rail-backdrop")?.classList.remove("open");
}

/* ---------- Quizzes ---------- */
function wireQuizzes() {
  document.addEventListener("click", e => {
    const btn = e.target.closest(".mcq .opts button");
    if (!btn) return;
    const card = btn.closest(".mcq");
    if (card.classList.contains("answered")) return;
    card.classList.add("answered");
    const ans = +card.dataset.ans;
    const btns = $$(".opts button", card);
    const picked = btns.indexOf(btn);
    btns.forEach((b, i) => {
      b.disabled = true;
      if (i === ans) b.classList.add("right");
    });
    if (picked !== ans) btn.classList.add("wrong");
  });
}

/* ---------- Theme, Sidebar, Parallax, Search, Sync ---------- */
function wireTheme() {
  const btn = $("#theme-toggle-btn");
  if (!btn) return;
  btn.onclick = () => {
    const cur = document.documentElement.getAttribute("data-theme") || "dark";
    const next = cur === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("sac-em-theme", next); } catch {}
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", next === "dark" ? "#0B1120" : "#F8FAFC");
  };
}

function wireSidebar() {
  const shell = $("#shell"), edge = $("#rail-edge-btn"), menu = $("#menu-btn"),
        rail = $("#rail"), bd = $("#rail-backdrop");
  edge?.addEventListener("click", () => shell.classList.toggle("collapsed"));
  menu?.addEventListener("click", () => { rail.classList.toggle("open"); bd.classList.toggle("open"); });
  bd?.addEventListener("click", () => { rail.classList.remove("open"); bd.classList.remove("open"); });
  document.addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "b") {
      e.preventDefault();
      shell?.classList.toggle("collapsed");
    }
  });
}

function wireParallax() {
  const hero = $("#hero-parallax");
  if (!hero) return;
  hero.addEventListener("mousemove", e => {
    const r = hero.getBoundingClientRect();
    const cx = (e.clientX - r.left) / r.width - 0.5;
    const cy = (e.clientY - r.top) / r.height - 0.5;
    $$("[data-depth]", hero).forEach(el => {
      const d = parseFloat(el.dataset.depth || "0.1");
      el.style.transform = `translate3d(${cx * d * 45}px, ${cy * d * 45}px, 0)`;
    });
  });
  hero.addEventListener("mouseleave", () => {
    $$("[data-depth]", hero).forEach(el => el.style.transform = "");
  });
}

function wireSearch() {
  const dlg = $("#search-dialog"), inp = $("#cmd-input"), res = $("#cmd-results");
  const open = () => { dlg.showModal(); inp.value = ""; render(""); inp.focus(); };
  $("#nav-search-btn")?.addEventListener("click", open);
  $("#cmd-esc")?.addEventListener("click", () => dlg.close());
  dlg?.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
  document.addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); open(); }
  });
  const items = () => [
    ...topics().map(t => ({ id: t.id, title: t.dataset.title || t.id, meta: `Mod ${t.dataset.mod}` })),
    { id: "mindmap", title: "Interactive Mind Map (Modules 1–4)", meta: "Visual Roadmap" },
    { id: "cheatsheet", title: "Formula Cheat Sheet", meta: "Reference" },
    { id: "pyq-bank", title: "Solved PYQ Bank (2024–2026)", meta: "2×4 Grid + SVGs" },
    { id: "flashcards", title: "Swirl Flashcards (48 Cards)", meta: "Active Recall" },
    { id: "mock-test", title: "KTU 2024 Model Paper", meta: "60 Marks" },
    { id: "quiz-portal", title: "1-by-1 MCQ Quiz Portal", meta: "Timed Assessment" }
  ];
  function render(q) {
    const s = q.trim().toLowerCase();
    const list = items().filter(x => !s || x.title.toLowerCase().includes(s) || x.meta.toLowerCase().includes(s));
    res.innerHTML = list.map(x => `<a class="cmd-item" href="#${x.id}"><span>${x.title}</span><span class="cmd-item-meta">${x.meta}</span></a>`).join("") || `<div style="padding:14px;color:var(--muted)">No matches found</div>`;
    $$(".cmd-item", res).forEach(a => a.onclick = () => dlg.close());
  }
  inp?.addEventListener("input", () => render(inp.value));
}

function wireSync() {
  const dlg = $("#sync-dialog"), out = $("#sync-url-out"), st = $("#sync-status");
  // Restore from ?sync= if present
  try {
    const sp = new URLSearchParams(location.search).get("sync");
    if (sp) {
      const parsed = JSON.parse(atob(sp));
      if (parsed && Array.isArray(parsed.done)) { saveProg(parsed); }
    }
  } catch {}
  $("#open-sync-btn")?.addEventListener("click", () => {
    const encoded = btoa(JSON.stringify(loadProg()));
    out.value = `${location.origin}${location.pathname}?sync=${encoded}`;
    st.textContent = "";
    dlg.showModal();
  });
  $("#close-sync-btn")?.addEventListener("click", () => dlg.close());
  $("#copy-sync-btn")?.addEventListener("click", () => {
    navigator.clipboard?.writeText(out.value);
    st.textContent = "✓ Sync link copied to clipboard!";
  });
  $("#export-json-btn")?.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(loadProg(), null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "gcest103-progress.json"; a.click();
    st.textContent = "✓ JSON backup downloaded.";
  });
  $("#import-json-input")?.addEventListener("change", e => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try { saveProg(JSON.parse(r.result)); paintProgress(); st.textContent = "✓ Progress restored!"; }
      catch { st.textContent = "Invalid JSON file."; }
    };
    r.readAsText(f);
  });
  $("#reset-prog-btn")?.addEventListener("click", () => {
    saveProg({ done: [], quiz: {} }); paintProgress(); st.textContent = "Progress reset.";
  });
}

function wireCheatSheet() {
  const inp = $("#cs-search"), pills = $$("#cs-pills .cs-pill");
  if (!inp) return;
  let mod = "all";
  const apply = () => {
    const q = inp.value.trim().toLowerCase();
    $$(".cs-card").forEach(c => {
      const okM = mod === "all" || c.dataset.mod === mod;
      const okQ = !q || c.textContent.toLowerCase().includes(q);
      c.style.display = okM && okQ ? "" : "none";
    });
  };
  inp.addEventListener("input", apply);
  pills.forEach(p => p.onclick = () => {
    pills.forEach(x => x.classList.remove("on")); p.classList.add("on");
    mod = p.dataset.mod; apply();
  });
}

function wireMockTest() {
  const stage = $("#qp-stage"), pills = $("#qp-pills"), lbHost = $("#qp-leaderboard");
  if (!stage || !window.MT_QUIZ) return;
  const LB_KEY = "em-leaderboard-v1";
  const pick12 = () => {
    const copy = window.MT_QUIZ.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy.slice(0, 12);
  };
  let qs = pick12();
  let cur = 0, score = 0, sec = 900, submitted = false;
  const picked = {};
  $("#qp-total").textContent = qs.length;

  function loadLocalLb() {
    try { return JSON.parse(localStorage.getItem(LB_KEY) || "[]"); } catch { return []; }
  }
  function saveLocalLb(arr) {
    try { localStorage.setItem(LB_KEY, JSON.stringify(arr)); } catch {}
  }
  const fmtTime = s => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  async function renderLeaderboard() {
    if (!lbHost) return;
    let list = loadLocalLb();
    try {
      const res = await fetch("/api/leaderboard");
      if (res.ok) {
        const remote = await res.json();
        if (Array.isArray(remote)) { list = remote; saveLocalLb(remote); }
      }
    } catch {}
    list.sort((a, b) => (b.score - a.score) || (a.timeSec - b.timeSec));
    lbHost.innerHTML = `
      <div class="qp-shell">
        <div class="qp-top" style="margin-bottom:12px;">
          <div><span class="eyebrow">Ranked by Score &amp; Speed</span><h3 style="margin:2px 0 0;">Quiz Leaderboard (Top Players)</h3></div>
          <span class="badge">${list.length} Recorded Attempts</span>
        </div>
        ${list.length ? `
          <div style="overflow-x:auto;">
            <table style="width:100%;border-collapse:collapse;font-size:14px;">
              <thead><tr style="border-bottom:1px solid var(--line);color:var(--muted);text-align:left;">
                <th style="padding:8px 6px;">#</th><th style="padding:8px 6px;">Name</th><th style="padding:8px 6px;">College</th><th style="padding:8px 6px;">Score</th><th style="padding:8px 6px;">Time</th><th style="padding:8px 6px;">Date</th>
              </tr></thead>
              <tbody>
                ${list.slice(0, 20).map((r, idx) => `
                  <tr style="border-bottom:1px solid var(--line);">
                    <td style="padding:8px 6px;font-family:var(--font-mono);font-weight:700;color:var(--accent);">${idx + 1}</td>
                    <td style="padding:8px 6px;font-weight:700;">${r.name}</td>
                    <td style="padding:8px 6px;color:var(--ink-2);">${r.college || "KTU"}</td>
                    <td style="padding:8px 6px;font-family:var(--font-mono);color:var(--green);font-weight:700;">${r.score} / 12</td>
                    <td style="padding:8px 6px;font-family:var(--font-mono);">${fmtTime(r.timeSec)}</td>
                    <td style="padding:8px 6px;font-size:12px;color:var(--muted);">${r.date || ""}</td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>` : `<p style="margin:0;color:var(--muted);font-size:14px;">Complete a 12-question attempt and submit your name to appear on the leaderboard.</p>`}
      </div>`;
  }

  function renderPills() {
    pills.innerHTML = qs.map((_, i) => {
      let cls = "qp-pill";
      if (i === cur) cls += " cur";
      if (picked[i] !== undefined) cls += (picked[i] === qs[i].a ? " ok" : " bad");
      return `<button type="button" class="${cls}" data-qi="${i}">${i + 1}</button>`;
    }).join("");
    $$(".qp-pill", pills).forEach(b => b.onclick = () => { cur = +b.dataset.qi; renderQ(); });
  }

  function renderQ() {
    const q = qs[cur];
    const ans = picked[cur];
    const done = ans !== undefined;
    $("#qp-counter").textContent = `Question ${cur + 1} of ${qs.length} (Bank: ${window.MT_QUIZ.length})`;
    $("#mt-score-val").textContent = score;
    $("#qp-prev").disabled = cur === 0;
    $("#qp-next").textContent = cur === qs.length - 1 ? "Finish Quiz ✓" : "Next Question ▶";

    stage.innerHTML = `
      <div class="qp-q-text">Q${cur + 1}. ${q.q}</div>
      <div class="qp-opts">
        ${q.o.map((opt, oi) => {
          let cls = "qp-opt";
          if (done) {
            if (oi === q.a) cls += " right";
            else if (oi === ans) cls += " wrong";
          }
          return `<button type="button" class="${cls}" data-oi="${oi}" ${done ? "disabled" : ""}>${String.fromCharCode(65 + oi)}. ${opt}</button>`;
        }).join("")}
      </div>
      ${done ? `<div class="qp-why"><b>${ans === q.a ? "✓ Correct!" : "✗ Incorrect."}</b> ${q.why}</div>` : ""}`;

    $$(".qp-opt", stage).forEach(b => b.onclick = () => {
      if (picked[cur] !== undefined) return;
      const oi = +b.dataset.oi;
      picked[cur] = oi;
      if (oi === q.a) score++;
      renderQ();
    });
    renderPills();
  }

  $("#qp-prev").onclick = () => { if (cur > 0) { cur--; renderQ(); } };
  $("#qp-next").onclick = () => {
    if (cur < qs.length - 1) { cur++; renderQ(); }
    else {
      const pct = Math.round((score / qs.length) * 100);
      const timeSec = Math.max(1, 900 - sec);
      stage.innerHTML = `
        <div class="idea">
          <b>Quiz Complete!</b>
          <p style="font-size:20px;margin:8px 0;">Final Score: <b>${score} / ${qs.length} (${pct}%)</b> · Time: <b>${fmtTime(timeSec)}</b></p>
          ${submitted ? `<p style="color:var(--green);font-weight:700;">✓ Score recorded on the leaderboard!</p>` : `
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;">
              <input type="text" id="lb-name" placeholder="Your Name" style="padding:8px 12px;border-radius:8px;border:1px solid var(--line-strong);background:var(--bg);color:var(--ink);">
              <input type="text" id="lb-college" placeholder="College / Dept (e.g. CET)" style="padding:8px 12px;border-radius:8px;border:1px solid var(--line-strong);background:var(--bg);color:var(--ink);">
              <button type="button" class="btn pri" id="lb-submit">Save to Leaderboard</button>
            </div>`}
        </div>`;
      $("#lb-submit")?.addEventListener("click", async () => {
        const name = ($("#lb-name")?.value || "").trim() || "Student";
        const college = ($("#lb-college")?.value || "").trim() || "KTU";
        const entry = { name, college, score, total: 12, timeSec, date: new Date().toISOString().slice(0, 10) };
        const local = loadLocalLb(); local.push(entry); saveLocalLb(local);
        try {
          await fetch("/api/leaderboard", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(entry) });
        } catch {}
        submitted = true;
        renderLeaderboard();
        $("#qp-next").click();
      });
    }
  };
  $("#qp-reset").onclick = () => {
    qs = pick12();
    Object.keys(picked).forEach(k => delete picked[k]);
    cur = 0; score = 0; sec = 900; submitted = false;
    $("#mt-timer-val").textContent = "15:00";
    renderQ();
  };
  const tv = $("#mt-timer-val");
  setInterval(() => {
    if (!tv || !$("#quiz-portal")?.classList.contains("show")) return;
    if (sec > 0) sec--;
    tv.textContent = fmtTime(sec);
  }, 1000);
  renderQ();
  renderLeaderboard();
}

function wireFlashcards() {
  const host = $("#fc-stage");
  if (!host || !window.FLASHCARDS_48) return;
  let mod = "all", idx = 0, flipped = false;
  const deck = () => mod === "all" ? window.FLASHCARDS_48 : window.FLASHCARDS_48.filter(c => c.m == mod);
  const render = (swirl = false) => {
    const list = deck();
    if (!list.length) return;
    idx = (idx + list.length) % list.length;
    const c = list[idx];
    host.innerHTML = `
      <div class="fc-card ${flipped ? "flipped" : ""} ${swirl ? "swirling" : ""}" id="fc-active-card">
        <div class="fc-face fc-front">
          <div class="fc-tag">Module ${c.m} · ${c.tag} · Card ${idx + 1}/${list.length}</div>
          <div class="fc-q">${c.q}</div>
          <div class="fc-hint">Click card or press Space to flip ↻</div>
        </div>
        <div class="fc-face fc-back">
          <div class="fc-tag" style="color:var(--green)">Answer &amp; Key Formula</div>
          <div class="fc-a">${c.a}</div>
          <div class="fc-hint">Click to flip back ↺</div>
        </div>
      </div>`;
    $("#fc-active-card").onclick = () => {
      flipped = !flipped;
      $("#fc-active-card").classList.toggle("flipped", flipped);
    };
  };
  $$("#fc-pills .cs-pill").forEach(p => p.onclick = () => {
    $$("#fc-pills .cs-pill").forEach(x => x.classList.remove("on")); p.classList.add("on");
    mod = p.dataset.mod; idx = 0; flipped = false; render(true);
  });
  $("#fc-prev")?.addEventListener("click", () => { idx--; flipped = false; render(true); });
  $("#fc-next")?.addEventListener("click", () => { idx++; flipped = false; render(true); });
  $("#fc-flip")?.addEventListener("click", () => {
    flipped = !flipped;
    $("#fc-active-card")?.classList.toggle("flipped", flipped);
  });
  $("#fc-shuffle")?.addEventListener("click", () => {
    window.FLASHCARDS_48.sort(() => Math.random() - 0.5);
    idx = 0; flipped = false; render(true);
  });
  document.addEventListener("keydown", e => {
    if (!$("#flashcards")?.classList.contains("show")) return;
    if (e.key === "ArrowRight") { idx++; flipped = false; render(true); }
    else if (e.key === "ArrowLeft") { idx--; flipped = false; render(true); }
    else if (e.key === " ") { e.preventDefault(); flipped = !flipped; $("#fc-active-card")?.classList.toggle("flipped", flipped); }
  });
  render(false);
}

function wirePyqBank() {
  const inp = $("#pyq-search"), pills = $$("#pyq-pills .cs-pill");
  if (!inp) return;
  let mod = "all";
  const apply = () => {
    const q = inp.value.trim().toLowerCase();
    $$(".pyq-card").forEach(c => {
      const okM = mod === "all" || c.dataset.mod === mod;
      const okQ = !q || c.textContent.toLowerCase().includes(q);
      c.style.display = okM && okQ ? "" : "none";
    });
  };
  inp.addEventListener("input", apply);
  pills.forEach(p => p.onclick = () => {
    pills.forEach(x => x.classList.remove("on")); p.classList.add("on");
    mod = p.dataset.mod; apply();
  });
}

function wireMindMap() {
  const stage = $("#mm-stage"), insp = $("#mm-inspector");
  if (!stage || !insp) return;
  const DATA = {
    "1": {
      hub: "Module 1: Statics &amp; Beams", sub: "6 Topics · CO1",
      nodes: [
        { color: "#38BDF8", x: 22, y: 26, lx: 15, ly: 10, id: "t-1-1", title: "1.1 Rigid Body &amp; Laws", sub: "Transmissibility · Newton", leaves: ["F_A = F_B along line"], formula: "W = mg,  F_A = F_B along line of action", tip: "Transmissibility holds only for external reactions on rigid bodies." },
        { color: "#A78BFA", x: 78, y: 26, lx: 84, ly: 10, id: "t-1-2", title: "1.2 2D Force Systems", sub: "Parallelogram · ΣFx, ΣFy", leaves: ["R = √(P²+Q²+2PQcosθ)"], formula: "R = √(P² + Q² + 2PQ cosθ)", tip: "Always check signs of ΣFx and ΣFy to place R in the right quadrant." },
        { color: "#22C55E", x: 16, y: 52, lx: 14, ly: 39, id: "t-1-3", title: "1.3 Moments &amp; Couples", sub: "Varignon · Free Vector", leaves: ["M₀ = xFy − yFx"], formula: "M₀ = xF_y − yF_x,  d = |ΣM₀|/R", tip: "A pure couple has ΣF = 0 and same moment about every point." },
        { color: "#F59E0B", x: 84, y: 52, lx: 86, ly: 39, id: "t-1-4", title: "1.4 3D Forces &amp; Moments", sub: "Unit Vector û · r × F", leaves: ["l² + m² + n² = 1"], formula: "F = |F| û,  M₀ = r × F", tip: "Direction cosines satisfy l² + m² + n² = 1." },
        { color: "#F43F5E", x: 24, y: 78, lx: 16, ly: 91, id: "t-1-5", title: "1.5 Equilibrium &amp; Lami", sub: "FBD · Contact Spheres", leaves: ["F₁/sinα = F₂/sinβ"], formula: "F₁/sinα = F₂/sinβ = F₃/sinγ", tip: "For stacked spheres, isolate the top sphere first." },
        { color: "#14B8A6", x: 76, y: 78, lx: 84, ly: 91, id: "t-1-6", title: "1.6 Beam Reactions", sub: "Hinge/Roller · UDL", leaves: ["ΣFx=0, ΣFy=0, ΣM=0"], formula: "ΣFx = 0,  ΣFy = 0,  ΣM_A = 0", tip: "Roller reaction is always perpendicular to the rolling surface." }
      ]
    },
    "2": {
      hub: "Module 2: Friction &amp; MOI", sub: "5 Topics · CO2",
      nodes: [
        { color: "#F59E0B", x: 22, y: 24, lx: 16, ly: 10, id: "t-2-1", title: "2.1 Coulomb Friction", sub: "Angle of Repose · μ_s N", leaves: ["α = φ = tan⁻¹(μ_s)"], formula: "α = φ = tan⁻¹(μ_s)", tip: "Use F = μ_s N ONLY when motion is impending." },
        { color: "#F43F5E", x: 78, y: 24, lx: 84, ly: 10, id: "t-2-2", title: "2.2 Wedge &amp; Ladder", sub: "Smooth/Rough Wall", leaves: ["ΣFx=0, ΣFy=0, ΣM_B=0"], formula: "ΣFx = 0,  ΣFy = 0,  ΣM_B = 0", tip: "Floor friction opposes outward slip (points toward wall)." },
        { color: "#22C55E", x: 18, y: 60, lx: 16, ly: 86, id: "t-2-3", title: "2.3 Composite Centroids", sub: "Cut-Outs (−A) · 4R/3π", leaves: ["x̄ = Σaᵢxᵢ / Σaᵢ"], formula: "x̄ = Σaᵢxᵢ / Σaᵢ,  ȳ = Σaᵢyᵢ / Σaᵢ", tip: "Assign negative area to holes and cut-outs." },
        { color: "#38BDF8", x: 50, y: 82, lx: 50, ly: 94, id: "t-2-4", title: "2.4 Area MOI", sub: "Parallel Axis · J_z", leaves: ["I_AB = I_G + A d²"], formula: "I_AB = I_G + A d²,  k = √(I/A)", tip: "I_base = bh³/3 (rect), bh³/12 (triangle)." },
        { color: "#A78BFA", x: 82, y: 60, lx: 84, ly: 86, id: "t-2-5", title: "2.5 Mass MOI", sub: "Disc ½mR² · Ring mR²", leaves: ["I = m k²"], formula: "I = m k²,  a = g sinθ / (1 + c)", tip: "Solid sphere rolls fastest down an incline (c = 0.4)." }
      ]
    },
    "3": {
      hub: "Module 3: Dynamics", sub: "4 Topics · CO3",
      nodes: [
        { color: "#38BDF8", x: 23, y: 26, lx: 17, ly: 11, id: "t-3-1", title: "3.1 Kinematics &amp; Curves", sub: "SUVAT · Variable a(t)", leaves: ["v = ds/dt, a = dv/dt"], formula: "v = ds/dt,  a = dv/dt = v(dv/ds)", tip: "Area under v–t curve equals displacement Δs." },
        { color: "#22C55E", x: 77, y: 26, lx: 83, ly: 11, id: "t-3-2", title: "3.2 Newton's 2nd Law", sub: "Rough Incline · Braking", leaves: ["ΣF = m a, F_k = μ_k N"], formula: "ΣF = m a,  F_k = μ_k N", tip: "Skidding stopping distance s = u² / (2μg)." },
        { color: "#F59E0B", x: 23, y: 74, lx: 17, ly: 89, id: "t-3-3", title: "3.3 D'Alembert &amp; Lifts", sub: "Inertia −ma · Weight", leaves: ["R = m(g ± a)"], formula: "R = m(g ± a)", tip: "Inertia force ma always acts opposite to acceleration." },
        { color: "#F43F5E", x: 77, y: 74, lx: 83, ly: 89, id: "t-3-4", title: "3.4 Pulleys &amp; Connected", sub: "Atwood · 2-Pulley", leaves: ["a₁ = a₂/2 (2:1)"], formula: "a₁ = a₂/2 (2:1),  a₁ = a₂/3 (3:1)", tip: "Draw separate FBDs and write string-length constraint first." }
      ]
    },
    "4": {
      hub: "Module 4: Rotation", sub: "4 Topics · CO4",
      nodes: [
        { color: "#14B8A6", x: 23, y: 26, lx: 17, ly: 11, id: "t-4-1", title: "4.1 Curvilinear n–t", sub: "a_t = dv/dt · a_n = v²/ρ", leaves: ["v_max = √(μgρ)"], formula: "|a| = √(a_t² + a_n²),  v_max = √(μgρ)", tip: "Normal acceleration is never zero on a curved path." },
        { color: "#38BDF8", x: 77, y: 26, lx: 83, ly: 11, id: "t-4-2", title: "4.2 Projectile Varieties", sub: "Level / Cliff / Incline", leaves: ["R = u² sin2α / g"], formula: "y = x tanα − g x² / (2u² cos²α)", tip: "Complementary angles α and (90° − α) give equal range." },
        { color: "#A78BFA", x: 23, y: 74, lx: 17, ly: 89, id: "t-4-3", title: "4.3 Rotation Kinematics", sub: "ω = 2πN/60 · 3-Stage", leaves: ["v = rω, a_t = rα"], formula: "v = rω,  a_t = rα,  1 rev = 2π rad", tip: "Convert RPM to rad/s before using angular SUVAT." },
        { color: "#F43F5E", x: 77, y: 74, lx: 83, ly: 89, id: "t-4-4", title: "4.4 Torque &amp; Hoisting", sub: "τ = I α · Heavy Pulley", leaves: ["T_A ≠ T_B with mass"], formula: "τ − m_L g R = (I_d + m_L R²) α", tip: "For a pulley with mass, tensions T_A and T_B are unequal." }
      ]
    }
  };
  let zoom = 1;
  function showInsp(node) {
    insp.innerHTML = `
      <span class="eyebrow">Node Inspector</span>
      <h3 style="margin:6px 0 8px;">${node.title}</h3>
      <div class="mm-formula-box">${node.formula}</div>
      <p style="font-size:14.5px;color:var(--ink-2);"><b>Exam Tip:</b> ${node.tip}</p>
      <a class="btn pri" href="#${node.id}" style="width:100%;justify-content:center;margin-top:10px;">Jump to Lesson →</a>`;
  }
  function renderMod(m) {
    const d = DATA[m];
    const cx = 500, cy = 312.5;
    const svgCurves = d.nodes.map(n => {
      const bx = n.x * 10, by = n.y * 6.25;
      const mx = (cx + bx) / 2, my = cy;
      const lx = n.lx * 10, ly = n.ly * 6.25;
      return `
        <path class="mm-curve" stroke="${n.color}" d="M ${cx} ${cy} Q ${mx} ${by}, ${bx} ${by}" />
        <path class="mm-sub-curve" stroke="${n.color}" d="M ${bx} ${by} L ${lx} ${ly}" />`;
    }).join("");

    stage.innerHTML = `
      <svg class="mm-svg" viewBox="0 0 1000 625" preserveAspectRatio="none">${svgCurves}</svg>
      <div class="mm-node-hub"><b>${d.hub}</b><span>${d.sub}</span></div>
      ${d.nodes.map((n, i) => `
        <div class="mm-node-branch${i === 0 ? " on" : ""}" data-ni="${i}" style="left:${n.x}%;top:${n.y}%;--bc:${n.color};">
          <b>${n.title}</b>
          <span>${n.sub}</span>
        </div>
        <div class="mm-node-leaf" style="left:${n.lx}%;top:${n.ly}%;--bc:${n.color};">${n.leaves[0]}</div>`).join("")}`;

    $$(".mm-node-branch", stage).forEach(el => el.onclick = () => {
      $$(".mm-node-branch", stage).forEach(x => x.classList.remove("on"));
      el.classList.add("on");
      showInsp(d.nodes[+el.dataset.ni]);
    });
    showInsp(d.nodes[0]);
  }
  $$("#mm-mod-pills .cs-pill").forEach(p => p.onclick = () => {
    $$("#mm-mod-pills .cs-pill").forEach(x => x.classList.remove("on")); p.classList.add("on");
    renderMod(p.dataset.mm);
  });
  const setZ = z => { zoom = Math.max(0.75, Math.min(1.25, z)); stage.style.transform = `scale(${zoom})`; $("#mm-zval").textContent = Math.round(zoom * 100) + "%"; };
  $("#mm-zin")?.addEventListener("click", () => setZ(zoom + 0.1));
  $("#mm-zout")?.addEventListener("click", () => setZ(zoom - 0.1));
  $("#mm-zrst")?.addEventListener("click", () => setZ(1));
  renderMod("1");
}

function wireMechLabs() {
  const pills = $$("#labs-pills .cs-pill");
  if (!pills.length) return;
  pills.forEach(p => p.onclick = () => {
    pills.forEach(x => x.classList.remove("on")); p.classList.add("on");
    const mod = p.dataset.mod;
    $$(".lab-hub-card").forEach(c => {
      c.style.display = (mod === "all" || c.dataset.mod === mod) ? "" : "none";
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  wireTheme();
  buildNav();
  wireQuizzes();
  wireBlockDiagrams();
  wireSlideDecks();
  wireSync();
  wireSidebar();
  wireParallax();
  wireSearch();
  wireCheatSheet();
  wireMockTest();
  wireMindMap();
  wireMechLabs();
  wireFlashcards();
  wirePyqBank();
  paintProgress();
  window.addEventListener("hashchange", route);
  route();
});
