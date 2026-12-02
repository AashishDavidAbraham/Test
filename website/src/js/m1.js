/* Module 1 Interactive Labs */
createPhysicsBench("b-1-1", {
  params: [
    { k: "F", l: "Force F (N)", min: 10, max: 500, step: 10, val: 120 },
    { k: "ang", l: "Angle θ (°)", min: 0, max: 85, step: 5, val: 35 },
    { k: "d", l: "Slide d (m)", min: 0, max: 5, step: 0.5, val: 2.5 }
  ],
  frames: s => {
    const rad = s.ang * Math.PI / 180;
    const perp = 2.0 * Math.sin(rad);
    const M = s.F * perp;
    return [
      {
        t: 0, cap: `Force <b>F = ${s.F} N</b> acts at A(2, 0) at <b>θ = ${s.ang}°</b>. Perpendicular lever arm from O is d⊥ = 2 sin(${s.ang}°) = <b>${perp.toFixed(3)} m</b>.`,
        challenge: `What is the moment M<sub>0</sub> about origin O?`,
        readouts: [{ k: "F", v: s.F + " N" }, { k: "d⊥", v: perp.toFixed(3) + " m" }, { k: "M<sub>0</sub>", v: M.toFixed(1) + " N·m" }]
      },
      {
        t: 1, cap: `Sliding F by <b>d = ${s.d} m</b> along its line of action moves the point to B, yet perpendicular distance d⊥ stays <b>${perp.toFixed(3)} m</b> — so <b>M<sub>0</sub> = ${M.toFixed(1)} N·m</b> is unchanged!`,
        readouts: [{ k: "Slide d", v: s.d + " m" }, { k: "d⊥", v: perp.toFixed(3) + " m" }, { k: "M<sub>0</sub> (Invariant)", v: M.toFixed(1) + " N·m" }]
      }
    ];
  },
  draw: (ctx, W, H, s, f) => {
    const ox = 180, oy = 250, px = 70;
    const rad = s.ang * Math.PI / 180;
    const ax = ox + 2 * px, ay = oy;
    // Rigid body polygon
    ctx.fillStyle = "rgba(56,189,248,0.12)"; ctx.strokeStyle = "#38BDF8"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(ox - 20, oy - 130, 380, 155, 14); ctx.fill(); ctx.stroke();
    // Line of action
    ctx.save(); ctx.setLineDash([6, 5]); ctx.strokeStyle = "#94A3B8";
    ctx.beginPath(); ctx.moveTo(ax - 120 * Math.cos(rad), ay + 120 * Math.sin(rad));
    ctx.lineTo(ax + 320 * Math.cos(rad), ay - 320 * Math.sin(rad)); ctx.stroke(); ctx.restore();
    const shift = f.t === 1 ? s.d * 38 : 0;
    const fx = ax + shift * Math.cos(rad), fy = ay - shift * Math.sin(rad);
    drawVec(ctx, fx, fy, fx + 95 * Math.cos(rad), fy - 95 * Math.sin(rad), "#FBBF24", `F=${s.F}N`);
    ctx.fillStyle = "#F1F5F9"; ctx.beginPath(); ctx.arc(ox, oy, 5, 0, 7); ctx.fill();
    ctx.font = "700 13px 'JetBrains Mono'"; ctx.fillText("O (Pivot)", ox - 24, oy + 22);
    ctx.fillStyle = "#34D399"; ctx.beginPath(); ctx.arc(fx, fy, 5, 0, 7); ctx.fill();
  }
});

