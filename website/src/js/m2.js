/* Module 2 Interactive Labs */
createPhysicsBench("b-2-1", {
  params: [
    { k: "W", l: "Weight W (N)", min: 50, max: 2000, step: 50, val: 400 },
    { k: "th", l: "Incline θ (°)", min: 0, max: 60, step: 2, val: 25 },
    { k: "mu", l: "Friction μ<sub>s</sub>", min: 0.05, max: 0.9, step: 0.05, val: 0.3 }
  ],
  frames: s => {
    const r = s.th * Math.PI / 180;
    const N = s.W * Math.cos(r);
    const Wsin = s.W * Math.sin(r);
    const Fmax = s.mu * N;
    const slips = Wsin > Fmax;
    const F = slips ? Fmax : Wsin;
    const repose = Math.atan(s.mu) * 180 / Math.PI;
    return [
      { t: 0, cap: `Resolve weight W = ${s.W} N: Normal N = W cos(${s.th}°) = <b>${N.toFixed(1)} N</b>, Down-slope pull = W sin(${s.th}°) = <b>${Wsin.toFixed(1)} N</b>.`, challenge: `What is the limiting friction F<sub>max</sub> = μ<sub>s</sub> N?`, readouts: [{ k: "N", v: N.toFixed(1) + " N" }, { k: "W sinθ", v: Wsin.toFixed(1) + " N" }] },
      { t: 1, cap: `F<sub>max</sub> = ${Fmax.toFixed(1)} N vs W sinθ = ${Wsin.toFixed(1)} N ⇒ <b>${slips ? "SLIPS DOWN!" : "STATIC (F = W sinθ)"}</b>. Angle of Repose α = <b>${repose.toFixed(1)}°</b>.`, readouts: [{ k: "F<sub>max</sub>", v: Fmax.toFixed(1) + " N" }, { k: "Actual F", v: F.toFixed(1) + " N" }, { k: "Repose α", v: repose.toFixed(1) + "°" }, { k: "State", v: slips ? "SLIPPING" : "REST" }] }
    ];
  },
  draw: (ctx, W, H, s, f, animT) => {
    const r = s.th * Math.PI / 180;
    const slips = s.W * Math.sin(r) > s.mu * s.W * Math.cos(r);
    const x0 = 160, y0 = 300, len = 480;
    ctx.fillStyle = "rgba(56,189,248,0.14)"; ctx.strokeStyle = "#475569"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + len, y0); ctx.lineTo(x0 + len, y0 - len * Math.tan(r) * 0.6); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.save();
    const slide = (slips && f.t === 1) ? ((animT * 50) % 140) : 40;
    const cx = x0 + len * 0.65 - slide * Math.cos(r), cy = y0 - (len * 0.65 - slide * Math.cos(r)) * Math.tan(r) * 0.6;
    ctx.translate(cx, cy); ctx.rotate(-Math.atan(Math.tan(r) * 0.6));
    ctx.fillStyle = "#38BDF8"; ctx.fillRect(-35, -40, 70, 40);
    ctx.fillStyle = "#0B1120"; ctx.font = "700 11.5px 'JetBrains Mono'";
    ctx.fillText(`W:${s.W}N`, -28, -16);
    drawVec(ctx, 0, -20, 0, -100, "#34D399", "N", 3);
    drawVec(ctx, 0, -20, 70, -20, "#FBBF24", "F", 3);
    ctx.restore();
  }
});

