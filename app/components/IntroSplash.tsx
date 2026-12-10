"use client";

import gsap from "gsap";
import { useCallback, useEffect, useRef } from "react";

interface IntroSplashProps {
  visible: boolean;
  onComplete: () => void;
}

const FRAGMENTS = [
  { x: -340, y: -220, rot: -55, scale: 0.7, w: 46, h: 14 },
  { x: 310, y: -190, rot: 42, scale: 0.85, w: 38, h: 12 },
  { x: -290, y: 210, rot: 68, scale: 0.65, w: 52, h: 10 },
  { x: 350, y: 230, rot: -38, scale: 0.75, w: 44, h: 16 },
  { x: -180, y: -310, rot: 25, scale: 0.55, w: 28, h: 28 },
  { x: 200, y: -290, rot: -62, scale: 0.6, w: 34, h: 12 },
  { x: -380, y: 40, rot: 18, scale: 0.8, w: 56, h: 11 },
  { x: 390, y: -20, rot: -24, scale: 0.72, w: 48, h: 13 },
  { x: 0, y: 320, rot: 45, scale: 0.68, w: 36, h: 36 },
  { x: -140, y: 290, rot: -75, scale: 0.52, w: 32, h: 10 },
  { x: 160, y: 280, rot: 50, scale: 0.62, w: 40, h: 12 },
  { x: 0, y: -340, rot: -15, scale: 0.6, w: 24, h: 48 },
];

export default function IntroSplash({ visible, onComplete }: IntroSplashProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);

  const finish = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    if (!visible) {
      completedRef.current = false;
      return;
    }

    completedRef.current = false;
    const root = rootRef.current;
    if (!root) return;

    root.querySelector("button")?.focus({ preventScroll: true });
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKey);
    const closeDeadline = window.setTimeout(finish, 9650);
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: finish,
      });

      // Phase 1 (0–2.4s): Dark editorial atmosphere + metallic fragments appear & drift
      tl.fromTo(
        ".intro-frag",
        {
          opacity: 0,
          scale: 0.2,
          x: (i) => FRAGMENTS[i].x * 1.35,
          y: (i) => FRAGMENTS[i].y * 1.35,
          rotation: (i) => FRAGMENTS[i].rot * 1.8,
        },
        {
          opacity: 0.9,
          scale: (i) => FRAGMENTS[i].scale,
          x: (i) => FRAGMENTS[i].x * 0.72,
          y: (i) => FRAGMENTS[i].y * 0.72,
          rotation: (i) => FRAGMENTS[i].rot,
          duration: 1.8,
          stagger: 0.05,
          ease: "power2.out",
        },
        0.15
      );

      // Phase 2 (2.0–4.2s): Fragments converge violently & smoothly to assemble the Atherious emblem
      tl.to(
        ".intro-frag",
        {
          x: 0,
          y: 0,
          rotation: 0,
          scale: 0.12,
          opacity: 0,
          duration: 1.75,
          stagger: 0.03,
          ease: "expo.inOut",
        },
        2.0
      );

      // Phase 3 (3.1–5.5s): Original Atherious Labs 3D orbital emblem materializes with orbital ring sweep
      tl.fromTo(
        ".intro-logo-wrap",
        { opacity: 0, scale: 0.68, rotateY: -28 },
        {
          opacity: 1,
          scale: 1,
          rotateY: 0,
          duration: 1.6,
          ease: "power3.out",
        },
        3.1
      );

      tl.fromTo(
        ".intro-orbit-ring",
        { opacity: 0, scale: 0.55, rotation: -38 },
        {
          opacity: 0.7,
          scale: 1,
          rotation: 0,
          duration: 2.1,
          ease: "power3.out",
        },
        3.25
      );

      // Phase 4 (4.4–7.2s): Oversized ghosted ATHERIOUS serif typography + editorial caption reveal
      tl.fromTo(
        ".intro-watermark",
        { opacity: 0, letterSpacing: "0.32em", scale: 1.08 },
        {
          opacity: 0.16,
          letterSpacing: "0.08em",
          scale: 1,
          duration: 2.0,
          ease: "power3.out",
        },
        4.3
      );

      tl.fromTo(
        ".intro-caption",
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          ease: "power2.out",
        },
        5.0
      );

      // Subtle breathing orbital hold (6.1–7.8s)
      tl.to(
        ".intro-logo-wrap",
        {
          y: -8,
          duration: 1.4,
          ease: "sine.inOut",
        },
        5.9
      );

      // Phase 5 (7.4–8.8s): Seamless editorial dissolve into Homepage 01
      tl.to(
        root,
        {
          opacity: 0,
          duration: 1.25,
          ease: "power2.inOut",
        },
        7.5
      );
    }, rootRef);

    return () => {
      window.clearTimeout(closeDeadline);
      window.removeEventListener("keydown", onKey);
      ctx.revert();
    };
  }, [visible, finish]);

  if (!visible) return null;

  return (
    <div ref={rootRef} className="lv-intro" role="dialog" aria-label="Atherious Labs cinematic introduction" aria-modal="true">
      <div className="lv-intro-bg" aria-hidden="true" />
      <div className="intro-watermark" aria-hidden="true">
        ATHERIOUS
      </div>

      <div className="lv-intro-stage" aria-hidden="true">
        {FRAGMENTS.map((frag, idx) => (
          <img
            key={idx}
            className="intro-frag"
            src={idx % 3 === 0 ? "/cinematic/metal-ring.webp" : "/cinematic/prism.webp"}
            alt=""
            style={{ width: `${frag.w * 1.5}px` }}
          />
        ))}

        <img className="intro-orbit-ring" src="/cinematic/metal-ring.webp" alt="" />

        <div className="intro-logo-wrap">
          <img
            src="/cinematic/atherious-emblem.webp"
            alt="Atherious Labs Orbital Emblem"
            className="intro-logo-img"
          />
        </div>
      </div>

      <div className="intro-caption">
        <span className="intro-brand">ATHERIOUS LABS</span>
        <span className="intro-sub">ENGINEERING THE FUTURE</span>
      </div>

      <button type="button" className="lv-skip-btn" onClick={finish}>
        Skip Intro
      </button>
    </div>
  );
}
