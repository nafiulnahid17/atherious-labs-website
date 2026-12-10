"use client";

import { Brain, Globe, Layers, Users } from "lucide-react";
import { useRef, useState, type PointerEvent } from "react";
import type { CurrencyCode } from "./QuoteModal";

export interface ServiceItem {
  id: string;
  priceLabel: string;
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
const ROTATION_STEP = 90;

function angleDelta(angle: number) {
  return ((angle + 540) % 360) - 180;
}

export default function ServiceWheel({
  services,
  selectedIndex,
  currency,
  onSelect,
}: ServiceWheelProps) {
  const wheelRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ angle: number; rotation: number; id: number } | null>(null);
  const ignoreClick = useRef(false);
  const [dragRotation, setDragRotation] = useState<number | null>(null);
  const rotation = (selectedIndex - (services.length - 1)) * ROTATION_STEP + (dragRotation ?? 0);

  function getAngle({ clientX, clientY }: PointerEvent<HTMLDivElement>) {
    const rect = wheelRef.current!.getBoundingClientRect();
    return Math.atan2(clientY - rect.top - rect.height / 2, clientX - rect.left - rect.width / 2) * 180 / Math.PI;
  }

  function beginDrag(event: PointerEvent<HTMLDivElement>) {
    const target = event.target as Element;
    if (event.button !== 0 || dragRef.current || target.closest(".lv-wheel-hub")) return;
    ignoreClick.current = false;
    dragRef.current = { angle: getAngle(event), rotation: 0, id: event.pointerId };
    const handle = target.closest(".lv-wheel-quadrant") ?? event.currentTarget;
    handle.setPointerCapture(event.pointerId);
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;
    const angle = getAngle(event);
    drag.rotation += angleDelta(angle - drag.angle);
    drag.angle = angle;
    if (ignoreClick.current || Math.abs(drag.rotation) > 5) {
      ignoreClick.current = true;
      setDragRotation(drag.rotation);
    }
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;
    dragRef.current = null;
    setDragRotation(null);
    if (event.type === "pointercancel" || Math.abs(drag.rotation) < 22) return;
    const steps = Math.sign(drag.rotation) * Math.max(1, Math.round(Math.abs(drag.rotation) / ROTATION_STEP));
    onSelect(((selectedIndex + steps) % services.length + services.length) % services.length);
  }

  function select(index: number, keyboard: boolean) {
    if (!ignoreClick.current || keyboard) onSelect(index);
    ignoreClick.current = false;
  }

  return (
    <div className="lv-wheel-wrap">
      <div className="lv-wheel-rings" aria-hidden="true">
        <img src="/cinematic/metal-ring.webp" alt="" loading="lazy" />
        <img src="/cinematic/metal-ring.webp" alt="" loading="lazy" />
        <img src="/cinematic/metal-ring.webp" alt="" loading="lazy" />
      </div>
      <div
        ref={wheelRef}
        className="lv-wheel-outer"
        data-dragging={dragRotation !== null}
        onPointerDown={beginDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        role="group"
        aria-label="Service wheel. Drag to rotate, or choose a service."
      >
        <div className="lv-wheel-disc" style={{ rotate: `${rotation}deg` }}>
          {services.map((service, index) => {
            const Icon = ICONS[index];
            return (
              <button
                key={service.id}
                type="button"
                className={`lv-wheel-quadrant lv-quad-${index}`}
                onClick={(event) => select(index, event.detail === 0)}
                aria-pressed={index === selectedIndex}
                aria-label={service.title}
              >
                <span className="lv-quad-content" style={{ rotate: `${45 - rotation}deg` }}>
                  <Icon className="lv-quad-icon" />
                  <span className="lv-quad-title">{service.shortLabel}</span>
                  <span className="lv-quad-price">{currency === "BDT" ? service.bdt : service.usd}</span>
                </span>
              </button>
            );
          })}
        </div>
        <button
          type="button"
          className="lv-wheel-hub"
          onClick={() => onSelect((selectedIndex + 1) % services.length)}
          aria-label="Rotate service wheel to next service"
        >
          <img src="/cinematic/atherious-emblem.webp" alt="" className="lv-wheel-hub-logo" loading="lazy" />
        </button>
      </div>
    </div>
  );
}
