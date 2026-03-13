"use client";

import { useEffect, useRef } from "react";

interface Via {
  x: number;
  y: number;
  r: number;
  layer: number;
}

interface Chip {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  padRows: number;
  padCols: number;
  glow: number;
}

interface Trace {
  pts: { x: number; y: number }[];
  w: number;
  layer: number;
}

interface SMD {
  x: number;
  y: number;
  w: number;
  h: number;
  rot: number;
}

interface Pulse {
  traceIdx: number;
  t: number;
  speed: number;
  alpha: number;
  size: number;
  hue: number; // 0=green, 1=cyan
}

// Seeded pseudo-random
const sr = (s: number) => {
  const x = Math.sin(s * 9301 + 49297) * 49297;
  return x - Math.floor(x);
};

export default function CircuitBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf: number;
    let vias: Via[] = [];
    let chips: Chip[] = [];
    let traces: Trace[] = [];
    let smds: SMD[] = [];
    let pulses: Pulse[] = [];
    let time = 0;
    let W = 0, H = 0;

    // Colors
    const G = [53, 165, 51]; // green
    const C = [14, 214, 167]; // cyan
    const A = [100, 200, 80]; // accent

    const onMouse = (e: MouseEvent) => {
      mouseRef.current.tx = (e.clientX / W - 0.5) * 2;
      mouseRef.current.ty = (e.clientY / H - 0.5) * 2;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = W + "px";
      canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      generate();
    };

    const generate = () => {
      vias = [];
      chips = [];
      traces = [];
      smds = [];
      pulses = [];

      // -- CHIPS --
      const chipDefs = [
        "A17 PRO", "NAND 256G", "PMU 338S", "U2 TRISTAR",
        "BBPMU", "WiFi BCM", "NFC 80V18", "AUDIO 338S",
        "PMIC", "LPDDR5", "BASEBAND", "RF FEM",
        "USB-C MUX", "DISPLAY IC", "TOUCH 343S", "ACCEL",
        "POWER AMP", "ENVELOPE", "WTR5975", "THERMO",
      ];
      const chipCount = Math.max(8, Math.floor((W * H) / 100000));
      for (let i = 0; i < chipCount; i++) {
        const s = i * 137;
        const isMain = i < 3;
        const cw = isMain ? 80 + sr(s) * 50 : 25 + sr(s) * 35;
        const ch = isMain ? 70 + sr(s + 1) * 40 : 18 + sr(s + 1) * 25;
        chips.push({
          x: sr(s + 2) * W,
          y: sr(s + 3) * H,
          w: cw, h: ch,
          label: chipDefs[i % chipDefs.length],
          padRows: Math.floor(ch / 5),
          padCols: Math.floor(cw / 5),
          glow: sr(s + 4),
        });
      }

      // -- VIAS -- dense like real Apple board
      const viaCount = Math.max(80, Math.floor((W * H) / 5000));
      for (let i = 0; i < viaCount; i++) {
        const s = i * 251 + 100;
        vias.push({
          x: sr(s) * W,
          y: sr(s + 1) * H,
          r: sr(s + 2) > 0.85 ? 3 : sr(s + 2) > 0.5 ? 1.8 : 1,
          layer: sr(s + 3) > 0.5 ? 0 : 1,
        });
      }

      // -- SMD COMPONENTS -- very dense
      const smdCount = Math.max(60, Math.floor((W * H) / 8000));
      for (let i = 0; i < smdCount; i++) {
        const s = i * 373 + 200;
        smds.push({
          x: sr(s) * W,
          y: sr(s + 1) * H,
          w: 4 + sr(s + 2) * 8,
          h: 2 + sr(s + 3) * 4,
          rot: sr(s + 4) > 0.5 ? 0 : Math.PI / 2,
        });
      }

      // -- TRACES -- connect everything
      // Chip to nearby vias
      for (let i = 0; i < chips.length; i++) {
        const chip = chips[i];
        const nearby = vias
          .map((v, idx) => ({ idx, d: Math.hypot(v.x - chip.x, v.y - chip.y) }))
          .filter((v) => v.d < 250)
          .sort((a, b) => a.d - b.d)
          .slice(0, 8);

        for (const nv of nearby) {
          const v = vias[nv.idx];
          const padX = chip.x - chip.w / 2 + sr(i * 50 + nv.idx) * chip.w;
          const padY = chip.y - chip.h / 2 + sr(i * 50 + nv.idx + 1) * chip.h;
          traces.push(makeTrace(padX, padY, v.x, v.y, i * 100 + nv.idx));
        }
      }

      // Via to via buses
      for (let i = 0; i < vias.length - 1; i += 2) {
        let best = -1, bestD = 180;
        for (let j = i + 1; j < Math.min(i + 15, vias.length); j++) {
          const d = Math.hypot(vias[j].x - vias[i].x, vias[j].y - vias[i].y);
          if (d < bestD) { bestD = d; best = j; }
        }
        if (best >= 0) {
          traces.push(makeTrace(vias[i].x, vias[i].y, vias[best].x, vias[best].y, i * 77));
        }
      }

      // Parallel bus traces (like data buses on real PCB)
      for (let b = 0; b < 6; b++) {
        const s = b * 999;
        const startX = sr(s) * W;
        const startY = sr(s + 1) * H;
        const endX = sr(s + 2) * W;
        const endY = sr(s + 3) * H;
        for (let lane = 0; lane < 4; lane++) {
          const offset = lane * 3;
          traces.push(makeTrace(
            startX + offset, startY + offset,
            endX + offset, endY + offset,
            s + lane
          ));
        }
      }

      // Spawn pulses
      for (let i = 0; i < Math.min(traces.length * 0.2, 35); i++) {
        spawnPulse();
      }
    };

    const makeTrace = (x1: number, y1: number, x2: number, y2: number, seed: number): Trace => {
      const pts: { x: number; y: number }[] = [{ x: x1, y: y1 }];
      const style = sr(seed + 50);

      if (style < 0.35) {
        // L-bend
        pts.push({ x: x2, y: y1 });
      } else if (style < 0.6) {
        // Z-route with 45deg
        const mx = x1 + (x2 - x1) * 0.4;
        const my = y1 + (y2 - y1) * 0.6;
        pts.push({ x: mx, y: y1 });
        pts.push({ x: mx + (y2 - y1) * 0.15, y: my });
        pts.push({ x: x2, y: my });
      } else {
        // Staircase
        const mid1 = 0.33, mid2 = 0.66;
        pts.push({ x: x1 + (x2 - x1) * mid1, y: y1 });
        pts.push({ x: x1 + (x2 - x1) * mid1, y: y1 + (y2 - y1) * 0.5 });
        pts.push({ x: x1 + (x2 - x1) * mid2, y: y1 + (y2 - y1) * 0.5 });
        pts.push({ x: x1 + (x2 - x1) * mid2, y: y2 });
      }
      pts.push({ x: x2, y: y2 });

      return { pts, w: sr(seed + 70) > 0.75 ? 1.2 : 0.5, layer: sr(seed + 80) > 0.5 ? 0 : 1 };
    };

    const spawnPulse = () => {
      if (traces.length === 0) return;
      pulses.push({
        traceIdx: Math.floor(Math.random() * traces.length),
        t: 0,
        speed: 0.003 + Math.random() * 0.008,
        alpha: 0.4 + Math.random() * 0.6,
        size: 8 + Math.random() * 12,
        hue: Math.random() > 0.35 ? 0 : 1,
      });
    };

    const tracePos = (trace: Trace, t: number): { x: number; y: number } => {
      const p = trace.pts;
      let total = 0;
      const segs: number[] = [];
      for (let i = 1; i < p.length; i++) {
        const l = Math.hypot(p[i].x - p[i - 1].x, p[i].y - p[i - 1].y);
        segs.push(l);
        total += l;
      }
      const target = t * total;
      let acc = 0;
      for (let i = 0; i < segs.length; i++) {
        if (acc + segs[i] >= target) {
          const f = (target - acc) / segs[i];
          return {
            x: p[i].x + (p[i + 1].x - p[i].x) * f,
            y: p[i].y + (p[i + 1].y - p[i].y) * f,
          };
        }
        acc += segs[i];
      }
      return p[p.length - 1];
    };

    const rgba = (c: number[], a: number) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

    const animate = () => {
      time += 0.016;

      // Smooth mouse parallax
      const m = mouseRef.current;
      m.x += (m.tx - m.x) * 0.03;
      m.y += (m.ty - m.y) * 0.03;
      const px = m.x * 8; // parallax offset
      const py = m.y * 8;

      ctx.clearRect(0, 0, W, H);
      ctx.save();

      // ===== LAYER 0: Ground plane grid =====
      ctx.strokeStyle = rgba(G, 0.035);
      ctx.lineWidth = 0.3;
      for (let x = 0; x < W; x += 24) {
        ctx.beginPath(); ctx.moveTo(x + px * 0.2, 0); ctx.lineTo(x + px * 0.2, H); ctx.stroke();
      }
      for (let y = 0; y < H; y += 24) {
        ctx.beginPath(); ctx.moveTo(0, y + py * 0.2); ctx.lineTo(W, y + py * 0.2); ctx.stroke();
      }

      // ===== LAYER 1: Copper pour zones =====
      for (let i = 0; i < 5; i++) {
        const s = i * 777;
        const cx = sr(s) * W + px * 0.3;
        const cy = sr(s + 1) * H + py * 0.3;
        const rr = 100 + sr(s + 2) * 150;
        ctx.strokeStyle = rgba(G, 0.04);
        ctx.lineWidth = 0.5;
        ctx.setLineDash([4, 6]);
        ctx.beginPath();
        ctx.arc(cx, cy, rr, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Hatching inside pour
        ctx.strokeStyle = rgba(G, 0.015);
        ctx.lineWidth = 0.3;
        for (let d = -rr; d < rr; d += 8) {
          ctx.beginPath();
          ctx.moveTo(cx + d, cy - rr);
          ctx.lineTo(cx + d, cy + rr);
          ctx.stroke();
        }
      }

      // ===== LAYER 2: Inner traces =====
      for (const tr of traces) {
        if (tr.layer !== 1) continue;
        ctx.strokeStyle = rgba(G, 0.12);
        ctx.lineWidth = tr.w;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(tr.pts[0].x + px * 0.4, tr.pts[0].y + py * 0.4);
        for (let i = 1; i < tr.pts.length; i++) {
          ctx.lineTo(tr.pts[i].x + px * 0.4, tr.pts[i].y + py * 0.4);
        }
        ctx.stroke();
      }

      // ===== LAYER 3: Top copper traces =====
      for (const tr of traces) {
        if (tr.layer !== 0) continue;
        ctx.strokeStyle = rgba(G, 0.22);
        ctx.lineWidth = tr.w;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(tr.pts[0].x + px * 0.6, tr.pts[0].y + py * 0.6);
        for (let i = 1; i < tr.pts.length; i++) {
          ctx.lineTo(tr.pts[i].x + px * 0.6, tr.pts[i].y + py * 0.6);
        }
        ctx.stroke();
      }

      // ===== LAYER 4: SMD components =====
      for (const smd of smds) {
        const sx = smd.x + px * 0.5;
        const sy = smd.y + py * 0.5;
        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(smd.rot);

        // Body
        ctx.fillStyle = rgba(G, 0.06);
        ctx.fillRect(-smd.w / 2, -smd.h / 2, smd.w, smd.h);

        // Pads
        const pw = smd.w * 0.28;
        ctx.fillStyle = rgba(G, 0.22);
        ctx.fillRect(-smd.w / 2, -smd.h / 2, pw, smd.h);
        ctx.fillRect(smd.w / 2 - pw, -smd.h / 2, pw, smd.h);

        // Outline
        ctx.strokeStyle = rgba(G, 0.12);
        ctx.lineWidth = 0.4;
        ctx.strokeRect(-smd.w / 2, -smd.h / 2, smd.w, smd.h);

        ctx.restore();
      }

      // ===== LAYER 5: Vias =====
      for (let i = 0; i < vias.length; i++) {
        const v = vias[i];
        const vx = v.x + px * 0.5;
        const vy = v.y + py * 0.5;
        const pulse = Math.sin(time * 1.8 + i * 0.4) * 0.5 + 0.5;

        // Annular ring
        ctx.strokeStyle = rgba(G, 0.5 + pulse * 0.2);
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.arc(vx, vy, v.r + 1.5, 0, Math.PI * 2);
        ctx.stroke();

        // Fill
        ctx.fillStyle = rgba(G, 0.2 + pulse * 0.1);
        ctx.beginPath();
        ctx.arc(vx, vy, v.r, 0, Math.PI * 2);
        ctx.fill();

        // Center drill
        ctx.fillStyle = rgba(G, 0.7);
        ctx.beginPath();
        ctx.arc(vx, vy, 0.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // ===== LAYER 6: IC Chips =====
      for (let i = 0; i < chips.length; i++) {
        const chip = chips[i];
        const cx = chip.x + px * 0.6;
        const cy = chip.y + py * 0.6;
        const pulse = Math.sin(time * 2 + i * 1.5) * 0.5 + 0.5;

        // Chip shadow/glow
        const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(chip.w, chip.h));
        glow.addColorStop(0, rgba(G, 0.04 + pulse * 0.02));
        glow.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(cx, cy, Math.max(chip.w, chip.h), 0, Math.PI * 2);
        ctx.fill();

        // Chip body
        const bx = cx - chip.w / 2;
        const by = cy - chip.h / 2;
        ctx.fillStyle = rgba(G, 0.05 + pulse * 0.02);
        ctx.fillRect(bx, by, chip.w, chip.h);

        // Chip border
        ctx.strokeStyle = rgba(G, 0.3 + pulse * 0.1);
        ctx.lineWidth = 0.8;
        ctx.strokeRect(bx, by, chip.w, chip.h);

        // Pin 1 marker
        ctx.fillStyle = rgba(G, 0.5);
        ctx.beginPath();
        ctx.arc(bx + 4, by + 4, 2, 0, Math.PI * 2);
        ctx.fill();

        // BGA pad array
        const padSpacing = 5;
        for (let r = 0; r < chip.padRows; r++) {
          for (let c = 0; c < chip.padCols; c++) {
            const px2 = bx + 2.5 + c * padSpacing;
            const py2 = by + 2.5 + r * padSpacing;
            if (px2 > bx + chip.w - 2 || py2 > by + chip.h - 2) continue;
            ctx.fillStyle = rgba(G, 0.12 + pulse * 0.04);
            ctx.beginPath();
            ctx.arc(px2, py2, 1.3, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Chip label (silk screen style)
        ctx.fillStyle = rgba(G, 0.2 + pulse * 0.05);
        const fontSize = Math.min(chip.w * 0.14, 8);
        ctx.font = `bold ${fontSize}px monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(chip.label, cx, cy);

        // Silk screen markings around chip
        ctx.strokeStyle = rgba(A, 0.08);
        ctx.lineWidth = 0.3;
        ctx.setLineDash([2, 3]);
        ctx.strokeRect(bx - 3, by - 3, chip.w + 6, chip.h + 6);
        ctx.setLineDash([]);

        // Reference designator
        ctx.fillStyle = rgba(A, 0.1);
        ctx.font = "5px monospace";
        ctx.textAlign = "left";
        ctx.fillText(`U${i + 1}`, bx - 3, by - 6);
      }

      // ===== LAYER 7: Silk screen reference marks =====
      // Fiducials (alignment marks)
      for (let i = 0; i < 4; i++) {
        const fx = (i % 2 === 0 ? 0.1 : 0.9) * W + px * 0.3;
        const fy = (i < 2 ? 0.1 : 0.9) * H + py * 0.3;
        ctx.strokeStyle = rgba(A, 0.08);
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.arc(fx, fy, 8, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = rgba(A, 0.15);
        ctx.beginPath();
        ctx.arc(fx, fy, 3, 0, Math.PI * 2);
        ctx.fill();
        // Crosshair
        ctx.strokeStyle = rgba(A, 0.06);
        ctx.beginPath();
        ctx.moveTo(fx - 14, fy); ctx.lineTo(fx + 14, fy);
        ctx.moveTo(fx, fy - 14); ctx.lineTo(fx, fy + 14);
        ctx.stroke();
      }

      // Board edge silkscreen text
      ctx.fillStyle = rgba(A, 0.06);
      ctx.font = "6px monospace";
      ctx.textAlign = "left";
      ctx.fillText("820-01234-A  REV 2.1  APPLE INC. CONFIDENTIAL", 20 + px * 0.2, H - 20 + py * 0.2);
      ctx.fillText("LAYER: 12L HDI  ||  0.4mm PITCH BGA  ||  ENIG FINISH", 20 + px * 0.2, H - 10 + py * 0.2);

      // ===== LAYER 8: Data pulses =====
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.t += p.speed;

        if (p.t >= 1) {
          // Chain reaction: jump to connected trace
          if (Math.random() > 0.4) {
            p.traceIdx = Math.floor(Math.random() * traces.length);
            p.t = 0;
            p.alpha *= 0.85;
            if (p.alpha < 0.08) { pulses.splice(i, 1); spawnPulse(); }
          } else {
            pulses.splice(i, 1);
            spawnPulse();
          }
          continue;
        }

        const trace = traces[p.traceIdx];
        if (!trace) continue;
        const pos = tracePos(trace, p.t);
        const offX = (trace.layer === 0 ? 0.6 : 0.4) * px;
        const offY = (trace.layer === 0 ? 0.6 : 0.4) * py;
        const col = p.hue === 0 ? G : C;

        // Outer glow
        const g1 = ctx.createRadialGradient(
          pos.x + offX, pos.y + offY, 0,
          pos.x + offX, pos.y + offY, p.size
        );
        g1.addColorStop(0, rgba(col, p.alpha * 0.5));
        g1.addColorStop(0.4, rgba(col, p.alpha * 0.15));
        g1.addColorStop(1, rgba(col, 0));
        ctx.fillStyle = g1;
        ctx.beginPath();
        ctx.arc(pos.x + offX, pos.y + offY, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Bright core
        ctx.fillStyle = rgba(col, p.alpha * 0.9);
        ctx.beginPath();
        ctx.arc(pos.x + offX, pos.y + offY, 1.5, 0, Math.PI * 2);
        ctx.fill();

        // Trail (3 fading dots behind)
        for (let trail = 1; trail <= 3; trail++) {
          const tt = Math.max(0, p.t - trail * 0.015);
          const tp = tracePos(trace, tt);
          ctx.fillStyle = rgba(col, p.alpha * 0.2 / trail);
          ctx.beginPath();
          ctx.arc(tp.x + offX, tp.y + offY, 1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Spawn new
      if (Math.random() < 0.04) spawnPulse();

      ctx.restore();
      raf = requestAnimationFrame(animate);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouse);
    animate();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
}
