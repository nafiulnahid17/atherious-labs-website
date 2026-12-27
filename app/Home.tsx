"use client";

import { useEffect, useRef, useState } from "react";
import "./home.css";

const projects = [
  ["SunShot AI", "sunshot", "/products/sunshot-ai/"],
  ["LexGlobal BD", "lexglobal", "/products/lexglobal-bd/"],
  ["ReVector AI", "revector", "mailto:contact@atheriouslabs.com?subject=ReVector%20AI%20inquiry"],
];

function Arrow() {
  return <svg width="1em" height="1em" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M4 16 16 4M5 4h11v11"/>
  </svg>;
}

export default function HomePage() {
  const [menu, setMenu] = useState<"mobile" | "company" | null>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!menu) return;
    function outside(e: Event) {
      if (!header.current?.contains(e.target as Node)) setMenu(null);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        header.current?.querySelector<HTMLButtonElement>('button[aria-expanded=true]')?.focus();
        setMenu(null);
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [menu]);

  return <main className="depth">
    <section className="sea">
      <picture>
        <source media="(max-width: 760px) and (orientation: portrait)" srcSet="/home/depth-mobile.webp"/>
        <img className="ocean-art" src="/home/depth.webp" alt="" fetchPriority="high"/>
      </picture>
      <header ref={header} className="sea-head" onClick={e => {
        if ((e.target as Element).closest("a")) setMenu(null);
      }}>
        <a className="sea-brand" href="/"><img width="72" height="56" src="/home/brand.webp" alt=""/>Atherious Labs</a>
        <button className="sea-toggle" aria-label={menu === "mobile" ? "Close menu" : "Open menu"}
          aria-controls="sea-nav" aria-expanded={menu === "mobile"}
          onClick={() => setMenu(menu === "mobile" ? null : "mobile")}>
          <svg width="26" height="26" viewBox="0 0 26 26" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d={menu === "mobile" ? "M5 5L21 21M21 5L5 21" : "M2 7H24M2 13H24M2 19H24"}/>
          </svg>
        </button>
        <nav id="sea-nav" aria-label="Main" className={menu === "mobile" ? "open" : ""}>
          <a href="#projects">Projects</a>
          <a href="/services/">Services</a>
          <div className="sea-company">
            <button aria-expanded={menu === "company"} aria-controls="company-links"
              onClick={() => setMenu(menu === "company" ? null : "company")}>Company <span/></button>
            <div id="company-links">
              <a href="/about/">About us</a>
              <a href="/community/">Community</a>
              <a href="/partnership/">Partnerships</a>
              <a href="#replay-intro">Replay intro</a>
            </div>
          </div>
          <a href="/contact/">Contact</a>
          <a className="consult" href="mailto:contact@atheriouslabs.com?subject=Free%20consultation">Free consultation <Arrow/></a>
        </nav>
      </header>
      <div className="sea-copy">
        <h1>Intelligence,<br/>in depth.</h1>
        <div className="sea-actions">
          <a href="#projects">Explore projects</a>
          <a href="/services/">Services <Arrow/></a>
        </div>
      </div>
    </section>
    <section id="projects" aria-label="Featured projects">
      {projects.map(([name, image, href]) => <a key={name} href={href} aria-label={href.startsWith("mailto:") ? "Email us about ReVector AI" : name}>
        <div><img src={"/home/"+image+".webp"} alt=""/></div>{name}
      </a>)}
    </section>
    <div className="sea-more"><a href="/products/">All products <Arrow/></a></div>
  </main>;
}
