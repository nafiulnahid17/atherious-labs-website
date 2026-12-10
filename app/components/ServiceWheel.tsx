"use client";

import { Brain, Globe, Layers, RotateCw, Users } from "lucide-react";
import { useRef, useState } from "react";
import type { CurrencyCode } from "./QuoteModal";

export interface ServiceItem {
  id: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  bdt: string;
  usd: string;
  unit: string;
  blurb: string;
  features: string[];
}

interface ServiceWheelProps {
  services: ServiceItem[];
  selectedIndex: number;
  currency: CurrencyCode;
  onSelect: (index: number) => void;
}

const ICONS = [Globe, Brain, Layers, Users];

export default function ServiceWheel({
  services,
  selectedIndex,
  currency,
  onSelect,
}: ServiceWheelProps) {
  const wheelRef = useRef<HTMLDivElement>(null);
  const [dragRotation, setDragRotation] = useState(0);
  const draggingRef = useRef(false);
  const startAngleRef = useRef(0);

  // Target rotation puts selected quadrant into the highlighted right-hand focus slot
  const targetRotation = -selectedIndex * 90 + dragRotation;

  const getPointerAngle = (clientX: number, clientY: number) => {
    const el = wheelRef.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    return (Math.atan2(clientY - cy, clientX - cx) * 180) / Math.PI;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    draggingRef.current = true;
    startAngleRef.current = getPointerAngle(e.clientX, e.clientY);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const current = getPointerAngle(e.clientX, e.clientY);
    setDragRotation(current - startAngleRef.current);
  };

  const handlePointerUp = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (Math.abs(dragRotation) > 22) {
      const step = dragRotation > 0 ? -1 : 1;
      onSelect((selectedIndex + step + services.length) % services.length);
    }
    setDragRotation(0);
  };

  return (
    <div className="lv-wheel-wrap">
      {/* Subtle floating brushed glass rings matching Mockup 05 */}
      <div className="lv-glass-ring lv-ring-w1" aria-hidden="true" />
      <div className="lv-glass-ring lv-ring-w2" aria-hidden="true" />
      <div className="lv-glass-ring lv-ring-w3" aria-hidden="true" />

      <div
        ref={wheelRef}
        className="lv-wheel-outer"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        role="group"
        aria-label="Interactive circular service wheel — click a quadrant or drag to rotate"
      >
        <div
          className="lv-wheel-disc"
          style={{ transform: `rotate(${targetRotation}deg)` }}
        >
          {services.map((svc, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            const isSelected = idx === selectedIndex;
            const slotAngle = idx * 90;

            return (
              <button
                key={svc.id}
                type="button"
                className={`lv-wheel-quadrant lv-quad-${idx} ${isSelected ? "is-selected" : ""}`}
                onClick={() => onSelect(idx)}
                aria-pressed={isSelected}
              >
                <div
                  className="lv-quad-content"
                  style={{ transform: `rotate(${-targetRotation}deg)` }}
                >
                  <Icon size={22} className="lv-quad-icon" />
                  <span className="lv-quad-title">{svc.shortLabel}</span>
                  <span className="lv-quad-price">
                    {currency === "BDT" ? svc.bdt : svc.usd}
                  </span>
                </div>
                <span className="lv-quad-spoke" style={{ transform: `rotate(${slotAngle}deg)` }} />
              </button>
            );
          })}
        </div>

        {/* Center Metallic Hub with Original Atherious Labs 3D Logo */}
        <button
          type="button"
          className="lv-wheel-hub"
          onClick={() => onSelect((selectedIndex + 1) % services.length)}
          aria-label="Rotate service wheel to next service"
          title="Click to rotate service wheel"
        >
          <img
            src="/cinematic/logo-a-3d.png"
            alt="Atherious Labs Hub"
            className="lv-wheel-hub-logo"
          />
          <span className="lv-wheel-rotate-hint">
            <RotateCw size={11} />
          </span>
        </button>
      </div>
    </div>
  );
}
