/* Module 3 Interactive Labs */
createPhysicsBench("b-3-1", {
  params: [
    { k: "u", l: "Initial u (m/s)", min: 0, max: 60, step: 2, val: 10 },
    { k: "a", l: "Accel a (m/s²)", min: -15, max: 15, step: 1, val: 4 },
    { k: "t", l: "Time t (s)", min: 1, max: 15, step: 1, val: 5 }
  ],
  frames: s => {
    const v = s.u + s.a * s.t;
    const dist = s.u * s.t + 0.5 * s.a * s.t * s.t;
    return [
      { t: 0, cap: `Initial velocity u = ${s.u} m/s, constant acceleration a = ${s.a} m/s².`, challenge: `Predict final velocity v = u + at at t = ${s.t} s.`, readouts: [{ k: "u", v: s.u + " m/s" }, { k: "a", v: s.a + " m/s²" }] },
      { t: 1, cap: `At t = ${s.t} s: <b>v = ${v.toFixed(2)} m/s</b>, displacement <b>s = ${dist.toFixed(2)} m</b>.`, readouts: [{ k: "Final v", v: v.toFixed(2) + " m/s" }, { k: "Displacement s", v: dist.toFixed(2) + " m" }] }
    ];
  },
  draw: (ctx, W, H, s, f, animT) => {
    const padL = 70, trackY = 100, trackW = 720;
    ctx.strokeStyle = "#475569"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(padL, trackY); ctx.lineTo(padL + trackW, trackY); ctx.stroke();
    const prog = (animT * 0.4) % 1;
    const px = padL + 30 + prog * (trackW - 60);
    ctx.fillStyle = "#38BDF8"; ctx.beginPath(); ctx.roundRect(px - 22, trackY - 30, 44, 28, 6); ctx.fill();
    // v-t graph below
    const gx = 90, gy = 310, gw = 680, gh = 140;
    ctx.strokeStyle = "#64748B"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(gx, gy - gh); ctx.lineTo(gx, gy); ctx.lineTo(gx + gw, gy); ctx.stroke();
    const vEnd = s.u + s.a * s.t;
    const maxV = Math.max(20, Math.abs(s.u), Math.abs(vEnd));
    const y0 = gy - (Math.max(0, s.u) / maxV) * (gh - 20);
    const y1 = gy - (Math.max(0, vEnd) / maxV) * (gh - 20);
    ctx.fillStyle = "rgba(56,189,248,0.18)";
    ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx, y0); ctx.lineTo(gx + gw, y1); ctx.lineTo(gx + gw, gy); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#34D399"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(gx, y0); ctx.lineTo(gx + gw, y1); ctx.stroke();
    ctx.fillStyle = "#F1F5F9"; ctx.font = "700 12px 'JetBrains Mono'";
    ctx.fillText(`v-t Graph (Area = s = ${(s.u * s.t + 0.5 * s.a * s.t * s.t).toFixed(1)} m)`, gx + 12, gy - gh + 16);
  }
});

