"use client";

import { ArrowUpRight, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface IntroSplashProps {
  visible: boolean;
  onComplete: () => void;
}

export default function IntroSplash({ visible, onComplete }: IntroSplashProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!visible) return;
    setExiting(false);
    setProgress(0);
    const v = videoRef.current;
    if (v) {
      v.currentTime = 0;
      v.play().catch(() => {
        // Autoplay fallback: advance timer cleanly
      });
    }
    const fallbackTimer = window.setTimeout(() => {
      handleFinish();
    }, 10500);
    return () => window.clearTimeout(fallbackTimer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  function handleFinish() {
    if (exiting) return;
    setExiting(true);
    window.setTimeout(() => {
      onComplete();
    }, 520);
  }

  function handleTimeUpdate() {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    setProgress(Math.min(100, (v.currentTime / v.duration) * 100));
  }

  function toggleAudio() {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !muted;
    setMuted(!muted);
  }

  if (!visible) return null;

  return (
    <div
      className={`intro-splash ${exiting ? "intro-splash-exit" : ""}`}
      role="dialog"
      aria-label="Atherious Labs cinematic introduction"
    >
      <video
        ref={videoRef}
        className="intro-video"
        src="/videos/intro-logo.mp4"
        autoPlay
        muted={muted}
        playsInline
        preload="auto"
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleFinish}
      />
      <div className="intro-vignette" />

      <div className="intro-hud-top">
        <div className="intro-tag">
          <span className="intro-pulse-dot" />
          <span>ATHERIOUS LABS · ORBITAL SEQUENCE</span>
        </div>
        <div className="intro-controls">
          <button
            type="button"
            className="intro-btn-ghost"
            onClick={toggleAudio}
            aria-label={muted ? "Unmute introduction audio" : "Mute introduction audio"}
          >
            {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            <span>{muted ? "Sound Off" : "Sound On"}</span>
          </button>
          <button
            type="button"
            className="intro-btn-skip"
            onClick={handleFinish}
          >
            <span>Enter Universe</span>
            <ArrowUpRight size={15} />
          </button>
        </div>
      </div>

      <div className="intro-hud-bottom">
        <div className="intro-progress-track">
          <div className="intro-progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <span className="intro-caption">ENGINEERING INTELLIGENT SYSTEMS FOR THE FUTURE</span>
      </div>
    </div>
  );
}
