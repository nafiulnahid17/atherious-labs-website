"use client";

import {
  Bell, Users, Handshake,
  Box,
  ChevronRight,
  Home,
  Info,
  Layers3,
  Mail,
  Menu,
  MessageSquareMore,
  Play,
  Search,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import "./home.css";

import { categories } from "./navigation";
const MENU = categories.map(([href,label],i)=>({href:"/"+href+"/",label,Icon:[Layers3,Box,Users,Handshake,Info,Mail][i]}));

const NAV_ITEMS = [
  { label: "Home", href: "/", Icon: Home },
  { label: "Products", href: "/explore/#sunshot", Icon: Box },
  { label: "Services", href: "/explore/#solutions", Icon: Layers3 },
  { label: "About", href: "/explore/#about", Icon: Info },
  { label: "Connect", href: "/explore/#contact", Icon: Mail },
];

export default function HomePage() {
  const worldRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [noticeOpen, setNoticeOpen] = useState(false);
  const [query, setQuery] = useState("");
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dataSaver = !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || dataSaver) return;
    let visible = true;
    const sync = () => {
      if (!visible || document.hidden || document.documentElement.dataset.entrance) {
        video.pause();
        return;
      }
      video.play().then(() => setVideoReady(true)).catch(() => setVideoReady(false));
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("atherious:entrance", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("atherious:entrance", sync);
    };
  }, []);

  useEffect(() => {
    const world = worldRef.current;
    if (!world || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = world.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      world.style.setProperty("--mx", x.toFixed(3));
      world.style.setProperty("--my", y.toFixed(3));
    };
    world.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => world.removeEventListener("pointermove", onPointerMove);
  }, []);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setSearchOpen(false);
        setNoticeOpen(false);
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const searchResults = [NAV_ITEMS[0],...MENU,...NAV_ITEMS.slice(1)].filter((item) =>
    item.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <main ref={worldRef} className="home-world">
      <div className={`home-scene ${videoReady ? "is-moving" : ""}`} aria-hidden="true">
        <picture className="home-scene__poster">
          <source media="(max-width: 700px), (max-width: 820px) and (orientation: portrait)" srcSet="/home/hero-mobile-poster.webp" />
          <img src="/home/hero-desktop-poster.webp" alt="" fetchPriority="high" />
        </picture>
        <video
          ref={videoRef}
          className="home-scene__video"
          muted
          playsInline
          loop
          preload="none"

          aria-hidden="true"
        >
          <source media="(max-width: 700px), (max-width: 820px) and (orientation: portrait)" src="/media/entrance/v1/home-mobile.mp4" type="video/mp4" />
          <source src="/media/entrance/v1/home-desktop.mp4" type="video/mp4" />
        </video>
        <div className="home-scene__grade" />
        <div className="home-scene__vignette" />
        <div className="home-scene__grain" />
      </div>

      <header className="home-header">
        <a href="/" className="home-brand" aria-label="Atherious Labs home">
          <img src="/home/brand.webp" alt="" />
          <span className="home-brand__name">ATHERIOUS <b>LABS</b></span>
          <span className="home-brand__rule" />
          <span className="home-brand__tagline">ENGINEERING INTELLIGENT<br />SYSTEMS FOR THE FUTURE</span>
        </a>
        <div className="home-tools">
          <button className="home-icon-button" type="button" aria-label="Search" onClick={() => { setSearchOpen(true); setNoticeOpen(false); }}>
            <Search />
          </button>
          <button className="home-icon-button home-icon-button--bell" type="button" aria-label="Atherious Labs updates" onClick={() => { setNoticeOpen((v) => !v); setSearchOpen(false); }}>
            <Bell />
            <span className="home-notification-dot" />
          </button>
          <button className="home-icon-button home-icon-button--menu" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((v) => !v)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-copy">
          <p className="home-eyebrow"><span /> WELCOME TO</p>
          <h1 id="home-title">Atherious<br />Labs</h1>
          <p className="home-subtitle">Engineering Intelligent<br className="desktop-break" /> Systems for the Future.</p>
          <p className="home-description">
            An AI-native technology company building intelligent products, platforms and digital experiences for people, businesses and society.
          </p>
          <div className="home-actions">
            <a className="home-cta home-cta--primary" href="/explore/#sunshot">
              <span className="home-cta__orb"><Play fill="currentColor" /></span>
              <span>Explore Products</span>
              <ChevronRight className="home-cta__arrow" />
            </a>
            <a className="home-cta home-cta--secondary" href="/explore/#contact">
              <MessageSquareMore />
              <span>Get in Touch</span>
            </a>
          </div>
        </div>
      </section>

      <nav className="home-dock" aria-label="Main navigation">
        {NAV_ITEMS.map(({ label, href, Icon }) => (
          <a key={label} className={`home-dock__item ${label === "Home" ? "is-active" : ""}`} href={href} aria-current={label === "Home" ? "page" : undefined}>
            <span className="home-dock__icon"><Icon strokeWidth={1.8} /></span>
            <span className="home-dock__label">{label}</span>
          </a>
        ))}
      </nav>

      <div hidden={!menuOpen} className="home-popover home-menu" role="dialog" aria-label="Site menu">
          <div className="home-popover__top"><span>Explore Atherious</span><button type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)}><X /></button></div>
          {MENU.map(({ label, href, Icon }) => <a key={label} href={href} onClick={() => setMenuOpen(false)}><Icon /><span>{label}</span><ChevronRight /></a>)}
      </div>

      {searchOpen && (
        <div className="home-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) setSearchOpen(false); }}>
          <div className="home-search" role="dialog" aria-modal="true" aria-label="Search Atherious Labs">
            <div className="home-search__field"><Search /><input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search Atherious Labs" /><button type="button" aria-label="Close search" onClick={() => setSearchOpen(false)}><X /></button></div>
            <div className="home-search__results">{searchResults.length ? searchResults.map(({ label, href, Icon }) => <a key={label} href={href} onClick={() => setSearchOpen(false)}><Icon /><span>{label}</span><ChevronRight /></a>) : <p>No pages match “{query}”.</p>}</div>
          </div>
        </div>
      )}

      {noticeOpen && (
        <aside className="home-popover home-notice" role="dialog" aria-label="Atherious Labs updates">
          <div className="home-popover__top"><span>Latest from the lab</span><button type="button" aria-label="Close updates" onClick={() => setNoticeOpen(false)}><X /></button></div>
          <p><span className="home-notice__pulse" /> Building intelligent systems for a more connected future.</p>
          <a href="/explore/#about" onClick={() => setNoticeOpen(false)}>Meet the lab <ChevronRight /></a>
        </aside>
      )}
    </main>
  );
}
