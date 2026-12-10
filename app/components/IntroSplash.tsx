"use client";

import { useEffect, useRef } from "react";

export default function IntroSplash({ onComplete }: { onComplete: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let active = true;
    skipRef.current?.focus({ preventScroll: true });

    const startupDeadline = window.setTimeout(onComplete, 6000);
    const playbackDeadline = window.setTimeout(onComplete, 18000);
    const markPlaying = () => window.clearTimeout(startupDeadline);
    video.addEventListener("playing", markPlaying, { once: true });

    // Let the homepage apply its reduced-motion and skip preferences before requesting media.
    const frame = window.requestAnimationFrame(() => {
      video.muted = true;
      video.src = "/videos/intro-logo.mp4";
      video.play().catch(() => {
        if (active) onComplete();
      });
    });

    return () => {
      active = false;
      window.cancelAnimationFrame(frame);
      window.clearTimeout(startupDeadline);
      window.clearTimeout(playbackDeadline);
      video.removeEventListener("playing", markPlaying);
      video.pause();
    };
  }, [onComplete]);

  return (
    <div
      className="lv-intro"
      role="dialog"
      aria-label="Atherious Labs cinematic introduction"
      aria-modal="true"
      onKeyDown={(event) => {
        if (event.key === "Escape") onComplete();
        if (event.key === "Tab") event.preventDefault();
      }}
    >
      <video
        ref={videoRef}
        className="lv-intro-video"
        muted
        playsInline
        preload="none"
        aria-hidden="true"
        onEnded={onComplete}
        onError={onComplete}
      />
      <button ref={skipRef} type="button" className="lv-skip-btn" onClick={onComplete}>
        Skip Intro
      </button>
    </div>
  );
}
