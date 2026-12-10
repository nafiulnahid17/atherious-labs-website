"use client";

import { ArrowRight, Equal, X } from "lucide-react";
import { useState } from "react";
import type { QuoteMode } from "./QuoteModal";

export type ChapterTheme =
  | "sapphire"
  | "amber"
  | "gold"
  | "crimson"
  | "amethyst"
  | "platinum";

interface NavbarProps {
  activeChapter: number;
  inert: boolean;
  onNavigate: (sectionId: string) => void;
  onOpenQuote: (mode: QuoteMode) => void;
}

const NAV_LINKS = [
  { id: "home", label: "UNIVERSE", chapters: [0] },
  { id: "sunshot", label: "PRODUCTS", chapters: [1, 2, 3] },
  { id: "solutions", label: "SOLUTIONS", chapters: [4] },
  { id: "about", label: "ABOUT", chapters: [5] },
  { id: "contact", label: "CONTACT", chapters: [5] },
];

export default function Navbar({
  activeChapter,
  inert,
  onNavigate,
  onOpenQuote,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  function go(id: string) {
    setMobileOpen(false);
    onNavigate(id);
  }

  return (
    <header className="lv-nav" inert={inert}>
      <div className="lv-nav-inner">
        <a
          href="#home"
          className="lv-brand"
          onClick={(e) => {
            e.preventDefault();
            go("home");
          }}
        >
          ATHERIOUS LABS
        </a>

        <nav className="lv-nav-links" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => {
            const isActive = item.chapters.includes(activeChapter);
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={isActive ? "is-active" : ""}
                onClick={(e) => {
                  e.preventDefault();
                  go(item.id);
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="lv-nav-actions">
          <button
            type="button"
            className="lv-nav-cta"
            onClick={() => onOpenQuote("project")}
          >
            <span>LET&apos;S BUILD</span>
            <ArrowRight size={13} />
          </button>

          <button
            type="button"
            className="lv-mobile-toggle"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Equal size={26} strokeWidth={1.35} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lv-mobile-drawer" role="dialog" aria-label="Mobile navigation">
          <div className="lv-mobile-drawer-links">
            <button type="button" onClick={() => go("home")}>
              <span>01</span> Universe — Atherious Labs
            </button>
            <button type="button" onClick={() => go("sunshot")}>
              <span>02</span> SunShot AI
            </button>
            <button type="button" onClick={() => go("lexglobal")}>
              <span>03</span> LexGlobal BD
            </button>
            <button type="button" onClick={() => go("cherry")}>
              <span>04</span> Cherry AI
            </button>
            <button type="button" onClick={() => go("solutions")}>
              <span>05</span> Services &amp; Pricing
            </button>
            <button type="button" onClick={() => go("about")}>
              <span>06</span> About &amp; Contact
            </button>
          </div>
          <div className="lv-mobile-drawer-actions">
            <button
              type="button"
              className="lv-pill-cta"
              onClick={() => {
                setMobileOpen(false);
                onOpenQuote("project");
              }}
            >
              <span>REQUEST QUOTATION</span>
              <ArrowRight size={14} />
            </button>
            <button
              type="button"
              className="lv-pill-cta lv-pill-subtle"
              onClick={() => {
                setMobileOpen(false);
                onOpenQuote("challenge");
              }}
            >
              <span>MARKET BEST PRICE CHALLENGE</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
