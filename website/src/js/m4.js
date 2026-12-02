/* Module 4 Interactive Labs */
createPhysicsBench("b-4-1", {
  params: [
    { k: "v", l: "Speed v (m/s)", min: 5, max: 60, step: 2, val: 20 },
    { k: "rho", l: "Radius ρ (m)", min: 20, max: 200, step: 10, val: 80 },
    { k: "at", l: "Tangential a<sub>t</sub>", min: -10, max: 10, step: 0.5, val: 2 },
    { k: "mu", l: "Friction μ<sub>s</sub>", min: 0.1, max: 1.0, step: 0.05, val: 0.6 }
  ],
  frames: s => {
    const an = (s.v * s.v) / s.rho;
    const atot = Math.hypot(s.at, an);
    const vmax = Math.sqrt(s.mu * 9.81 * s.rho);
    const skids = s.v > vmax;
    return [
      { t: 0, cap: `Normal acceleration a<sub>n</sub> = <span class="frac"><span class="num">v²</span><span class="den">ρ</span></span> = ${s.v}²/${s.rho} = <b>${an.toFixed(2)} m/s²</b> inward.`, challenge: `What is total acceleration |a| = √(a<sub>t</sub>² + a<sub>n</sub>²)?`, readouts: [{ k: "a<sub>n</sub>", v: an.toFixed(2) + " m/s²" }, { k: "a<sub>t</sub>", v: s.at.toFixed(2) + " m/s²" }] },
      { t: 1, cap: `Total |a| = <b>${atot.toFixed(2)} m/s²</b>. Max safe speed v<sub>max</sub> = √(μ<sub>s</sub> g ρ) = <b>${vmax.toFixed(1)} m/s</b> ⇒ <b>${skids ? "SKIDS OUTWARD!" : "SAFE GRIP"}</b>.`, readouts: [{ k: "Total |a|", v: atot.toFixed(2) + " m/s²" }, { k: "v<sub>max</sub>", v: vmax.toFixed(1) + " m/s" }, { k: "Status", v: skids ? "SKIDS" : "SAFE" }] }
    ];
  },
  draw: (ctx, W, H, s, f, animT) => {
    const cx = W / 2, cy = H / 2, R = 125;
    ctx.strokeStyle = "#334155"; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = "#64748B"; ctx.lineWidth = 1.5; ctx.setLineDash([8, 6]); ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    const ang = (animT * (s.v / 22)) % (Math.PI * 2);
    const px = cx + R * Math.cos(ang), py = cy + R * Math.sin(ang);
    ctx.fillStyle = "#38BDF8"; ctx.beginPath(); ctx.arc(px, py, 10, 0, Math.PI * 2); ctx.fill();
    drawVec(ctx, px, py, px + (cx - px) * 0.55, py + (cy - py) * 0.55, "#34D399", "a_n", 3);
    const tx = -Math.sin(ang), ty = Math.cos(ang);
    drawVec(ctx, px, py, px + tx * 65, py + ty * 65, "#FBBF24", "v", 3);
  }
});