createPhysicsBench("b-2-2", {
  params: [
    { k: "L", l: "Length L (m)", min: 3, max: 12, step: 0.5, val: 6 },
    { k: "W", l: "Weight W (N)", min: 100, max: 1000, step: 50, val: 300 },
    { k: "th", l: "Angle θ (°)", min: 25, max: 80, step: 5, val: 60 },
    { k: "muA", l: "Floor μ<sub>A</sub>", min: 0.1, max: 0.8, step: 0.05, val: 0.35 },
    { k: "muB", l: "Wall μ<sub>B</sub>", min: 0, max: 0.6, step: 0.05, val: 0.2 }
  ],
  frames: s => {
    const r = s.th * Math.PI / 180;
    const reqMu = 1 / (2 * Math.tan(r));
    const maxRA = s.W / (1 + s.muA * s.muB);
    const maxFA = s.muA * maxRA;
    const reqFA = (s.W * 0.5 * Math.cos(r) - s.muB * maxRA * Math.cos(r)) / Math.sin(r);
    const stable = maxFA >= reqFA;
    return [
      { t: 0, cap: `Ladder at θ = ${s.th}° with weight W = ${s.W} N at mid-length <span class='frac'><span class='num'>L</span><span class='den'>2</span></span> = ${(s.L / 2).toFixed(1)} m.`, challenge: `What is the minimum θ for a smooth wall (μ<sub>B</sub>=0)? tanθ = <span class='frac'><span class='num'>1</span><span class='den'>2μ<sub>A</sub></span></span>.`, readouts: [{ k: "L", v: s.L + " m" }, { k: "W", v: s.W + " N" }] },
      { t: 1, cap: `Available F<sub>A</sub>,max = ${maxFA.toFixed(1)} N vs required F<sub>A</sub> = ${Math.max(0, reqFA).toFixed(1)} N ⇒ <b>${stable ? "EQUILIBRIUM HOLDS" : "LADDER SLIPS!"}</b>`, readouts: [{ k: "F<sub>A</sub> max", v: maxFA.toFixed(1) + " N" }, { k: "Req F<sub>A</sub>", v: Math.max(0, reqFA).toFixed(1) + " N" }, { k: "Status", v: stable ? "SAFE" : "SLIPS" }] }
    ];
  },
  draw: (ctx, W, H, s) => {
    const wx = 260, fy = 310, Lpx = 230;
    const r = s.th * Math.PI / 180;
    const ax = wx + Lpx * Math.cos(r), by = fy - Lpx * Math.sin(r);
    ctx.strokeStyle = "#475569"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(wx, 40); ctx.lineTo(wx, fy); ctx.lineTo(680, fy); ctx.stroke();
    ctx.strokeStyle = "#FBBF24"; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(ax, fy); ctx.lineTo(wx, by); ctx.stroke();
    drawVec(ctx, ax, fy, ax, fy - 70, "#34D399", "R_A", 3);
    drawVec(ctx, ax, fy, ax - 60, fy, "#38BDF8", "F_A", 3);
    drawVec(ctx, wx, by, wx + 65, by, "#A78BFA", "R_B", 3);
    drawVec(ctx, (ax + wx) / 2, (fy + by) / 2, (ax + wx) / 2, (fy + by) / 2 + 75, "#FB7185", `W=${s.W}N`, 3);
  }
});

createPhysicsBench("b-2-3", {
  params: [
    { k: "b1", l: "Flange b<sub>1</sub> (mm)", min: 40, max: 200, step: 10, val: 120 },
    { k: "t1", l: "Flange t<sub>1</sub> (mm)", min: 10, max: 50, step: 5, val: 20 },
    { k: "b2", l: "Web b<sub>2</sub> (mm)", min: 10, max: 60, step: 5, val: 20 },
    { k: "h2", l: "Web h<sub>2</sub> (mm)", min: 40, max: 160, step: 10, val: 100 }
  ],
  frames: s => {
    const A1 = s.b1 * s.t1, y1 = s.h2 + s.t1 / 2;
    const A2 = s.b2 * s.h2, y2 = s.h2 / 2;
    const ybar = (A1 * y1 + A2 * y2) / (A1 + A2);
    return [
      { t: 0, cap: `Split T-section: Flange A<sub>1</sub> = ${A1} mm² (y<sub>1</sub> = ${y1.toFixed(1)} mm), Web A<sub>2</sub> = ${A2} mm² (y<sub>2</sub> = ${y2.toFixed(1)} mm).`, challenge: `Compute ȳ = <span class='frac'><span class='num'>A<sub>1</sub>y<sub>1</sub> + A<sub>2</sub>y<sub>2</sub></span><span class='den'>A<sub>1</sub> + A<sub>2</sub></span></span>.`, readouts: [{ k: "A<sub>1</sub>", v: A1 + " mm²" }, { k: "A<sub>2</sub>", v: A2 + " mm²" }] },
      { t: 1, cap: `Centroid from bottom: <b>ȳ = ${ybar.toFixed(2)} mm</b> (x̄ = 0 by vertical symmetry).`, readouts: [{ k: "Total Area", v: (A1 + A2) + " mm²" }, { k: "ȳ", v: ybar.toFixed(2) + " mm" }] }
    ];
  },
  draw: (ctx, W, H, s) => {
    const cx = W / 2, by = 310, sc = 1.6;
    const A1 = s.b1 * s.t1, y1 = s.h2 + s.t1 / 2, A2 = s.b2 * s.h2, y2 = s.h2 / 2;
    const ybar = (A1 * y1 + A2 * y2) / (A1 + A2);
    ctx.fillStyle = "rgba(56,189,248,0.35)"; ctx.strokeStyle = "#38BDF8"; ctx.lineWidth = 2;
    ctx.fillRect(cx - s.b2 * sc / 2, by - s.h2 * sc, s.b2 * sc, s.h2 * sc);
    ctx.strokeRect(cx - s.b2 * sc / 2, by - s.h2 * sc, s.b2 * sc, s.h2 * sc);
    ctx.fillStyle = "rgba(167,139,250,0.35)"; ctx.strokeStyle = "#A78BFA";
    ctx.fillRect(cx - s.b1 * sc / 2, by - (s.h2 + s.t1) * sc, s.b1 * sc, s.t1 * sc);
    ctx.strokeRect(cx - s.b1 * sc / 2, by - (s.h2 + s.t1) * sc, s.b1 * sc, s.t1 * sc);
    const gy = by - ybar * sc;
    ctx.fillStyle = "#34D399"; ctx.beginPath(); ctx.arc(cx, gy, 7, 0, 7); ctx.fill();
    ctx.font = "700 13px 'JetBrains Mono'"; ctx.fillText(`G (ȳ=${ybar.toFixed(1)}mm)`, cx + 14, gy + 4);
  }
});