createPhysicsBench("b-3-2", {
  params: [
    { k: "m", l: "Mass m (kg)", min: 5, max: 500, step: 5, val: 50 },
    { k: "P", l: "Pull P (N)", min: 0, max: 2000, step: 25, val: 450 },
    { k: "th", l: "Incline θ (°)", min: 0, max: 50, step: 5, val: 20 },
    { k: "mu", l: "Friction μ<sub>k</sub>", min: 0, max: 0.6, step: 0.05, val: 0.2 }
  ],
  frames: s => {
    const g = 9.81, r = s.th * Math.PI / 180;
    const N = s.m * g * Math.cos(r);
    const Fk = s.mu * N;
    const Wsin = s.m * g * Math.sin(r);
    const Fnet = s.P > 0 ? (s.P - Wsin - Fk) : (Wsin - Fk);
    const a = Fnet / s.m;
    return [
      { t: 0, cap: `Normal N = mg cos(${s.th}°) = <b>${N.toFixed(1)} N</b>, Kinetic friction F<sub>k</sub> = μ<sub>k</sub> N = <b>${Fk.toFixed(1)} N</b>.`, challenge: `Compute net force ΣF<sub>∥</sub> and acceleration a = <span class='frac'><span class='num'>ΣF<sub>∥</sub></span><span class='den'>m</span></span>.`, readouts: [{ k: "N", v: N.toFixed(1) + " N" }, { k: "F<sub>k</sub>", v: Fk.toFixed(1) + " N" }] },
      { t: 1, cap: `ΣF<sub>∥</sub> = ${Fnet.toFixed(1)} N ⇒ Acceleration <b>a = ${a.toFixed(2)} m/s²</b>.`, readouts: [{ k: "ΣF<sub>∥</sub>", v: Fnet.toFixed(1) + " N" }, { k: "Accel a", v: a.toFixed(2) + " m/s²" }] }
    ];
  },
  draw: (ctx, W, H, s, f, animT) => {
    const r = s.th * Math.PI / 180;
    const x0 = 140, y0 = 300, len = 520;
    ctx.fillStyle = "rgba(167,139,250,0.14)"; ctx.strokeStyle = "#475569"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + len, y0); ctx.lineTo(x0 + len, y0 - len * Math.tan(r) * 0.55); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.save();
    const prog = (animT * 0.35) % 1;
    const cx = x0 + 120 + prog * 240, cy = y0 - (cx - x0) * Math.tan(r) * 0.55;
    ctx.translate(cx, cy); ctx.rotate(-Math.atan(Math.tan(r) * 0.55));
    ctx.fillStyle = "#A78BFA"; ctx.fillRect(-32, -38, 64, 38);
    ctx.fillStyle = "#0B1120"; ctx.font = "700 12px 'JetBrains Mono'";
    ctx.fillText(s.m + "kg", -20, -14);
    if (s.P > 0) drawVec(ctx, 32, -19, 105, -19, "#34D399", `P=${s.P}N`, 3);
    drawVec(ctx, 0, -19, 0, -90, "#38BDF8", "N", 3);
    ctx.restore();
  }
});

createPhysicsBench("b-3-3", {
  subcases: [
    { id: "up", label: "Accelerating Upward (a ↑)" },
    { id: "down", label: "Accelerating Downward (a ↓)" }
  ],
  params: [
    { k: "m", l: "Mass m (kg)", min: 50, max: 2000, step: 50, val: 800 },
    { k: "a", l: "Accel a (m/s²)", min: 0, max: 9.8, step: 0.5, val: 2.5 }
  ],
  frames: s => {
    const g = 9.81, W = s.m * g, Fin = s.m * s.a;
    const R = s.subcase === "up" ? (W + Fin) : (W - Fin);
    return [
      { t: 0, cap: `Real weight mg = <b>${W.toFixed(1)} N</b>. D'Alembert inertia force ma = <b>${Fin.toFixed(1)} N</b> acts ${s.subcase === "up" ? "DOWNWARD" : "UPWARD"}.`, challenge: `Find cable tension / apparent weight R.`, readouts: [{ k: "mg", v: W.toFixed(1) + " N" }, { k: "Inertia ma", v: Fin.toFixed(1) + " N" }] },
      { t: 1, cap: `Equivalent static equilibrium: <b>R = ${R.toFixed(1)} N</b> (${(R / 1000).toFixed(2)} kN).`, readouts: [{ k: "Tension R", v: R.toFixed(1) + " N" }] }
    ];
  },
  draw: (ctx, W, H, s, f, animT) => {
    const cx = W / 2, dy = s.subcase === "up" ? -((animT * 35) % 40) : ((animT * 35) % 40);
    const cy = 175 + dy;
    ctx.strokeStyle = "#94A3B8"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx, 20); ctx.lineTo(cx, cy - 55); ctx.stroke();
    ctx.strokeStyle = "#38BDF8"; ctx.fillStyle = "rgba(56,189,248,0.16)"; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.roundRect(cx - 65, cy - 55, 130, 110, 10); ctx.fill(); ctx.stroke();
    drawVec(ctx, cx, cy - 55, cx, cy - 125, "#34D399", "T / R", 4);
    drawVec(ctx, cx - 18, cy + 10, cx - 18, cy + 95, "#FBBF24", "mg", 3);
    const inDir = s.subcase === "up" ? 1 : -1;
    drawVec(ctx, cx + 24, cy, cx + 24, cy + inDir * 65, "#FB7185", "ma (inertia)", 3);
  }
});