createPhysicsBench("b-4-2", {
  subcases: [
    { id: "level", label: "Level Ground (h₀ = 0)" },
    { id: "cliff", label: "Elevated Cliff Launch (h₀ > 0)" },
    { id: "horizontal", label: "Horizontal Bomber Drop (α = 0°)" },
    { id: "incline_proj", label: "Projectile on Inclined Plane (β)" }
  ],
  params: [
    { k: "u", l: "Speed u (m/s)", min: 5, max: 120, step: 5, val: 35 },
    { k: "ang", l: "Launch α (°)", min: 0, max: 85, step: 5, val: 45 },
    { k: "h0", l: "Cliff h<sub>0</sub> (m)", min: 0, max: 200, step: 5, val: 0 },
    { k: "beta", l: "Plane β (°)", min: 0, max: 40, step: 5, val: 20 }
  ],
  frames: s => {
    const g = 9.81, r = (s.subcase === "horizontal" ? 0 : s.ang) * Math.PI / 180;
    const ux = s.u * Math.cos(r), uy = s.u * Math.sin(r);
    let T = 0, R = 0, Hmax = 0, cap = "";
    if (s.subcase === "incline_proj") {
      const rb = s.beta * Math.PI / 180;
      const diff = Math.max(0.05, r - rb);
      T = (2 * s.u * Math.sin(diff)) / (g * Math.cos(rb));
      R = ux * T / Math.cos(rb);
      Hmax = (uy * uy) / (2 * g);
      cap = `Inclined Plane (β=${s.beta}°): Flight Time <b>T = ${T.toFixed(2)} s</b>, Slant Range <b>R<sub>inc</sub> = ${R.toFixed(2)} m</b>.`;
    } else {
      const h = s.subcase === "level" ? 0 : Math.max(s.h0, 10);
      T = (uy + Math.sqrt(uy * uy + 2 * g * h)) / g;
      R = ux * T;
      Hmax = h + (uy * uy) / (2 * g);
      cap = `Flight time <b>T = ${T.toFixed(2)} s</b>, Max Height <b>H = ${Hmax.toFixed(2)} m</b>, Horizontal Range <b>R = ${R.toFixed(2)} m</b>.`;
    }
    return [
      { t: 0, cap: `Components: u<sub>x</sub> = ${ux.toFixed(2)} m/s (constant), u<sub>y</sub> = ${uy.toFixed(2)} m/s.`, challenge: `Compute Time of Flight T and Range R.`, readouts: [{ k: "u<sub>x</sub>", v: ux.toFixed(2) + " m/s" }, { k: "u<sub>y</sub>", v: uy.toFixed(2) + " m/s" }] },
      { t: 1, cap, readouts: [{ k: "Time T", v: T.toFixed(2) + " s" }, { k: "Max H", v: Hmax.toFixed(2) + " m" }, { k: "Range R", v: R.toFixed(2) + " m" }] }
    ];
  },
  draw: (ctx, W, H, s, f, animT) => {
    const g = 9.81, r = (s.subcase === "horizontal" ? 0 : s.ang) * Math.PI / 180;
    const ux = s.u * Math.cos(r), uy = s.u * Math.sin(r);
    const ox = 80, gy = 315;
    if (s.subcase === "incline_proj") {
      const rb = s.beta * Math.PI / 180;
      const diff = Math.max(0.05, r - rb);
      const T = (2 * s.u * Math.sin(diff)) / (g * Math.cos(rb));
      const xEnd = ux * T, yEnd = uy * T - 0.5 * g * T * T;
      const maxX = Math.max(xEnd * 1.15, 30), maxY = Math.max(yEnd + 20, (uy * uy) / (2 * g) + 10, 20);
      const sc = Math.min(680 / maxX, 230 / maxY);
      ctx.fillStyle = "rgba(56,189,248,0.12)"; ctx.strokeStyle = "#475569"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(ox, gy); ctx.lineTo(ox + 700, gy); ctx.lineTo(ox + 700, gy - 700 * Math.tan(rb)); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#34D399"; ctx.lineWidth = 2.5; ctx.beginPath();
      for (let i = 0; i <= 60; i++) {
        const ti = (i / 60) * T;
        const x = ox + ux * ti * sc, y = gy - (uy * ti - 0.5 * g * ti * ti) * sc;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      const curT = ((animT * 0.5) % 1) * T;
      ctx.fillStyle = "#FBBF24"; ctx.beginPath(); ctx.arc(ox + ux * curT * sc, gy - (uy * curT - 0.5 * g * curT * curT) * sc, 8, 0, 7); ctx.fill();
    } else {
      const h = s.subcase === "level" ? 0 : Math.max(s.h0, 10);
      const T = (uy + Math.sqrt(uy * uy + 2 * g * h)) / g;
      const R = ux * T, Hmax = h + (uy * uy) / (2 * g);
      const sc = Math.min(680 / Math.max(R, 20), 230 / Math.max(Hmax, 15));
      ctx.strokeStyle = "#475569"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(40, gy); ctx.lineTo(W - 40, gy); ctx.stroke();
      if (h > 0) {
        ctx.fillStyle = "rgba(148,163,184,0.2)"; ctx.fillRect(40, gy - h * sc, ox - 40, h * sc);
      }
      ctx.strokeStyle = "#38BDF8"; ctx.lineWidth = 2.5; ctx.beginPath();
      for (let i = 0; i <= 60; i++) {
        const ti = (i / 60) * T;
        const x = ox + ux * ti * sc, y = gy - (h + uy * ti - 0.5 * g * ti * ti) * sc;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      const curT = ((animT * 0.5) % 1) * T;
      ctx.fillStyle = "#FBBF24"; ctx.beginPath(); ctx.arc(ox + ux * curT * sc, gy - (h + uy * curT - 0.5 * g * curT * curT) * sc, 8, 0, 7); ctx.fill();
    }
  }
});

createPhysicsBench("b-4-3", {
  params: [
    { k: "N0", l: "Init N<sub>0</sub> (RPM)", min: 0, max: 1500, step: 30, val: 120 },
    { k: "alpha", l: "α (rad/s²)", min: -10, max: 15, step: 0.5, val: 3 },
    { k: "t", l: "Time t (s)", min: 1, max: 30, step: 1, val: 8 },
    { k: "r", l: "Radius r (m)", min: 0.1, max: 2, step: 0.1, val: 0.5 }
  ],
  frames: s => {
    const w0 = (2 * Math.PI * s.N0) / 60;
    const wf = Math.max(0, w0 + s.alpha * s.t);
    const th = w0 * s.t + 0.5 * s.alpha * s.t * s.t;
    const revs = Math.max(0, th / (2 * Math.PI));
    const vRim = wf * s.r;
    return [
      { t: 0, cap: `Initial ω<sub>0</sub> = 2π(${s.N0})/60 = <b>${w0.toFixed(2)} rad/s</b>.`, challenge: `Compute final ω = ω<sub>0</sub> + αt and revolutions θ / 2π.`, readouts: [{ k: "ω<sub>0</sub>", v: w0.toFixed(2) + " rad/s" }] },
      { t: 1, cap: `At t = ${s.t} s: <b>ω = ${wf.toFixed(2)} rad/s</b>, <b>${revs.toFixed(1)} revs</b>, rim speed <b>v = ${vRim.toFixed(2)} m/s</b>.`, readouts: [{ k: "Final ω", v: wf.toFixed(2) + " rad/s" }, { k: "Revs", v: revs.toFixed(1) }, { k: "Rim v", v: vRim.toFixed(2) + " m/s" }] }
    ];
  },
  draw: (ctx, W, H, s, f, animT) => {
    const cx = W / 2, cy = H / 2, R = 115;
    const w0 = (2 * Math.PI * s.N0) / 60;
    const ang = (w0 * animT * 0.25 + 0.5 * s.alpha * animT * animT * 0.1) % (Math.PI * 2);
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang);
    ctx.fillStyle = "rgba(56,189,248,0.18)"; ctx.strokeStyle = "#38BDF8"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(R * Math.cos(a), R * Math.sin(a)); ctx.stroke();
    }
    ctx.fillStyle = "#FBBF24"; ctx.beginPath(); ctx.arc(R, 0, 8, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
});

createPhysicsBench("b-4-4", {
  params: [
    { k: "md", l: "Drum m<sub>d</sub> (kg)", min: 50, max: 2000, step: 50, val: 800 },
    { k: "R", l: "Radius R (m)", min: 0.2, max: 3, step: 0.1, val: 1.2 },
    { k: "tau", l: "Torque τ (N·m)", min: 500, max: 100000, step: 500, val: 60000 },
    { k: "mL", l: "Load m<sub>L</sub> (kg)", min: 50, max: 5000, step: 50, val: 3000 }
  ],
  frames: s => {
    const g = 9.81;
    const Id = 0.5 * s.md * s.R * s.R;
    const alpha = (s.tau - s.mL * g * s.R) / (Id + s.mL * s.R * s.R);
    const a = alpha * s.R;
    const T = s.mL * (g + a);
    return [
      { t: 0, cap: `Solid drum I<sub>d</sub> = ½m<sub>d</sub> R² = <b>${Id.toFixed(1)} kg·m²</b>. Coupled equation: τ − m<sub>L</sub> g R = (I<sub>d</sub> + m<sub>L</sub> R²) α.`, challenge: `Solve angular acceleration α, linear acceleration a = Rα, and cable tension T.`, readouts: [{ k: "Drum I<sub>d</sub>", v: Id.toFixed(1) + " kg·m²" }] },
      { t: 1, cap: `<b>α = ${alpha.toFixed(3)} rad/s²</b>, load accel <b>a = ${a.toFixed(2)} m/s²</b>, tension <b>T = ${(T / 1000).toFixed(2)} kN</b>.`, readouts: [{ k: "α", v: alpha.toFixed(3) + " rad/s²" }, { k: "Load a", v: a.toFixed(2) + " m/s²" }, { k: "Tension T", v: (T / 1000).toFixed(2) + " kN" }] }
    ];
  },
  draw: (ctx, W, H, s, f, animT) => {
    const cx = W / 2 - 40, cy = 120, R = 68;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(animT * 1.4);
    ctx.fillStyle = "rgba(167,139,250,0.22)"; ctx.strokeStyle = "#A78BFA"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-R, 0); ctx.lineTo(R, 0); ctx.stroke();
    ctx.restore();
    const ly = 260 - ((animT * 28) % 45);
    ctx.strokeStyle = "#94A3B8"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx + R, cy); ctx.lineTo(cx + R, ly); ctx.stroke();
    ctx.fillStyle = "#34D399"; ctx.fillRect(cx + R - 30, ly, 60, 50);
    ctx.fillStyle = "#0B1120"; ctx.font = "700 12px 'JetBrains Mono'"; ctx.fillText(s.mL + "kg", cx + R - 22, ly + 29);
    drawVec(ctx, cx + R + 45, ly + 40, cx + R + 45, ly - 20, "#FBBF24", "T ↑", 3);
  }
});