createPhysicsBench("b-1-2", {
  params: [
    { k: "f1", l: "F<sub>1</sub> (N)", min: 10, max: 400, step: 10, val: 120 },
    { k: "a1", l: "θ<sub>1</sub> (°)", min: -180, max: 180, step: 5, val: 25 },
    { k: "f2", l: "F<sub>2</sub> (N)", min: 10, max: 400, step: 10, val: 90 },
    { k: "a2", l: "θ<sub>2</sub> (°)", min: -180, max: 180, step: 5, val: 115 }
  ],
  frames: s => {
    const r1 = s.a1 * Math.PI / 180, r2 = s.a2 * Math.PI / 180;
    const fx = s.f1 * Math.cos(r1) + s.f2 * Math.cos(r2);
    const fy = s.f1 * Math.sin(r1) + s.f2 * Math.sin(r2);
    const R = Math.hypot(fx, fy);
    const alpha = Math.atan2(fy, fx) * 180 / Math.PI;
    return [
      { t: 0, cap: `Resolve F<sub>1</sub> &amp; F<sub>2</sub>: ΣF<sub>x</sub> = ${fx.toFixed(2)} N, ΣF<sub>y</sub> = ${fy.toFixed(2)} N.`, challenge: `Compute resultant R = √(ΣF<sub>x</sub>² + ΣF<sub>y</sub>²).`, readouts: [{ k: "ΣF<sub>x</sub>", v: fx.toFixed(2) + " N" }, { k: "ΣF<sub>y</sub>", v: fy.toFixed(2) + " N" }] },
      { t: 1, cap: `Parallelogram diagonal gives <b>R = ${R.toFixed(2)} N</b> at <b>α = ${alpha.toFixed(1)}°</b> CCW from +x.`, readouts: [{ k: "Resultant R", v: R.toFixed(2) + " N" }, { k: "Angle α", v: alpha.toFixed(1) + "°" }] }
    ];
  },
  draw: (ctx, W, H, s, f) => {
    const ox = W * 0.45, oy = H * 0.65, sc = 0.65;
    const r1 = s.a1 * Math.PI / 180, r2 = s.a2 * Math.PI / 180;
    const x1 = s.f1 * Math.cos(r1) * sc, y1 = -s.f1 * Math.sin(r1) * sc;
    const x2 = s.f2 * Math.cos(r2) * sc, y2 = -s.f2 * Math.sin(r2) * sc;
    ctx.strokeStyle = "rgba(148,163,184,0.35)"; ctx.beginPath(); ctx.moveTo(40, oy); ctx.lineTo(W - 40, oy); ctx.moveTo(ox, 20); ctx.lineTo(ox, H - 20); ctx.stroke();
    drawVec(ctx, ox, oy, ox + x1, oy + y1, "#38BDF8", `F₁=${s.f1}N`);
    drawVec(ctx, ox, oy, ox + x2, oy + y2, "#A78BFA", `F₂=${s.f2}N`);
    if (f.t === 1) {
      ctx.save(); ctx.setLineDash([5, 5]); ctx.strokeStyle = "#94A3B8";
      ctx.beginPath(); ctx.moveTo(ox + x1, oy + y1); ctx.lineTo(ox + x1 + x2, oy + y1 + y2);
      ctx.lineTo(ox + x2, oy + y2); ctx.stroke(); ctx.restore();
      drawVec(ctx, ox, oy, ox + x1 + x2, oy + y1 + y2, "#34D399", `R=${Math.hypot(x1 + x2, y1 + y2) / sc | 0}N`, 4);
    }
  }
});

createPhysicsBench("b-1-3", {
  params: [
    { k: "F", l: "Force F (N)", min: 10, max: 500, step: 10, val: 100 },
    { k: "ang", l: "Angle θ (°)", min: 0, max: 90, step: 5, val: 53.13 },
    { k: "x", l: "x (m)", min: 1, max: 8, step: 0.5, val: 4 },
    { k: "y", l: "y (m)", min: 0, max: 6, step: 0.5, val: 3 }
  ],
  frames: s => {
    const r = s.ang * Math.PI / 180;
    const fx = s.F * Math.cos(r), fy = s.F * Math.sin(r);
    const M = s.x * fy - s.y * fx;
    return [
      { t: 0, cap: `Resolve F at (${s.x}, ${s.y}): F<sub>x</sub> = ${fx.toFixed(1)} N, F<sub>y</sub> = ${fy.toFixed(1)} N.`, challenge: `Compute M<sub>0</sub> = x·F<sub>y</sub> − y·F<sub>x</sub>.`, readouts: [{ k: "F<sub>x</sub>", v: fx.toFixed(1) + " N" }, { k: "F<sub>y</sub>", v: fy.toFixed(1) + " N" }] },
      { t: 1, cap: `Varignon's Theorem: M<sub>0</sub> = (${s.x})(${fy.toFixed(1)}) − (${s.y})(${fx.toFixed(1)}) = <b>${M.toFixed(2)} N·m</b> (${M >= 0 ? "CCW" : "CW"}).`, readouts: [{ k: "Moment M<sub>0</sub>", v: M.toFixed(2) + " N·m" }] }
    ];
  },
  draw: (ctx, W, H, s, f) => {
    const ox = 220, oy = 290, sc = 42;
    const r = s.ang * Math.PI / 180;
    const px = ox + s.x * sc, py = oy - s.y * sc;
    ctx.strokeStyle = "rgba(148,163,184,0.35)"; ctx.beginPath(); ctx.moveTo(80, oy); ctx.lineTo(W - 80, oy); ctx.moveTo(ox, 30); ctx.lineTo(ox, oy + 30); ctx.stroke();
    ctx.strokeStyle = "#475569"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(px, py); ctx.stroke();
    drawVec(ctx, px, py, px + 90 * Math.cos(r), py - 90 * Math.sin(r), "#FBBF24", `F=${s.F}N`);
    if (f.t === 1) {
      drawVec(ctx, px, py, px + 90 * Math.cos(r), py, "#38BDF8", "Fₓ", 2);
      drawVec(ctx, px, py, px, py - 90 * Math.sin(r), "#34D399", "Fᵧ", 2);
    }
  }
});