createPhysicsBench("b-3-4", {
  subcases: [
    { id: "atwood", label: "Atwood Pulley (m₁ vs m₂)" },
    { id: "table", label: "Table m₁ + Hanging m₂" },
    { id: "incline_back", label: "Back-to-Back Inclines (θ₁↓, θ₂↑)" },
    { id: "movable_2", label: "2-Pulley Movable (2:1)" },
    { id: "three_pulley", label: "3-Pulley Compound (3:1)" }
  ],
  params: [
    { k: "m1", l: "Mass m<sub>1</sub> (kg)", min: 5, max: 500, step: 5, val: 50 },
    { k: "m2", l: "Mass m<sub>2</sub> (kg)", min: 5, max: 500, step: 5, val: 30 },
    { k: "mu", l: "Friction μ<sub>k</sub>", min: 0, max: 0.6, step: 0.05, val: 0 },
    { k: "th1", l: "Incline θ<sub>1</sub> (°)", min: 5, max: 60, step: 5, val: 30 },
    { k: "th2", l: "Incline θ<sub>2</sub> (°)", min: 5, max: 60, step: 5, val: 20 }
  ],
  frames: s => {
    const g = 9.81;
    let a1 = 0, a2 = 0, T = 0, note = "";
    if (s.subcase === "atwood") {
      a1 = a2 = ((s.m1 - s.m2) * g) / (s.m1 + s.m2);
      T = (2 * s.m1 * s.m2 * g) / (s.m1 + s.m2);
      note = `Atwood: m<sub>1</sub> accelerates ${a1 >= 0 ? "down" : "up"} with a = <b>${Math.abs(a1).toFixed(2)} m/s²</b>.`;
    } else if (s.subcase === "table") {
      a1 = a2 = Math.max(0, (s.m2 - s.mu * s.m1) * g / (s.m1 + s.m2));
      T = s.m2 * (g - a1);
      note = `Table + Hanging: a = <b>${a1.toFixed(2)} m/s²</b>, T = <b>${T.toFixed(1)} N</b>.`;
    } else if (s.subcase === "incline_back") {
      const r1 = s.th1 * Math.PI / 180, r2 = s.th2 * Math.PI / 180;
      const drive = s.m1 * g * Math.sin(r1) - s.m2 * g * Math.sin(r2);
      const fric = s.mu * g * (s.m1 * Math.cos(r1) + s.m2 * Math.cos(r2));
      a1 = a2 = Math.max(0, (drive - fric) / (s.m1 + s.m2));
      T = s.m2 * (g * Math.sin(r2) + s.mu * g * Math.cos(r2) + a2);
      note = `Back-to-Back Inclines (${s.th1}°↓ / ${s.th2}°↑): a = <b>${a1.toFixed(2)} m/s²</b>, T = <b>${T.toFixed(1)} N</b>.`;
    } else if (s.subcase === "movable_2") {
      a1 = ((s.m1 - 2 * s.m2) * g) / (s.m1 + 4 * s.m2);
      a2 = 2 * a1;
      T = s.m2 * (g + a2);
      note = `2-Pulley (2:1): a<sub>1</sub> = <b>${a1.toFixed(2)} m/s²</b>, a<sub>2</sub> = 2a<sub>1</sub> = <b>${a2.toFixed(2)} m/s²</b>, T = <b>${T.toFixed(1)} N</b>.`;
    } else {
      a1 = ((s.m1 - 3 * s.m2) * g) / (s.m1 + 9 * s.m2);
      a2 = 3 * a1;
      T = s.m2 * (g + a2);
      note = `3-Pulley (3:1): a<sub>1</sub> = <b>${a1.toFixed(2)} m/s²</b>, a<sub>2</sub> = 3a<sub>1</sub> = <b>${a2.toFixed(2)} m/s²</b>, T = <b>${T.toFixed(1)} N</b>.`;
    }
    return [
      { t: 0, cap: `Draw separate FBDs for m<sub>1</sub> = ${s.m1} kg and m<sub>2</sub> = ${s.m2} kg with string constraint.`, challenge: `What is the acceleration ratio a<sub>1</sub> : a<sub>2</sub> and cable tension T?`, readouts: [{ k: "m<sub>1</sub>", v: s.m1 + " kg" }, { k: "m<sub>2</sub>", v: s.m2 + " kg" }] },
      { t: 1, cap: note, readouts: [{ k: "a<sub>1</sub>", v: a1.toFixed(2) + " m/s²" }, { k: "a<sub>2</sub>", v: a2.toFixed(2) + " m/s²" }, { k: "Tension T", v: T.toFixed(1) + " N" }] }
    ];
  },
  draw: (ctx, W, H, s, f, animT) => {
    const off = ((animT * 28) % 42);
    if (s.subcase === "atwood") {
      const px = W / 2, py = 75;
      ctx.strokeStyle = "#94A3B8"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(px, py, 32, 0, 7); ctx.stroke();
      const y1 = 180 + (s.m1 >= s.m2 ? off : -off), y2 = 180 + (s.m1 >= s.m2 ? -off : off);
      ctx.beginPath(); ctx.moveTo(px - 32, py); ctx.lineTo(px - 32, y1); ctx.moveTo(px + 32, py); ctx.lineTo(px + 32, y2); ctx.stroke();
      ctx.fillStyle = "#38BDF8"; ctx.fillRect(px - 58, y1, 52, 48);
      ctx.fillStyle = "#A78BFA"; ctx.fillRect(px + 6, y2, 52, 48);
      ctx.fillStyle = "#0B1120"; ctx.font = "700 12px 'JetBrains Mono'";
      ctx.fillText(s.m1 + "kg", px - 49, y1 + 28); ctx.fillText(s.m2 + "kg", px + 14, y2 + 28);
    } else if (s.subcase === "table") {
      ctx.fillStyle = "#1E293B"; ctx.fillRect(140, 175, 420, 120);
      ctx.strokeStyle = "#94A3B8"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(568, 165, 18, 0, 7); ctx.stroke();
      const x1 = 230 + off, y2 = 220 + off;
      ctx.beginPath(); ctx.moveTo(x1 + 55, 155); ctx.lineTo(568, 147); ctx.moveTo(586, 165); ctx.lineTo(586, y2); ctx.stroke();
      ctx.fillStyle = "#38BDF8"; ctx.fillRect(x1, 130, 58, 45);
      ctx.fillStyle = "#FBBF24"; ctx.fillRect(560, y2, 58, 46);
      ctx.fillStyle = "#0B1120"; ctx.font = "700 11px 'JetBrains Mono'";
      ctx.fillText(`m₁:${s.m1}kg`, x1 + 4, 156); ctx.fillText(`m₂:${s.m2}kg`, 564, y2 + 27);
    } else if (s.subcase === "incline_back") {
      const peakX = W / 2, peakY = 95, baseY = 305;
      ctx.fillStyle = "rgba(56,189,248,0.12)"; ctx.strokeStyle = "#64748B"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(140, baseY); ctx.lineTo(peakX, peakY); ctx.lineTo(720, baseY); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#FBBF24"; ctx.beginPath(); ctx.arc(peakX, peakY - 12, 14, 0, 7); ctx.stroke();
      const t1 = 0.45 + (off / 160), t2 = 0.55 - (off / 160);
      const x1 = peakX - (peakX - 140) * t1, y1 = peakY + (baseY - peakY) * t1;
      const x2 = peakX + (720 - peakX) * t2, y2 = peakY + (baseY - peakY) * t2;
      ctx.strokeStyle = "#CBD5E1"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x1, y1 - 14); ctx.lineTo(peakX, peakY - 24); ctx.lineTo(x2, y2 - 14); ctx.stroke();
      ctx.fillStyle = "#38BDF8"; ctx.fillRect(x1 - 26, y1 - 36, 52, 28);
      ctx.fillStyle = "#A78BFA"; ctx.fillRect(x2 - 26, y2 - 36, 52, 28);
      ctx.fillStyle = "#0B1120"; ctx.font = "700 10.5px 'JetBrains Mono'";
      ctx.fillText(`m₁:${s.m1}`, x1 - 21, y1 - 18); ctx.fillText(`m₂:${s.m2}`, x2 - 21, y2 - 18);
    } else if (s.subcase === "movable_2") {
      ctx.strokeStyle = "#64748B"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(180, 35); ctx.lineTo(680, 35); ctx.stroke();
      const y1 = 155 + off * 0.5, y2 = 215 - off;
      ctx.strokeStyle = "#38BDF8"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(320, y1, 28, 0, 7); ctx.stroke();
      ctx.strokeStyle = "#FBBF24"; ctx.beginPath(); ctx.arc(510, 75, 24, 0, 7); ctx.stroke();
      ctx.strokeStyle = "#CBD5E1"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(292, 35); ctx.lineTo(292, y1); ctx.moveTo(348, y1); ctx.lineTo(486, 75); ctx.moveTo(534, 75); ctx.lineTo(534, y2); ctx.stroke();
      ctx.fillStyle = "#38BDF8"; ctx.fillRect(288, y1 + 38, 64, 46);
      ctx.fillStyle = "#A78BFA"; ctx.fillRect(504, y2, 62, 46);
      ctx.fillStyle = "#0B1120"; ctx.font = "700 11px 'JetBrains Mono'";
      ctx.fillText(`m₁:${s.m1}kg`, 294, y1 + 65); ctx.fillText(`m₂:${s.m2}kg`, 509, y2 + 27);
    } else {
      ctx.strokeStyle = "#64748B"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(160, 35); ctx.lineTo(700, 35); ctx.stroke();
      const dir = (s.m1 >= 3 * s.m2) ? 1 : -1;
      const y1 = 160 + dir * off * 0.33, y2 = 205 - dir * off;
      ctx.strokeStyle = "#FBBF24"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(285, 70, 20, 0, 7); ctx.stroke();
      ctx.beginPath(); ctx.arc(520, 70, 20, 0, 7); ctx.stroke();
      ctx.strokeStyle = "#38BDF8"; ctx.beginPath(); ctx.arc(325, y1, 22, 0, 7); ctx.stroke();
      ctx.strokeStyle = "#CBD5E1"; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(265, 35); ctx.lineTo(265, 70);
      ctx.moveTo(265, 70); ctx.lineTo(265, y1 + 36);
      ctx.moveTo(305, 70); ctx.lineTo(303, y1);
      ctx.moveTo(347, y1); ctx.lineTo(500, 70);
      ctx.moveTo(540, 70); ctx.lineTo(540, y2);
      ctx.stroke();
      ctx.fillStyle = "#38BDF8"; ctx.fillRect(275, y1 + 36, 74, 44);
      ctx.fillStyle = "#34D399"; ctx.fillRect(508, y2, 66, 44);
      ctx.fillStyle = "#0B1120"; ctx.font = "700 11px 'JetBrains Mono'";
      ctx.fillText(`m₁:${s.m1}kg`, 284, y1 + 62); ctx.fillText(`m₂:${s.m2}kg`, 514, y2 + 26);
    }
  }
});
