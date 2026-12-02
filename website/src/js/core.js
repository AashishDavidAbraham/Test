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
  const bChal = mkBtn("💡 Challenge", "Hide solution until you predict it");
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
    fb.type = "button"; fb.className = "bench-focus-btn"; fb.textContent = "⛶ Focus";
    fb.onclick = () => {
      const on = el.classList.toggle("focus-mode");
      fb.textContent = on ? "✕ Exit Focus" : "⛶ Focus";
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
        player.set(frames, frames.length - 1);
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
    card.className = "mod";
    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span class="eyebrow">Module ${m}</span>
        <span class="mprog" data-mprog="${m}">0/${list.length}</span>
      </div>
      <h3>${MOD_TITLES[m].replace(/^Module \d+: /, "")}</h3>
      <ol>
        ${list.map(t => `<li><a href="#${t.id}"><span class="tick" data-tick="${t.id}"></span><span>${t.dataset.title || $("h1", t)?.textContent}</span></a></li>`).join("")}
      </ol>`;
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
    $$(`[data-mprog="${m}"]`).forEach(el => el.textContent = `${mDone}/${mTopics.length}`);
  });
}

function route() {
  let hash = (location.hash || "#home").slice(1);
  if (!hash) hash = "home";

  $$(".home, .topic").forEach(s => s.classList.remove("show"));
  $$(".rail-mod-topics a, .nav-link, .rail-action-item").forEach(a => a.classList.remove("on"));

  const target = document.getElementById(hash) || $("#home");
  target.classList.add("show");
  const activeId = target.id;

  $$(`a[href="#${activeId}"]`).forEach(a => a.classList.add("on"));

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
  const stage = $("#qp-stage"), pills = $("#qp-pills");
  if (!stage || !window.MT_QUIZ) return;
  const qs = window.MT_QUIZ;
  let cur = 0, score = 0, sec = 1200;
  const picked = {};
  $("#qp-total").textContent = qs.length;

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
    $("#qp-counter").textContent = `Question ${cur + 1} of ${qs.length}`;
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
      stage.innerHTML = `<div class="idea"><b>Quiz Complete!</b><p style="font-size:20px;margin:8px 0;">Final Score: <b>${score} / ${qs.length} (${pct}%)</b></p><p>Click any question number above to review explanations or hit Restart Quiz.</p></div>`;
    }
  };
  $("#qp-reset").onclick = () => {
    Object.keys(picked).forEach(k => delete picked[k]);
    cur = 0; score = 0; sec = 1200; renderQ();
  };
  const tv = $("#mt-timer-val");
  setInterval(() => {
    if (!tv || !$("#quiz-portal")?.classList.contains("show")) return;
    if (sec > 0) sec--;
    tv.textContent = `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
  }, 1000);
  renderQ();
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
          <div class="fc-hint">Click card or press Space for 3D Swirl Flip ↻</div>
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
      hub: "Module 1: Statics &amp; Beams", sub: "6 Subtopics · CO1, CO2, CO3",
      nodes: [
        { cls: "mm-b-blue", id: "t-1-1", title: "1.1 Rigid Body &amp; Laws", leaves: ["Transmissibility", "Newton I–III"], formula: "W = mg,  F_A = F_B along line of action", tip: "Transmissibility holds only for external reactions on rigid bodies." },
        { cls: "mm-b-green", id: "t-1-2", title: "1.2 2D Force Systems", leaves: ["Parallelogram Law", "ΣFx, ΣFy"], formula: "R = √(P² + Q² + 2PQ cosθ)", tip: "Always check signs of ΣFx and ΣFy to place R in the right quadrant." },
        { cls: "mm-b-amber", id: "t-1-3", title: "1.3 Moments &amp; Couples", leaves: ["Varignon's Theorem", "Free Vector"], formula: "M₀ = xF_y − yF_x,  d = |ΣM₀|/R", tip: "A pure couple has ΣF = 0 and same moment about every point." },
        { cls: "mm-b-violet", id: "t-1-4", title: "1.4 3D Forces &amp; Moments", leaves: ["Unit Vector û", "r × F"], formula: "F = |F| û,  M₀ = r × F", tip: "Direction cosines satisfy l² + m² + n² = 1." },
        { cls: "mm-b-rose", id: "t-1-5", title: "1.5 Equilibrium &amp; Lami", leaves: ["FBD", "Contact Spheres"], formula: "F₁/sinα = F₂/sinβ = F₃/sinγ", tip: "For stacked spheres, isolate the top sphere first." },
        { cls: "mm-b-teal", id: "t-1-6", title: "1.6 Beam Reactions", leaves: ["Hinge/Roller", "UDL = w·L"], formula: "ΣFx = 0,  ΣFy = 0,  ΣM_A = 0", tip: "Roller reaction is always perpendicular to the rolling surface." }
      ]
    },
    "2": {
      hub: "Module 2: Friction, Centroids &amp; MOI", sub: "5 Subtopics · CO2, CO4",
      nodes: [
        { cls: "mm-b-amber", id: "t-2-1", title: "2.1 Coulomb Friction", leaves: ["Angle of Repose", "F_max = μ_s N"], formula: "α = φ = tan⁻¹(μ_s)", tip: "Use F = μ_s N ONLY when motion is impending." },
        { cls: "mm-b-rose", id: "t-2-2", title: "2.2 Wedge &amp; Ladder", leaves: ["Smooth/Rough Wall", "Two-Body FBD"], formula: "ΣFx = 0,  ΣFy = 0,  ΣM_B = 0", tip: "Floor friction opposes outward slip (points toward wall)." },
        { cls: "mm-b-green", id: "t-2-3", title: "2.3 Composite Centroids", leaves: ["Cut-Outs (−A)", "4R/(3π)"], formula: "x̄ = Σaᵢxᵢ / Σaᵢ,  ȳ = Σaᵢyᵢ / Σaᵢ", tip: "Assign negative area to holes and cut-outs." },
        { cls: "mm-b-blue", id: "t-2-4", title: "2.4 Area MOI &amp; Theorems", leaves: ["Parallel Axis", "Polar J_z"], formula: "I_AB = I_G + A d²,  k = √(I/A)", tip: "I_base = bh³/3 (rect), bh³/12 (triangle)." },
        { cls: "mm-b-violet", id: "t-2-5", title: "2.5 Mass MOI", leaves: ["Disc ½mR²", "Ring mR²"], formula: "I = m k²,  a = g sinθ / (1 + c)", tip: "Solid sphere rolls fastest down an incline (c = 0.4)." }
      ]
    },
    "3": {
      hub: "Module 3: Rectilinear &amp; Connected Dynamics", sub: "4 Subtopics · CO3, CO4, CO5",
      nodes: [
        { cls: "mm-b-blue", id: "t-3-1", title: "3.1 Kinematics &amp; Curves", leaves: ["SUVAT", "Variable a(t)"], formula: "v = ds/dt,  a = dv/dt = v(dv/ds)", tip: "Area under v–t curve equals displacement Δs." },
        { cls: "mm-b-green", id: "t-3-2", title: "3.2 Newton's 2nd Law", leaves: ["Rough Incline", "Braking"], formula: "ΣF = m a,  F_k = μ_k N", tip: "Skidding stopping distance s = u² / (2μg)." },
        { cls: "mm-b-amber", id: "t-3-3", title: "3.3 D'Alembert &amp; Lifts", leaves: ["Inertia −ma", "Apparent Weight"], formula: "R = m(g ± a)", tip: "Inertia force ma always acts opposite to acceleration." },
        { cls: "mm-b-rose", id: "t-3-4", title: "3.4 Pulleys &amp; Connected", leaves: ["Atwood", "2-Pulley &amp; 3-Pulley"], formula: "a₁ = a₂/2 (2:1),  a₁ = a₂/3 (3:1)", tip: "Draw separate FBDs and write string-length constraint first." }
      ]
    },
    "4": {
      hub: "Module 4: Curvilinear, Projectiles &amp; Rotation", sub: "4 Subtopics · CO4, CO5",
      nodes: [
        { cls: "mm-b-teal", id: "t-4-1", title: "4.1 Curvilinear n–t", leaves: ["a_t = dv/dt", "a_n = v²/ρ"], formula: "|a| = √(a_t² + a_n²),  v_max = √(μgρ)", tip: "Normal acceleration is never zero on a curved path." },
        { cls: "mm-b-blue", id: "t-4-2", title: "4.2 Projectile Varieties", leaves: ["Level / Cliff", "Wall &amp; Incline"], formula: "y = x tanα − g x² / (2u² cos²α)", tip: "Complementary angles α and (90° − α) give equal range." },
        { cls: "mm-b-violet", id: "t-4-3", title: "4.3 Rotation Kinematics", leaves: ["ω = 2πN/60", "3-Stage Shafts"], formula: "v = rω,  a_t = rα,  1 rev = 2π rad", tip: "Convert RPM to rad/s before using angular SUVAT." },
        { cls: "mm-b-rose", id: "t-4-4", title: "4.4 Torque &amp; Hoisting", leaves: ["τ = I α", "Heavy Pulley"], formula: "τ − m_L g R = (I_d + m_L R²) α", tip: "For a pulley with mass, tensions T_A and T_B are unequal." }
      ]
    }
  };
  let curMod = "1", zoom = 1;
  function showInsp(node) {
    insp.innerHTML = `
      <span class="eyebrow">Node Inspector</span>
      <h3 style="margin:6px 0 8px;">${node.title}</h3>
      <div class="mm-formula-box">${node.formula}</div>
      <p style="font-size:14.5px;color:var(--ink-2);"><b>Exam Tip:</b> ${node.tip}</p>
      <a class="btn pri" href="#${node.id}" style="width:100%;justify-content:center;margin-top:10px;">Jump to Lesson →</a>`;
  }
  function renderMod(m) {
    curMod = m;
    const d = DATA[m];
    stage.innerHTML = `
      <div class="mm-hub"><b>${d.hub}</b><span>${d.sub}</span></div>
      <div class="mm-branches">
        ${d.nodes.map((n, i) => `
          <div class="mm-branch ${n.cls}${i === 0 ? " on" : ""}" data-ni="${i}">
            <div class="mm-branch-title">${n.title}</div>
            <div class="mm-leaf-row">${n.leaves.map(l => `<span class="mm-leaf">${l}</span>`).join("")}</div>
          </div>`).join("")}
      </div>`;
    $$(".mm-branch", stage).forEach(el => el.onclick = () => {
      $$(".mm-branch", stage).forEach(x => x.classList.remove("on"));
      el.classList.add("on");
      showInsp(d.nodes[+el.dataset.ni]);
    });
    showInsp(d.nodes[0]);
  }
  $$("#mm-mod-pills .cs-pill").forEach(p => p.onclick = () => {
    $$("#mm-mod-pills .cs-pill").forEach(x => x.classList.remove("on")); p.classList.add("on");
    renderMod(p.dataset.mm);
  });
  const setZ = z => { zoom = Math.max(0.65, Math.min(1.3, z)); stage.style.transform = `scale(${zoom})`; $("#mm-zval").textContent = Math.round(zoom * 100) + "%"; };
  $("#mm-zin")?.addEventListener("click", () => setZ(zoom + 0.1));
  $("#mm-zout")?.addEventListener("click", () => setZ(zoom - 0.1));
  $("#mm-zrst")?.addEventListener("click", () => setZ(1));
  renderMod("1");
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
  wireFlashcards();
  wirePyqBank();
  paintProgress();
  window.addEventListener("hashchange", route);
  route();
});
