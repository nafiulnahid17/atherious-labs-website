"use client";

import { useEffect, useRef } from "react";

export default function CherryWaveform({ active = true }: { active?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let t = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      const barCount = Math.max(48, Math.floor(w / 9));
      const barWidth = 3;
      const gap = w / barCount;
      const midY = h * 0.5;

      for (let i = 0; i < barCount; i++) {
        const norm = i / barCount;
        const centerWeight = Math.sin(norm * Math.PI);
        const wave1 = Math.sin(i * 0.28 + t * (active ? 3.2 : 1.1));
        const wave2 = Math.cos(i * 0.14 - t * (active ? 2.1 : 0.7));
        const spike = Math.pow(Math.abs(wave1 * 0.65 + wave2 * 0.35), 1.4);
        const barH = Math.max(4, spike * centerWeight * h * (active ? 0.84 : 0.42));

        const grad = ctx.createLinearGradient(0, midY - barH * 0.5, 0, midY + barH * 0.5);
        grad.addColorStop(0, "rgba(255, 45, 85, 0.15)");
        grad.addColorStop(0.5, "rgba(255, 68, 102, 0.92)");
        grad.addColorStop(1, "rgba(255, 45, 85, 0.15)");

        ctx.fillStyle = grad;
        ctx.fillRect(i * gap, midY - barH * 0.5, barWidth, barH);
      }

      if (!reducedMotion) {
        t += 0.025;
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [active]);

  return <canvas ref={canvasRef} className="cherry-wave-canvas" aria-hidden="true" />;
}