createPhysicsBench("b-1-4", {
  params: [
    { k: "F", l: "|F| (N)", min: 10, max: 1000, step: 10, val: 300 },
    { k: "dx", l: "Δx (m)", min: -10, max: 10, step: 1, val: 3 },
    { k: "dy", l: "Δy (m)", min: -10, max: 10, step: 1, val: 4 },
    { k: "dz", l: "Δz (m)", min: -10, max: 10, step: 1, val: 12 }
  ],
  frames: s => {
    const L = Math.hypot(s.dx, s.dy, s.dz) || 1;
    const fx = s.F * s.dx / L, fy = s.F * s.dy / L, fz = s.F * s.dz / L;
    return [
      { t: 0, cap: `Position magnitude |AB| = √(${s.dx}² + ${s.dy}² + ${s.dz}²) = <b>${L.toFixed(3)} m</b>.`, challenge: `What are the direction cosines l, m, n?`, readouts: [{ k: "|AB|", v: L.toFixed(3) + " m" }] },
      { t: 1, cap: `<b>F</b> = ${fx.toFixed(1)}<b>i</b> + ${fy.toFixed(1)}<b>j</b> + ${fz.toFixed(1)}<b>k</b> N.`, readouts: [{ k: "F<sub>x</sub>", v: fx.toFixed(1) + " N" }, { k: "F<sub>y</sub>", v: fy.toFixed(1) + " N" }, { k: "F<sub>z</sub>", v: fz.toFixed(1) + " N" }] }
    ];
  },
  draw: (ctx, W, H, s) => {
    const ox = 300, oy = 250;
    drawVec(ctx, ox, oy, ox + 170, oy, "#94A3B8", "X", 1.5);
    drawVec(ctx, ox, oy, ox, oy - 170, "#94A3B8", "Z", 1.5);
    drawVec(ctx, ox, oy, ox - 110, oy + 75, "#94A3B8", "Y", 1.5);
    const L = Math.hypot(s.dx, s.dy, s.dz) || 1;
    const vx = (s.dx / L) * 140 - (s.dy / L) * 70, vy = -(s.dz / L) * 140 + (s.dy / L) * 50;
    drawVec(ctx, ox, oy, ox + vx, oy + vy, "#38BDF8", `F=${s.F}N`, 4);
  }
});

