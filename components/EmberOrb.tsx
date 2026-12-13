"use client";

import { useEffect, useRef } from "react";

// A living ember drawn on canvas.
// - connecting: dim coal, slow pulse
// - listening:  calm breathing glow, a few lazy sparks
// - talking:    the flame wakes up: the edge flickers, it swells with the voice
//               (level from 0 to 1), and sparks fly upward
export type EmberMood = "connecting" | "listening" | "talking";

type Spark = { x: number; y: number; vx: number; vy: number; life: number; max: number; size: number };

export default function EmberOrb({
  mood,
  level,
  size = 160,
}: {
  mood: EmberMood;
  /** Live voice loudness, 0–1, read every frame. */
  level?: React.RefObject<number>;
  size?: number;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const moodRef = useRef(mood);
  moodRef.current = mood;

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const ctx = el.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    el.width = size * dpr;
    el.height = size * dpr;
    ctx.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size * 0.56;
    const R = size * 0.26;
    const sparks: Spark[] = [];
    let energy = 0; // eased 0–1: how awake the flame is
    let voice = 0; // eased voice level
    let t = 0;
    let last = performance.now();
    let raf = 0;

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const m = moodRef.current;
      const target = m === "talking" ? 1 : m === "listening" ? 0.25 : 0.1;
      energy += (target - energy) * Math.min(dt * 4, 1);
      let raw = level?.current ?? 0;
      // No audio level from the SDK? Give the talking flame its own syllable rhythm.
      if (m === "talking" && raw < 0.02) raw = 0.45 + 0.35 * Math.sin(t * 9) * Math.sin(t * 3.7);
      if (m !== "talking") raw = 0;
      voice += (raw - voice) * Math.min(dt * 12, 1);
      t += dt * (0.6 + energy * 2.2) * (reduce ? 0.3 : 1);

      ctx.clearRect(0, 0, size, size);
      const breathe = 1 + Math.sin(t * 1.6) * 0.03;
      const r = R * breathe * (1 + energy * 0.08 + voice * 0.12);

      // Outer heat haze
      ctx.globalCompositeOperation = "lighter";
      const haze = ctx.createRadialGradient(cx, cy, r * 0.3, cx, cy, Math.min(r * 2.3, size * 0.44));
      haze.addColorStop(0, `rgba(255,94,26,${0.35 + energy * 0.25})`);
      haze.addColorStop(0.5, `rgba(242,19,104,${0.1 + energy * 0.12})`);
      haze.addColorStop(1, "rgba(242,19,104,0)");
      ctx.fillStyle = haze;
      ctx.fillRect(0, 0, size, size);

      // Flame body: a blob whose top edge licks upward when awake
      const drawBlob = (scale: number, lick: number, fill: CanvasGradient | string) => {
        ctx.beginPath();
        const steps = 72;
        for (let i = 0; i <= steps; i++) {
          const a = (i / steps) * Math.PI * 2;
          const up = Math.max(0, -Math.sin(a)); // 1 at the top, 0 at the bottom half
          const wobble =
            Math.sin(a * 3 + t * 2.1) * 0.05 +
            Math.sin(a * 5 - t * 3.3) * 0.035 * (0.4 + energy) +
            Math.sin(a * 8 + t * 5.2) * 0.025 * energy;
          const tongue = up ** 3 * lick * (0.55 + 0.45 * Math.sin(t * 4 + a * 6));
          const rr = r * scale * (1 + wobble + tongue);
          const x = cx + Math.cos(a) * rr;
          const y = cy + Math.sin(a) * rr * (1 + up * lick * 0.25);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();
      };

      ctx.globalCompositeOperation = "source-over";
      const outer = ctx.createRadialGradient(cx, cy + r * 0.3, r * 0.1, cx, cy, r * 1.4);
      outer.addColorStop(0, "#FF8A3D");
      outer.addColorStop(0.55, "#FF3F3A");
      outer.addColorStop(1, "#B80F4F");
      drawBlob(1, 0.15 + energy * 0.5 + voice * 0.45, outer);

      ctx.globalCompositeOperation = "lighter";
      const mid = ctx.createRadialGradient(cx, cy + r * 0.2, 0, cx, cy, r);
      mid.addColorStop(0, `rgba(255,170,60,${0.75 + voice * 0.25})`);
      mid.addColorStop(1, "rgba(255,94,26,0)");
      drawBlob(0.78, 0.1 + energy * 0.35 + voice * 0.35, mid);

      // White-hot core
      const coreR = r * (0.38 + voice * 0.18 + Math.sin(t * 7) * 0.02 * energy);
      const core = ctx.createRadialGradient(cx, cy + r * 0.15, 0, cx, cy + r * 0.15, coreR);
      core.addColorStop(0, `rgba(255,244,214,${0.85 + voice * 0.15})`);
      core.addColorStop(0.6, "rgba(255,190,90,0.5)");
      core.addColorStop(1, "rgba(255,120,40,0)");
      ctx.fillStyle = core;
      ctx.beginPath();
      ctx.arc(cx, cy + r * 0.15, coreR, 0, Math.PI * 2);
      ctx.fill();

      // Sparks
      if (!reduce) {
        const rate = 1.5 + energy * 18 + voice * 40;
        if (Math.random() < rate * dt) {
          const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.6;
          sparks.push({
            x: cx + Math.cos(a) * r * 0.8,
            y: cy + Math.sin(a) * r * 0.8,
            vx: (Math.random() - 0.5) * 18,
            vy: -(25 + Math.random() * 45 + voice * 60),
            life: 0,
            max: 0.8 + Math.random() * 1.2,
            size: 0.8 + Math.random() * 1.8,
          });
        }
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life += dt;
        if (s.life > s.max || s.y < -4) {
          sparks.splice(i, 1);
          continue;
        }
        s.vx += Math.sin(t * 3 + i) * 30 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        const k = 1 - s.life / s.max;
        ctx.fillStyle = `rgba(255,${Math.round(120 + 110 * k)},${Math.round(40 + 80 * k)},${k})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * (0.5 + k * 0.5), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";

      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [size, level]);

  return <canvas ref={canvas} style={{ width: size, height: size }} aria-hidden="true" />;
}
