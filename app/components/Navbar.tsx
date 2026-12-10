"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { AtheriousLogoMark } from "./SocialIcons";

export type ChapterAccent = "blue" | "orange" | "gold" | "crimson" | "violet" | "platinum";

interface NavbarProps {
  activeChapter: number;
  accent: ChapterAccent;
  onNavigate: (sectionId: string) => void;
  onOpenQuote: (mode?: "project" | "challenge" | "investment") => void;
}

const NAV_ITEMS = [
  { label: "Home", target: "home", chapters: [0] },
  { label: "Products", target: "sunshot", chapters: [1, 2, 3] },
  { label: "Solutions", target: "solutions", chapters: [4] },
  { label: "About", target: "about", chapters: [5] },
  { label: "Contact", target: "contact", chapters: [5] },
];

export default function Navbar({
  activeChapter,
  accent,
  onNavigate,
  onOpenQuote,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  function handleNavClick(target: string) {
    setMobileOpen(false);
    onNavigate(target);
  }

  return (
    <header className={`al-nav al-nav--${accent}`}>
      <div className="al-nav-inner">
        <a
          href="#home"
          className="al-nav-brand"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("home");
          }}
          aria-label="Atherious Labs Home"
        >
          <AtheriousLogoMark className="al-nav-logo" />
          <span className="al-nav-wordmark">
            <strong>Atherious</strong> <em>Labs</em>
          </span>
        </a>

        <span className="al-nav-divider" aria-hidden="true" />

        <nav className="al-nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = item.chapters.includes(activeChapter);
            return (
              <a
                key={item.label}
                href={`#${item.target}`}
                className={`al-nav-link ${isActive ? "is-active" : ""}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.target);
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="al-nav-right">
          <button
            type="button"
            className="al-nav-cta"
            onClick={() => onOpenQuote("project")}
          >
            <span>Let&apos;s Build</span>
            <ArrowUpRight size={15} />
          </button>

          <button
            type="button"
            className="al-nav-burger"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="al-mobile-drawer">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={`#${item.target}`}
              className="al-mobile-link"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.target);
              }}
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            className="al-nav-cta al-mobile-cta"
            onClick={() => {
              setMobileOpen(false);
              onOpenQuote("project");
            }}
          >
            <span>Let&apos;s Build</span>
            <ArrowUpRight size={15} />
          </button>
        </div>
      )}
    </header>
  );
}
