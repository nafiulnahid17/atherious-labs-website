"use client";
import { useEffect, useRef } from "react";

// Tileable density field for two drifting layers of light-scattering haze.
function mist() {
  const tile = document.createElement("canvas");
  tile.width = 256;
  tile.height = 128;
  const ctx = tile.getContext("2d")!;
  let seed = 43;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const pixels = ctx.createImageData(256, 128);
  const noise = new Float32Array(256 * 128);
  for (let n = 4; n <= 128; n *= 2) {
    const grid = Float32Array.from({ length: n * n }, random);
    const at = (x: number, y: number) => grid[(y % n) * n + (x % n)];
    for (let y = 0; y < 128; y++)
      for (let x = 0; x < 256; x++) {
        const u = (x * n) / 256,
          v = (y * n) / 128,
          i = Math.floor(u),
          j = Math.floor(v),
          a = u - i,
          b = v - j;
        noise[y * 256 + x] +=
          ((at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) +
            (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b) /
          Math.sqrt(n);
      }
  }
  noise.forEach((v, k) => {
    pixels.data.set(
      [
        18,
        175,
        255,
        Math.max(0, v - 0.35) *
          220 *
          Math.sin((Math.PI * Math.floor(k / 256)) / 128) ** 2,
      ],
      k * 4,
    );
  });
  ctx.putImageData(pixels, 0, 0);
  return tile;
}

export default function Tide() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    const image = canvas.parentElement?.querySelector("img");
    if (!ctx || !image) return;
    const mirror = document.createElement("canvas");
    const reflection = mirror.getContext("2d");
    if (!reflection) return;
    const fog = mist(),
      motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false,
      raf = 0,
      last = 0,
      time = 0;
    function draw(t: number) {
      const c = ctx!,
        w = canvas.width,
        h = canvas.height,
        portrait = matchMedia("(max-width:740px)").matches;
      const horizon = Math.round(h * (portrait ? 0.75 : 0.78));
      const scale = Math.min(
        horizon / 890,
        (w * (portrait ? 1.95 : 1.18)) / 1672,
      );
      const iw = 1672 * scale,
        ih = 941 * scale;
      const x = w * (portrait ? 0.51 : 0.73),
        y = horizon * 0.52;
      const left = x - 0.735 * iw,
        top = y - 0.52 * ih;
      c.fillStyle = "#00132c";
      c.fillRect(0, 0, w, h);
      c.save();
      c.beginPath();
      c.rect(0, 0, w, horizon);
      c.clip();
      // Feather the artwork edges when the viewport is unusually wide.
      c.drawImage(image!, left, top, iw, ih);
      const edge = c.createLinearGradient(left, 0, left + iw, 0);
      edge.addColorStop(0, "#00132c");
      edge.addColorStop(0.23, "transparent");
      edge.addColorStop(0.91, "transparent");
      edge.addColorStop(1, "#00132c");
      c.fillStyle = edge;
      c.fillRect(left, 0, iw, horizon);
      c.globalCompositeOperation = "lighter";
      const glow = c.createRadialGradient(0, 0, 0, 0, 0, 1);
      glow.addColorStop(0, "#52eeff");
      glow.addColorStop(0.2, "#15bfff80");
      glow.addColorStop(1, "#0088ff00");
      function light(px: number, py: number, r: number, alpha: number) {
        c.save();
        c.translate(px, py);
        c.scale(r, r);
        c.fillStyle = glow;
        c.globalAlpha = alpha;
        c.fillRect(-1, -1, 2, 2);
        c.restore();
      }
      // Perspective projection of nested inclined orbits. The back arcs pass behind the shell.
      const r = ih * 0.445;
      for (let ring = 0; ring < 3; ring++) {
        const tilt = -0.42 + ring * 0.29 + 0.12 * Math.sin(t * 0.22 + ring);
        const bend = 0.33 + 0.15 * Math.cos(t * 0.24 + ring);
        const radius = r * (1.22 + ring * 0.09);
        c.beginPath();
        for (let i = 0; i <= 192; i++) {
          const a = (i * Math.PI) / 96 + t * (0.14 + ring * 0.025);
          const u = radius * Math.cos(a),
            v = radius * Math.sin(a) * bend;
          const z = radius * Math.sin(a) * Math.sqrt(1 - bend * bend);
          const perspective = (4 * r) / (4 * r - z);
          const dx = (u * Math.cos(tilt) - v * Math.sin(tilt)) * perspective;
          const dy = (u * Math.sin(tilt) + v * Math.cos(tilt)) * perspective;
          if (z < 0 && Math.hypot(dx, dy) < r) continue;
          const px = x + dx,
            py = y + dy;
          if (i === 0 || (z < 0 && Math.hypot(dx, dy) < r * 1.05))
            c.moveTo(px, py);
          else c.lineTo(px, py);
          if (i % 12 === 0)
            light(
              px,
              py,
              r * (i % 48 === 0 ? 0.044 : 0.016),
              0.58 * perspective,
            );
        }
        c.lineWidth = Math.max(0.7, r * 0.003);
        c.strokeStyle = "rgba(96,209,255,.28)";
        c.stroke();
      }
      function haze(at: number, size: number, opacity: number) {
        for (let j = 0; j < 2; j++) {
          const width = Math.max(w, h) * (0.84 + j * 0.23);
          const offset = (t * (0.017 + j * 0.007) * width) % width;
          c.globalAlpha = opacity * (1 - j * 0.32);
          for (let xx = offset - width; xx < w; xx += width)
            c.drawImage(
              fog,
              xx,
              at - size * (0.5 + 0.08 * Math.sin(t * 0.3 + j)),
              width + 1,
              size,
            );
        }
        c.globalAlpha = 1;
      }
      haze(horizon * 0.91, h * 0.34, 0.34);
      c.restore();
      // Mirror the rendered scene below the plane. Wave displacement grows with distance.
      reflection!.drawImage(
        canvas,
        0,
        0,
        w,
        horizon,
        0,
        0,
        mirror.width,
        mirror.height,
      );
      for (let row = 0; row < h - horizon; row += 2) {
        const v = row / h;
        const shift =
          w *
          v *
          (0.045 * Math.sin(row * 0.44 + t * 1.5) +
            0.023 * Math.sin(row * 0.17 - t));
        const source = Math.max(
          0,
          horizon -
            3 -
            Math.round(row * 1.95 + v * 13 * Math.sin(row * 0.62 + t * 2)),
        );
        c.globalAlpha = 0.89 * Math.exp(-v * 4);
        c.drawImage(
          mirror,
          0,
          (source * mirror.height) / horizon,
          mirror.width,
          1,
          shift,
          horizon + row,
          w,
          2,
        );
      }
      c.globalAlpha = 1;
      c.globalCompositeOperation = "lighter";
      haze(horizon, h * 0.17, 0.27);
      c.globalCompositeOperation = "source-over";
    }
    function frame(now: number) {
      if (now - last >= 1000 / 32) {
        time += Math.min(65, now - last) / 1000;
        last = now;
        draw(time);
      }
      raf = requestAnimationFrame(frame);
    }
    function sync() {
      cancelAnimationFrame(raf);
      if (!visible || document.hidden || !image?.naturalWidth) return;
      const { width, height } = canvas.getBoundingClientRect();
      if (!width || !height) return;
      const dpr = Math.min(
        devicePixelRatio,
        1.65,
        Math.sqrt(1850000 / (width * height)),
      );
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      mirror.width = Math.ceil(canvas.width * 0.65);
      mirror.height = Math.ceil(canvas.height * 0.4);
      draw(time);
      canvas.style.opacity = "1";
      if (!motion.matches) raf = requestAnimationFrame(frame);
    }
    const resize = new ResizeObserver(sync);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    resize.observe(canvas);
    observer.observe(canvas);
    image.addEventListener("load", sync);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      observer.disconnect();
      image.removeEventListener("load", sync);
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  return <canvas ref={ref} className="tide" aria-hidden="true" />;
}
