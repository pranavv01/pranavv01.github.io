"use client";

import { useEffect, useRef } from "react";

/**
 * Animated hero background: layered electrical waveforms with harmonics
 * (a nod to the NILM / power-quality work) plus a drifting node mesh.
 * The pointer bends the waves and lights nearby nodes. Respects reduced motion.
 */
export function SignalCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let frame = 0;
    let raf = 0;
    const pointer = { x: -9999, y: -9999, active: false };

    type Node = { x: number; y: number; vx: number; vy: number };
    let nodes: Node[] = [];

    const css = () => getComputedStyle(document.documentElement);

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas!.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas!.width = width * dpr;
      canvas!.height = height * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(70, (width * height) / 22000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
      }));
    }

    function draw() {
      const styles = css();
      const accent = styles.getPropertyValue("--accent-rgb").trim() || "56, 232, 198";
      const accent2 = styles.getPropertyValue("--accent2-rgb").trim() || "124, 140, 255";
      const t = frame / 60;
      ctx!.clearRect(0, 0, width, height);

      // Node mesh
      for (const n of nodes) {
        if (!reduce) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
        }
      }
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 130) {
            ctx!.strokeStyle = `rgba(${accent2}, ${0.12 * (1 - d / 130)})`;
            ctx!.lineWidth = 1;
            ctx!.beginPath();
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(b.x, b.y);
            ctx!.stroke();
          }
        }
        const pd = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        const lit = pointer.active && pd < 160;
        if (lit) {
          ctx!.strokeStyle = `rgba(${accent}, ${0.45 * (1 - pd / 160)})`;
          ctx!.beginPath();
          ctx!.moveTo(a.x, a.y);
          ctx!.lineTo(pointer.x, pointer.y);
          ctx!.stroke();
        }
        ctx!.fillStyle = lit ? `rgba(${accent}, 0.95)` : `rgba(${accent2}, 0.45)`;
        ctx!.beginPath();
        ctx!.arc(a.x, a.y, lit ? 2.4 : 1.5, 0, Math.PI * 2);
        ctx!.fill();
      }

      // Waveforms: fundamental + 3rd/5th harmonics, bent by the pointer
      const waves = [
        { amp: 34, freq: 1.0, speed: 1.1, h3: 0.18, h5: 0.08, alpha: 0.55, color: accent, yf: 0.86 },
        { amp: 22, freq: 1.6, speed: -0.8, h3: 0.3, h5: 0.12, alpha: 0.3, color: accent2, yf: 0.89 },
        { amp: 14, freq: 2.4, speed: 1.6, h3: 0.1, h5: 0.25, alpha: 0.22, color: accent, yf: 0.92 },
      ];
      for (const w of waves) {
        ctx!.strokeStyle = `rgba(${w.color}, ${w.alpha})`;
        ctx!.lineWidth = 1.6;
        ctx!.beginPath();
        for (let x = 0; x <= width; x += 4) {
          const phase = (x / width) * Math.PI * 2 * w.freq * 2 + t * w.speed;
          let y =
            Math.sin(phase) + w.h3 * Math.sin(3 * phase) + w.h5 * Math.sin(5 * phase);
          let amp = w.amp;
          if (pointer.active) {
            const dx = Math.abs(x - pointer.x);
            if (dx < 220) amp *= 1 + 1.2 * (1 - dx / 220);
          }
          y = height * w.yf + y * amp;
          if (x === 0) ctx!.moveTo(x, y);
          else ctx!.lineTo(x, y);
        }
        ctx!.stroke();
      }

      frame++;
      if (!reduce) raf = requestAnimationFrame(draw);
    }

    function onMove(event: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = pointer.y >= 0 && pointer.y <= rect.height;
      if (reduce) draw();
    }
    function onLeave() {
      pointer.active = false;
    }

    resize();
    draw();
    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw();
    });
    ro.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    // Pause when the hero is off screen.
    const io = new IntersectionObserver(([entry]) => {
      if (reduce) return;
      cancelAnimationFrame(raf);
      if (entry.isIntersecting) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className="signal-canvas" aria-hidden="true" />;
}