createPhysicsBench("b-2-4", {
  params: [
    { k: "b", l: "Width b (mm)", min: 20, max: 200, step: 10, val: 60 },
    { k: "h", l: "Height h (mm)", min: 20, max: 200, step: 10, val: 120 },
    { k: "d", l: "Shift d (mm)", min: 0, max: 150, step: 10, val: 80 }
  ],
  frames: s => {
    const A = s.b * s.h;
    const Ig = (s.b * Math.pow(s.h, 3)) / 12;
    const Iab = Ig + A * s.d * s.d;
    const k = Math.sqrt(Iab / A);
    return [
      { t: 0, cap: `Centroidal MOI I<sub>G</sub> = <span class='frac'><span class='num'>bh³</span><span class='den'>12</span></span> = <b>${(Ig / 1e4).toFixed(2)} × 10⁴ mm⁴</b>, Area A = ${A} mm².`, challenge: `Apply I<sub>AB</sub> = I<sub>G</sub> + A d² for d = ${s.d} mm.`, readouts: [{ k: "I<sub>G</sub>", v: (Ig / 1e4).toFixed(2) + "×10⁴ mm⁴" }, { k: "Area A", v: A + " mm²" }] },
      { t: 1, cap: `Shifted MOI <b>I<sub>AB</sub> = ${(Iab / 1e4).toFixed(2)} × 10⁴ mm⁴</b>, Radius of Gyration <b>k = ${k.toFixed(2)} mm</b>.`, readouts: [{ k: "I<sub>AB</sub>", v: (Iab / 1e4).toFixed(2) + "×10⁴ mm⁴" }, { k: "k = √(<span class='frac'><span class='num'>I</span><span class='den'>A</span></span>)", v: k.toFixed(2) + " mm" }] }
    ];
  },
  draw: (ctx, W, H, s) => {
    const cx = W / 2, cy = 145, sc = 0.85;
    ctx.fillStyle = "rgba(56,189,248,0.28)"; ctx.strokeStyle = "#38BDF8"; ctx.lineWidth = 2;
    ctx.fillRect(cx - s.b * sc / 2, cy - s.h * sc / 2, s.b * sc, s.h * sc);
    ctx.strokeRect(cx - s.b * sc / 2, cy - s.h * sc / 2, s.b * sc, s.h * sc);
    ctx.save(); ctx.setLineDash([6, 4]); ctx.strokeStyle = "#34D399";
    ctx.beginPath(); ctx.moveTo(180, cy); ctx.lineTo(W - 180, cy); ctx.stroke();
    ctx.strokeStyle = "#FBBF24";
    const aby = cy + s.d * sc;
    ctx.beginPath(); ctx.moveTo(180, aby); ctx.lineTo(W - 180, aby); ctx.stroke(); ctx.restore();
    ctx.fillStyle = "#34D399"; ctx.font = "700 13px 'JetBrains Mono'"; ctx.fillText("Centroidal Axis G", 185, cy - 8);
    ctx.fillStyle = "#FBBF24"; ctx.fillText(`Parallel Axis AB (d=${s.d}mm)`, 185, aby + 18);
  }
});