createPhysicsBench("b-1-5", {
  params: [
    { k: "W", l: "Weight W (N)", min: 50, max: 2000, step: 50, val: 500 },
    { k: "t1", l: "Left θ<sub>1</sub> (°)", min: 10, max: 80, step: 5, val: 30 },
    { k: "t2", l: "Right θ<sub>2</sub> (°)", min: 10, max: 80, step: 5, val: 60 }
  ],
  frames: s => {
    const r1 = s.t1 * Math.PI / 180, r2 = s.t2 * Math.PI / 180;
    const den = Math.sin(r1 + r2) || 0.01;
    const T1 = s.W * Math.cos(r2) / den, T2 = s.W * Math.cos(r1) / den;
    return [
      { t: 0, cap: `3 concurrent forces meet at the knot: W downward, T<sub>1</sub> at ${s.t1}° above horizontal, T<sub>2</sub> at ${s.t2}°.`, challenge: `Apply Lami's Theorem: T<sub>1</sub>/sin(90°+${s.t2}°) = W/sin(${s.t1}°+${s.t2}°).`, readouts: [{ k: "W", v: s.W + " N" }] },
      { t: 1, cap: `Solved: <b>T<sub>1</sub> = ${T1.toFixed(1)} N</b>, <b>T<sub>2</sub> = ${T2.toFixed(1)} N</b>.`, readouts: [{ k: "T<sub>1</sub>", v: T1.toFixed(1) + " N" }, { k: "T<sub>2</sub>", v: T2.toFixed(1) + " N" }] }
    ];
  },
  draw: (ctx, W, H, s) => {
    const kx = W / 2, ky = 170;
    const r1 = s.t1 * Math.PI / 180, r2 = s.t2 * Math.PI / 180;
    ctx.strokeStyle = "#475569"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(180, 40); ctx.lineTo(W - 180, 40); ctx.stroke();
    drawVec(ctx, kx, ky, kx - 130 * Math.cos(r1), ky - 130 * Math.sin(r1), "#38BDF8", "T₁", 3);
    drawVec(ctx, kx, ky, kx + 130 * Math.cos(r2), ky - 130 * Math.sin(r2), "#A78BFA", "T₂", 3);
    drawVec(ctx, kx, ky, kx, ky + 115, "#FBBF24", `W=${s.W}N`, 4);
  }
});

createPhysicsBench("b-1-6", {
  params: [
    { k: "L", l: "Span L (m)", min: 2, max: 12, step: 1, val: 8 },
    { k: "P", l: "Point P (kN)", min: 0, max: 100, step: 5, val: 20 },
    { k: "a", l: "Pos a (m)", min: 0, max: 12, step: 0.5, val: 3 },
    { k: "w", l: "UDL w (kN/m)", min: 0, max: 20, step: 1, val: 5 }
  ],
  frames: s => {
    const a = Math.min(s.a, s.L);
    const totalW = s.w * s.L;
    const Rb = (s.P * a + totalW * (s.L / 2)) / s.L;
    const Ra = s.P + totalW - Rb;
    return [
      { t: 0, cap: `Total UDL load = ${s.w} × ${s.L} = <b>${totalW.toFixed(1)} kN</b> acting at <span class="frac"><span class="num">L</span><span class="den">2</span></span> = ${(s.L / 2).toFixed(1)} m.`, challenge: `Take ΣM<sub>A</sub> = 0 to solve R<sub>B</sub>.`, readouts: [{ k: "UDL Total", v: totalW.toFixed(1) + " kN" }] },
      { t: 1, cap: `Reactions: <b>R<sub>A</sub> = ${Ra.toFixed(2)} kN</b>, <b>R<sub>B</sub> = ${Rb.toFixed(2)} kN</b>.`, readouts: [{ k: "R<sub>A</sub>", v: Ra.toFixed(2) + " kN" }, { k: "R<sub>B</sub>", v: Rb.toFixed(2) + " kN" }] }
    ];
  },
  draw: (ctx, W, H, s) => {
    const bx = 130, by = 220, bw = 600;
    const a = Math.min(s.a, s.L);
    ctx.fillStyle = "#334155"; ctx.fillRect(bx, by - 12, bw, 16);
    if (s.w > 0) {
      ctx.fillStyle = "rgba(56,189,248,0.22)"; ctx.fillRect(bx, by - 55, bw, 43);
      for (let i = 0; i <= 10; i++) drawVec(ctx, bx + i * bw / 10, by - 55, bx + i * bw / 10, by - 14, "#38BDF8", "", 2);
    }
    if (s.P > 0) {
      const px = bx + (a / s.L) * bw;
      drawVec(ctx, px, by - 110, px, by - 14, "#FBBF24", `P=${s.P}kN`, 4);
    }
    drawVec(ctx, bx, by + 75, bx, by + 6, "#34D399", "R_A", 3);
    drawVec(ctx, bx + bw, by + 75, bx + bw, by + 6, "#34D399", "R_B", 3);
  }
});
