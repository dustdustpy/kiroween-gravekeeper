/* Gravekeeper — vanilla JS, no deps */
(() => {
  "use strict";

  const SEED = [
    { name: "legacyAuthMiddleware", module: "src/legacy/auth.js", born: "2017-03-02", died: "2026-02-14", cause: "Refactor", epitaph: "It held the door for nine years, then forgot the password." },
    { name: "oauthFlowV1", module: "src/auth/oauth-v1.ts", born: "2018-11-20", died: "2025-08-01", cause: "Deprecated API", epitaph: "Three redirects, two providers, one very tired intern." },
    { name: "cronBackupNightly", module: "ops/backup.cron", born: "2016-06-10", died: "2024-12-31", cause: "Mysterious", epitaph: "It still points at a server that no longer exists." },
    { name: "featureFlagAbTester", module: "src/flags/ab.ts", born: "2020-01-15", died: "2026-05-09", cause: "Never shipped", epitaph: "The experiment ended before the experiment began." },
    { name: "graphqlGatewayShim", module: "services/gateway/shim.js", born: "2019-09-09", died: "2026-03-03", cause: "Rewrite", epitaph: "A bridge to a bridge to a service that moved." },
    { name: "momentJsHelpers", module: "src/utils/dates.js", born: "2015-02-11", died: "2025-10-30", cause: "Deprecated API", epitaph: "Its last words were 'this week, probably'." }
  ];

  const STORE_KEY = "gravekeeper.v1";
  const state = {
    graves: [],
    filter: "all",
    query: "",
    resurrected: 0
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  /* ---------------- storage ---------------- */
  function load() {
    let stored = null;
    try { stored = JSON.parse(localStorage.getItem(STORE_KEY) || "null"); } catch (_) {}
    if (Array.isArray(stored) && stored.length) {
      state.graves = stored;
    } else {
      state.graves = SEED.map((g, i) => ({ ...g, id: "seed-" + i, res: 0 }));
      save();
    }
    state.resurrected = Number(localStorage.getItem(STORE_KEY + ".res") || 0) || 0;
  }

  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state.graves)); } catch (_) {}
    try { localStorage.setItem(STORE_KEY + ".res", String(state.resurrected)); } catch (_) {}
  }

  /* ---------------- rendering ---------------- */
  const graveyard = $("#graveyard");
  const emptyMsg = $("#empty");
  const chips = $("#chips");

  function causes() {
    const set = new Set(state.graves.map(g => g.cause || "Mysterious"));
    return Array.from(set).sort();
  }

  function renderChips() {
    chips.innerHTML = "";
    const all = el("button", "chip", "All graves");
    all.type = "button";
    all.dataset.cause = "all";
    all.setAttribute("aria-pressed", String(state.filter === "all"));
    chips.appendChild(all);

    causes().forEach(c => {
      const b = el("button", "chip", c);
      b.type = "button";
      b.dataset.cause = c;
      b.setAttribute("aria-pressed", String(state.filter === c));
      chips.appendChild(b);
    });
  }

  function visible() {
    const q = state.query.trim().toLowerCase();
    return state.graves.filter(g => {
      if (state.filter !== "all" && (g.cause || "") !== state.filter) return false;
      if (!q) return true;
      return [g.name, g.module, g.epitaph, g.cause].join(" ").toLowerCase().includes(q);
    });
  }

  function fmtDate(d) {
    if (!d) return "—";
    const dt = new Date(d + "T00:00:00");
    if (isNaN(dt)) return "—";
    return dt.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
  }

  function render() {
    const rows = visible();
    graveyard.innerHTML = "";

    rows.forEach((g, i) => {
      const card = el("button", "grave" + (g.res ? " is-res" : ""));
      card.type = "button";
      card.style.animationDelay = Math.min(i * 40, 400) + "ms";
      card.dataset.id = g.id;
      card.setAttribute("aria-label", `Grave of ${g.name}`);

      card.appendChild(el("span", "grave-name", g.name));
      card.appendChild(el("span", "grave-dates", `${(g.born || "?").slice(0, 4)} — ${(g.died || "?").slice(0, 4)}`));
      card.appendChild(el("span", "grave-epitaph", g.epitaph || "No epitaph. The dead keep their secrets."));
      card.appendChild(el("span", "grave-cause", g.cause || "Mysterious"));

      const candle = el("span", "candle");
      candle.setAttribute("aria-hidden", "true");
      card.appendChild(candle);

      graveyard.appendChild(card);
    });

    emptyMsg.hidden = rows.length > 0;
    $("#stat-graves").textContent = String(state.graves.length);
    $("#stat-causes").textContent = String(causes().length);
    $("#stat-res").textContent = String(state.resurrected);
  }

  /* ---------------- dialogs ---------------- */
  const dGrave = $("#dialog-grave");
  const dSpec = $("#dialog-spec");
  const dAdd = $("#dialog-add");
  const dAbout = $("#dialog-about");
  let current = null;

  function openGrave(g) {
    current = g;
    $("#g-title").textContent = g.name;
    $("#g-epitaph").textContent = "“" + (g.epitaph || "No epitaph.") + "”";
    $("#g-module").textContent = g.module || "—";
    $("#g-born").textContent = fmtDate(g.born);
    $("#g-died").textContent = fmtDate(g.died);
    $("#g-cause").textContent = g.cause || "Mysterious";
    $("#g-resurrect").textContent = g.res ? "⚡ Resurrect again" : "⚡ Resurrect as spec";
    dGrave.showModal();
  }

  graveyard.addEventListener("click", ev => {
    const card = ev.target.closest(".grave");
    if (!card) return;
    const g = state.graves.find(x => x.id === card.dataset.id);
    if (g) openGrave(g);
  });

  chips.addEventListener("click", ev => {
    const b = ev.target.closest(".chip");
    if (!b) return;
    state.filter = b.dataset.cause;
    renderChips();
    render();
  });

  $("#search").addEventListener("input", ev => {
    state.query = ev.target.value;
    render();
  });

  /* ---------------- spec generation ---------------- */
  function slug(s) {
    return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "grave";
  }

  function buildSpec(g) {
    const id = slug(g.name);
    return `# ${g.name} — resurrection spec

## Why it died
- **Module:** ${g.module || "unknown"}
- **Lived:** ${fmtDate(g.born)} → ${fmtDate(g.died)}
- **Cause of death:** ${g.cause || "Mysterious"}
- **Epitaph:** ${g.epitaph || "—"}

## Problem
${g.name} was retired during a ${(g.cause || "mysterious").toLowerCase()}. Anything that still
depends on it now fails silently or throws at the edges. We want the capability back,
without the baggage that killed it.

## Requirements
1. WHEN a caller requests the capability THEN the system SHALL expose a single, documented entry point.
2. WHEN invalid input is supplied THEN the system SHALL reject it with a typed error, not a silent default.
3. WHEN the dependency is unavailable THEN the system SHALL degrade gracefully and log one structured event.
4. The implementation SHALL ship with tests that cover the failure paths that killed the original.

## Design sketch
- \`src/${id}/index.ts\` — narrow public surface, no leaking internals.
- \`src/${id}/internals/\` — the tricky parts, each with a property test.
- Adapter boundary so the old call sites can migrate one at a time.

## Tasks
- [ ] 1. Write the failing test that reproduces the original outage.
- [ ] 2. Implement the narrow entry point behind a feature flag.
- [ ] 3. Add structured logging + a metric for rejection paths.
- [ ] 4. Migrate call sites in batches; delete the flag when the graph is clean.
- [ ] 5. Update \`.kiro/steering/\` with the lessons from this grave.

---
_Drafted by Gravekeeper for Kiroween 2026. Paste into \`.kiro/specs/${id}/requirements.md\` and run \`/spec\` in Kiro._
`;
  }

  $("#g-resurrect").addEventListener("click", () => {
    if (!current) return;
    $("#spec-out").textContent = buildSpec(current);
    current.res = (current.res || 0) + 1;
    state.resurrected += 1;
    save();
    render();
    dGrave.close();
    dSpec.showModal();
  });

  $("#g-remove").addEventListener("click", () => {
    if (!current) return;
    state.graves = state.graves.filter(x => x.id !== current.id);
    save();
    renderChips();
    render();
    dGrave.close();
  });

  $("#btn-copy").addEventListener("click", async () => {
    const txt = $("#spec-out").textContent;
    try {
      await navigator.clipboard.writeText(txt);
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = txt;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    const badge = $("#copied");
    badge.hidden = false;
    setTimeout(() => { badge.hidden = true; }, 1800);
  });

  /* ---------------- add ---------------- */
  $("#btn-add").addEventListener("click", () => {
    $("#a-name").value = "";
    $("#a-module").value = "";
    $("#a-epitaph").value = "";
    $("#a-born").value = "";
    $("#a-died").value = new Date().toISOString().slice(0, 10);
    dAdd.showModal();
    setTimeout(() => $("#a-name").focus(), 30);
  });

  $("#a-save").addEventListener("click", () => {
    const name = $("#a-name").value.trim();
    if (!name) { $("#a-name").focus(); return; }
    state.graves.unshift({
      id: "g-" + Date.now().toString(36),
      name,
      module: $("#a-module").value.trim(),
      epitaph: $("#a-epitaph").value.trim(),
      born: $("#a-born").value,
      died: $("#a-died").value,
      cause: $("#a-cause").value,
      res: 0
    });
    save();
    renderChips();
    render();
    dAdd.close();
  });

  $("#btn-about").addEventListener("click", () => dAbout.showModal());

  /* ---------------- fog ---------------- */
  const canvas = $("#fog");
  const ctx = canvas.getContext("2d");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w = 0, h = 0, particles = [];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(90, Math.max(24, Math.round(w / 22)));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 12 + Math.random() * 44,
      vx: (Math.random() - .5) * .12,
      vy: -.05 - Math.random() * .12,
      a: .015 + Math.random() * .045
    }));
  }

  function frame() {
    if (!w || !h) return;
    ctx.clearRect(0, 0, w, h);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y + p.r < 0) { p.y = h + p.r; p.x = Math.random() * w; }
      if (p.x < -p.r) p.x = w + p.r;
      if (p.x > w + p.r) p.x = -p.r;
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
      g.addColorStop(0, `rgba(157,107,255,${p.a})`);
      g.addColorStop(.6, `rgba(242,163,60,${p.a * .5})`);
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    if (!reduce) requestAnimationFrame(frame);
  }

  window.addEventListener("resize", () => { resize(); if (reduce) frame(); });

  /* ---------------- boot ---------------- */
  load();
  renderChips();
  render();
  resize();
  frame();

  // expose a tiny bit of state for debugging / tests
  window.Gravekeeper = { state, render, buildSpec };
})();