createPhysicsBench("b-2-5", {
  subcases: [
    { id: "disc", label: "Solid Disc (I = ½mR²)" },
    { id: "ring", label: "Thin Ring (I = mR²)" },
    { id: "both", label: "Both Ring & Disc (Compare)" },
    { id: "sphere", label: "Solid Sphere (I = ⅖mR²)" }
  ],
  params: [
    { k: "m", l: "Mass m (kg)", min: 1, max: 100, step: 1, val: 10 },
    { k: "R", l: "Radius R (m)", min: 0.1, max: 2, step: 0.1, val: 0.5 },
    { k: "th", l: "Incline θ (°)", min: 5, max: 45, step: 5, val: 30 }
  ],
  frames: s => {
    const r = s.th * Math.PI / 180;
    if (s.subcase === "both") {
      const Id = 0.5 * s.m * s.R * s.R, Ir = s.m * s.R * s.R;
      const ad = (9.81 * Math.sin(r)) / 1.5, ar = (9.81 * Math.sin(r)) / 2.0;
      return [
        { t: 0, cap: `Compare Solid Disc (c = 0.5, I<sub>disc</sub> = <b>${Id.toFixed(3)} kg·m²</b>) vs Thin Ring (c = 1.0, I<sub>ring</sub> = <b>${Ir.toFixed(3)} kg·m²</b>).`, challenge: `Which reaches the bottom first on a ${s.th}° incline?`, readouts: [{ k: "I<sub>disc</sub>", v: Id.toFixed(3) + " kg·m²" }, { k: "I<sub>ring</sub>", v: Ir.toFixed(3) + " kg·m²" }] },
        { t: 1, cap: `Disc wins! <b>a<sub>disc</sub> = ${ad.toFixed(2)} m/s²</b> vs <b>a<sub>ring</sub> = ${ar.toFixed(2)} m/s²</b> (smaller I/mR² accelerates faster).`, readouts: [{ k: "a<sub>disc</sub>", v: ad.toFixed(2) + " m/s²" }, { k: "a<sub>ring</sub>", v: ar.toFixed(2) + " m/s²" }] }
      ];
    }
    const c = s.subcase === "ring" ? 1 : s.subcase === "sphere" ? 0.4 : 0.5;
    const I = c * s.m * s.R * s.R;
    const k = Math.sqrt(c) * s.R;
    const a = (9.81 * Math.sin(r)) / (1 + c);
    return [
      { t: 0, cap: `Inertia coefficient c = ${c} ⇒ <b>I = ${I.toFixed(3)} kg·m²</b>, gyration <b>k = ${k.toFixed(3)} m</b>.`, challenge: `Compute rolling acceleration a = <span class='frac'><span class='num'>g sinθ</span><span class='den'>1 + c</span></span>.`, readouts: [{ k: "Mass MOI I", v: I.toFixed(3) + " kg·m²" }, { k: "k", v: k.toFixed(3) + " m" }] },
      { t: 1, cap: `Rolling down ${s.th}° incline without slipping: <b>a = ${a.toFixed(2)} m/s²</b>.`, readouts: [{ k: "Accel a", v: a.toFixed(2) + " m/s²" }] }
    ];
  },
  draw: (ctx, W, H, s, f, animT) => {
    const r = s.th * Math.PI / 180;
    const x0 = 140, y0 = 310, len = 540;
    ctx.strokeStyle = "#475569"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x0, y0 - len * Math.tan(r) * 0.5); ctx.lineTo(x0 + len, y0); ctx.stroke();
    const drawRoller = (prog, color, isRing, label) => {
      const cx = x0 + 60 + prog * (len - 120);
      const cy = y0 - (len - (cx - x0)) * Math.tan(r) * 0.5 - 28;
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(prog * 12);
      ctx.strokeStyle = color;
      ctx.lineWidth = isRing ? 7 : 3;
      ctx.fillStyle = isRing ? "transparent" : "rgba(56,189,248,0.28)";
      ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(26, 0); ctx.stroke();
      ctx.restore();
      ctx.fillStyle = color; ctx.font = "700 12px 'JetBrains Mono'";
      ctx.fillText(label, cx - 28, cy - 36);
    };
    if (s.subcase === "both") {
      drawRoller((animT * 0.48) % 1, "#38BDF8", false, `Disc (${s.m}kg)`);
      drawRoller((animT * 0.34) % 1, "#FBBF24", true, `Ring (${s.m}kg)`);
    } else {
      const lbl = s.subcase === "ring" ? `Ring (${s.m}kg)` : s.subcase === "sphere" ? `Sphere (${s.m}kg)` : `Disc (${s.m}kg)`;
      drawRoller((animT * 0.45) % 1, s.subcase === "ring" ? "#FBBF24" : "#38BDF8", s.subcase === "ring", lbl);
    }
  }
});
