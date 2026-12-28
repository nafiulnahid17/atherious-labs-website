"use client";

import Lab from "../Lab";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Github,
  Image as ImageIcon,
  Layers,
  Linkedin,
  Mail,
  Mic,
  Play,
  Scale,
  Send,
  ShieldCheck,
  Sparkles,
  Sun,
  User,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { whatsappUrl } from "../contact";
import IntroSplash from "../components/IntroSplash";
import Navbar, { type ChapterTheme } from "../components/Navbar";
import QuoteModal, { type CurrencyCode, type QuoteMode } from "../components/QuoteModal";
import ServiceWheel, { type ServiceItem } from "../components/ServiceWheel";
import {
  EmailBrandIcon,
  FacebookBrandIcon,
  GlobeBrandIcon,
  WhatsAppBrandIcon,
} from "../components/SocialIcons";

// Temporarily disable the cinematic opening and replay controls.
const HERO_INTRO_ENABLED = false;

const CHAPTER_THEMES: ChapterTheme[] = [
  "sapphire",
  "amber",
  "gold",
  "crimson",
  "amethyst",
  "platinum",
];

const CHAPTER_IDS = ["home", "sunshot", "lexglobal", "cherry", "solutions", "about"];

const DOCK_ITEMS = [
  { id: "home", label: "01 Atherious Labs", Icon: Compass },
  { id: "sunshot", label: "02 SunShot AI", Icon: Sun },
  { id: "lexglobal", label: "03 LexGlobal BD", Icon: Scale },
  { id: "cherry", label: "04 Cherry AI", Icon: Mic },
  { id: "solutions", label: "05 Services & Pricing", Icon: Layers },
  { id: "about", label: "06 About & Contact", Icon: User },
];

function ChapterIndex({
  index,
  onNavigate,
}: {
  index: number;
  onNavigate: (id: string) => void;
}) {
  const last = CHAPTER_IDS.length;
  const previous = (index + last - 1) % last;
  const next = (index + 1) % last;

  return (
    <nav className="lv-index" aria-label="Chapter navigation">
      <button type="button" onClick={() => onNavigate(CHAPTER_IDS[previous])} aria-label="Previous chapter">
        <ChevronLeft aria-hidden="true" />
      </button>
      <strong>{String(index + 1).padStart(2, "0")}</strong>
      <span>/ {String(last).padStart(2, "0")}</span>
      <button type="button" onClick={() => onNavigate(CHAPTER_IDS[next])} aria-label="Next chapter">
        <ChevronRight aria-hidden="true" />
      </button>
    </nav>
  );
}

const SUNSHOT_MODES: Record<string, { label: string }> = {
  create: {
    label: "AI Image Generation",
  },
  video: {
    label: "AI Video Creation",
  },
  code: {
    label: "Smart Coding",
  },
  more: {
    label: "Intelligent Chat",
  },
};

const CHERRY_PROMPTS = [
  "“Hey Cherry, brief my morning schedule & launch SunShot.”",
  "“Hey Cherry, dim studio lights & play ambient focus.”",
  "“Hey Cherry, send investor brief to Atherious team.”",
];

const SERVICES: ServiceItem[] = [
  {
    id: "flagship-3d",
    priceLabel: "4K Web",
    shortLabel: "FLAGSHIP\n4K WEB",
    title: "Flagship 4K & 3D Web",
    subtitle: "Cinematic WebGL, GSAP & Next.js",
    bdt: "৳45,000",
    usd: "$390",
    unit: "starting",
    blurb: "High-performance editorial web platforms engineered to command attention.",
    features: [
      "4K visual direction & 3D sculptural motion",
      "Next.js + Cloudflare Edge performance",
      "Cursor parallax, WebGL & 60 FPS UI",
      "SEO, analytics & independent mobile polish",
    ],
  },
  {
    id: "ai-systems",
    priceLabel: "Custom AI",
    shortLabel: "CUSTOM\nAI SYSTEMS",
    title: "Custom AI & Agents",
    subtitle: "LLMs, Voice & Domain Automation",
    bdt: "৳95,000",
    usd: "$820",
    unit: "starting",
    blurb: "Intelligent agents, RAG systems, and Bengali/English voice automation built for your edge.",
    features: [
      "Custom RAG & multi-agent workflows",
      "Voice AI assistants & Bengali/English NLP",
      "Private API deployment & vector search",
      "Production monitoring & safety guardrails",
    ],
  },
  {
    id: "enterprise-os",
    priceLabel: "Enterprise OS",
    shortLabel: "ENTERPRISE\nOS",
    title: "Production & Business OS",
    subtitle: "JerseyOS · ReVector AI · VEXORA",
    bdt: "৳1,85,000",
    usd: "$1,600",
    unit: "starting",
    blurb: "Scalable, secure operating systems powering manufacturing and digital infrastructure.",
    features: [
      "End-to-end ERP & manufacturing AI",
      "Automated artwork & vector pipelines",
      "Real-time analytics & predictive ops",
      "Dedicated SLA & cloud architecture",
    ],
  },
  {
    id: "research-retainer",
    priceLabel: "Ongoing Support",
    shortLabel: "ONGOING\nR&D SUPPORT",
    title: "Dedicated R&D Partner",
    subtitle: "Embedded Atherious Engineering Squad",
    bdt: "Custom",
    usd: "Custom",
    unit: "monthly",
    blurb: "Dedicated Atherious AI architects and engineers growing alongside your roadmap.",
    features: [
      "Direct access to Atherious AI architects",
      "Rapid prototyping to global launch",
      "Full IP ownership & source handoff",
      "Priority roadmap & security audits",
    ],
  },
];

function StudioObjects() {
  return (
    <div className="lv-studio-objects lv-parallax-med" aria-hidden="true">
      <img src="/cinematic/metal-ring.webp" alt="" />
      <img src="/cinematic/prism.webp" alt="" />
      <img src="/cinematic/metal-ring.webp" alt="" />
      <img src="/cinematic/prism.webp" alt="" />
    </div>
  );
}

function HomePage() {
  const mainRef = useRef<HTMLDivElement>(null);
  const [introVisible, setIntroVisible] = useState<boolean>(HERO_INTRO_ENABLED);
  const [activeChapter, setActiveChapter] = useState(0);
  const [currency, setCurrency] = useState<CurrencyCode>("BDT");
  const [selectedServiceIdx, setSelectedServiceIdx] = useState(3);

  // Modal state
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteMode, setQuoteMode] = useState<QuoteMode>("project");
  const [quoteService, setQuoteService] = useState<string | undefined>(undefined);

  // Interactive SunShot phone state
  const [sunshotInput, setSunshotInput] = useState("");
  const [sunshotReply, setSunshotReply] = useState("");
  const [sunshotActiveTile, setSunshotActiveTile] = useState<string | null>(null);

  // Interactive Cherry voice state
  const [cherryListening, setCherryListening] = useState(true);
  const [cherryPromptIdx, setCherryPromptIdx] = useState(0);

  // Contact hub state
  const [contactTab, setContactTab] = useState<"project" | "investment" | "challenge">("project");
  const [contactNote, setContactNote] = useState("");
  const [subscribeNote, setSubscribeNote] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (
      params.get("skipIntro") === "1" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setIntroVisible(false);
    } else if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, []);

  // Mouse-responsive parallax CSS variables
  useEffect(() => {
    const root = mainRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      root.style.setProperty("--mx", nx.toFixed(4));
      root.style.setProperty("--my", ny.toFixed(4));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  // GSAP ScrollTrigger chapter tracking & smooth editorial reveals
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>(".lv-chapter");

      sections.forEach((sec, idx) => {
        ScrollTrigger.create({
          trigger: sec,
          start: "top 55%",
          end: "bottom 45%",
          onEnter: () => setActiveChapter(idx),
          onEnterBack: () => setActiveChapter(idx),
        });

        if (!reduced && idx > 0) {
          const reveals = sec.querySelectorAll(".lv-reveal");
          if (reveals.length > 0) {
            gsap.fromTo(
              reveals,
              { y: 32, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.08,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: sec,
                  start: "top 78%",
                  once: true,
                },
              }
            );
          }

          const visual = sec.querySelector<HTMLElement>(".lv-visual");
          if (visual) {
            gsap.fromTo(visual, { "--art-offset": "25px" }, {
              "--art-offset": "-25px",
              ease: "none",
              scrollTrigger: {
                trigger: sec,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            });
          }
          const watermark = sec.querySelector<HTMLElement>(".lv-watermark");
          if (watermark) {
            gsap.fromTo(
              watermark,
              { yPercent: -8 },
              {
                yPercent: 8,
                ease: "none",
                scrollTrigger: {
                  trigger: sec,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              }
            );
          }
        }
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        block: "start",
      });
    }
  }, []);

  const stepChapter = useCallback(
    (delta: number) => {
      const next = (activeChapter + delta + CHAPTER_IDS.length) % CHAPTER_IDS.length;
      scrollToSection(CHAPTER_IDS[next]);
    },
    [activeChapter, scrollToSection]
  );

  const openQuoteModal = useCallback((mode: QuoteMode = "project", serviceName?: string) => {
    setQuoteMode(mode);
    setQuoteService(serviceName);
    setQuoteOpen(true);
  }, []);

  function handleSunshotSubmit(e: FormEvent) {
    e.preventDefault();
    if (!sunshotInput.trim()) return;
    setSunshotReply(`Example prompt: “${sunshotInput.trim()}”`);
    setSunshotInput("");
  }

  function handleCherryMicClick() {
    setCherryListening((prev) => !prev);
    setCherryPromptIdx((prev) => (prev + 1) % CHERRY_PROMPTS.length);
  }

  function handleContactSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const subjectInput = String(data.get("subject") || "");
    const message = String(data.get("message") || "");
    const prefix =
      contactTab === "investment"
        ? "[Investment / Partnership]"
        : contactTab === "challenge"
          ? "[Market Best Price Challenge]"
          : "[Project Inquiry]";

    const fullSubject = `${prefix} ${subjectInput || name}`;
    const body = `Name: ${name}\nEmail: ${email}\nType: ${contactTab}\n\n${message}`;
    window.location.href = `mailto:contact@atheriouslabs.com?subject=${encodeURIComponent(
      fullSubject
    )}&body=${encodeURIComponent(body)}`;
    setContactNote("Your email draft has been opened for contact@atheriouslabs.com.");
  }

  function handleSubscribe(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") || "");
    window.location.href = `mailto:contact@atheriouslabs.com?subject=${encodeURIComponent(
      "Atherious Labs Release Updates"
    )}&body=${encodeURIComponent(`Please add ${email} to Atherious Labs updates.`)}`;
    setSubscribeNote("Release update request prepared.");
  }

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const buttons = Array.from(mainRef.current?.querySelectorAll<HTMLElement>(".lv-pill-cta") ?? []);
    const cleanups = buttons.map((button) => {
      const move = (event: PointerEvent) => {
        const box = button.getBoundingClientRect();
        button.style.setProperty("--magnet-x", `${(event.clientX - box.left - box.width / 2) * 0.08}px`);
        button.style.setProperty("--magnet-y", `${(event.clientY - box.top - box.height / 2) * 0.2}px`);
      };
      const reset = () => {
        button.style.removeProperty("--magnet-x");
        button.style.removeProperty("--magnet-y");
      };
      button.addEventListener("pointermove", move);
      button.addEventListener("pointerleave", reset);
      return () => {
        button.removeEventListener("pointermove", move);
        button.removeEventListener("pointerleave", reset);
      };
    });
    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  const closeIntro = useCallback(() => setIntroVisible(false), []);

  const currentTheme = CHAPTER_THEMES[activeChapter] ?? "sapphire";
  const selectedService = SERVICES[selectedServiceIdx] ?? SERVICES[0];

  return (
    <div ref={mainRef} className={`lv-root lv-theme--${currentTheme}`}>
      {/* 8–10s Cinematic Editorial Intro */}
      {introVisible && <IntroSplash onComplete={closeIntro} />}

      {/* Minimal Luxury Header */}
      <Navbar
        activeChapter={activeChapter}
        inert={introVisible}
        onNavigate={scrollToSection}
        onOpenQuote={(mode) => openQuoteModal(mode)}
      />

      <main inert={introVisible}>
        {/* ================================================================
            01 / 06 — ATHERIOUS LABS (MIDNIGHT SAPPHIRE EDITORIAL)
        ================================================================ */}
        <section id="home" className="lv-chapter lv-chapter-01" aria-labelledby="hero-headline">
          <div className="lv-watermark" aria-hidden="true">
            ATHERIOUS
          </div>

          <div className="lv-stage-grid lv-hero-grid">
            {/* Left Editorial Rail */}
            <div className="lv-rail">
              <ChapterIndex index={0} onNavigate={scrollToSection} />
              <p className="lv-kicker">BANGLADESH AI RESEARCH LAB</p>
              <h1 id="hero-headline" className="lv-headline">
                Engineering
                <br />
                the Future.
              </h1>
              <p className="lv-lead">
                Engineering Intelligent Systems for the Future.
              </p>

              <dl className="lv-specs">
                <div>
                  <dt>FOCUS</dt>
                  <dd>AI Systems &amp; Digital Infrastructure</dd>
                </div>
                <div>
                  <dt>PROJECTS</dt>
                  <dd>LexGlobal BD · Vexora AI · SunShot AI · Cherry AI</dd>
                </div>
              </dl>

              <div className="lv-cta-group">
                <button
                  type="button"
                  className="lv-pill-cta"
                  onClick={() => scrollToSection("sunshot")}
                >
                  <span>EXPLORE UNIVERSE</span>
                  <ArrowRight size={14} />
                </button>
                {HERO_INTRO_ENABLED && (
                  <button
                    type="button"
                    className="lv-pill-cta lv-pill-subtle"
                    onClick={() => setIntroVisible(true)}
                  >
                    <Play size={12} fill="currentColor" />
                    <span>REPLAY INTRO</span>
                  </button>
                )}
              </div>
            </div>

            {/* Center/Right Monumental 3D Atherious Emblem */}
            <div className="lv-visual lv-hero-visual">
              <div className="lv-emblem-float lv-parallax-strong">
                <img
                  src="/cinematic/atherious-emblem.webp"
                  alt="Atherious Labs orbital emblem"
                  className="lv-emblem-img"
                  fetchPriority="high"
                />
              </div>
              <StudioObjects />
              <div className="lv-floor-shadow" aria-hidden="true" />
            </div>
          </div>
        </section>

        {/* ================================================================
            02 / 06 — SUNSHOT AI (WARM BURNISHED AMBER EDITORIAL)
        ================================================================ */}
        <section id="sunshot" className="lv-chapter lv-chapter-02" aria-labelledby="sunshot-headline">
          <div className="lv-watermark" aria-hidden="true">
            SUNSHOT
          </div>

          <div className="lv-stage-grid lv-product-grid">
            <div className="lv-rail lv-reveal">
              <ChapterIndex index={1} onNavigate={scrollToSection} />
              <p className="lv-kicker">MULTIMODAL INTELLIGENCE</p>
              <h2 id="sunshot-headline" className="lv-headline">
                Beyond
                <br />
                the Limits.
              </h2>
              <p className="lv-lead">
                One intelligence.<br />Infinite possibilities.
              </p>

              <dl className="lv-specs">
                <div>
                  <dt>ENGINE</dt>
                  <dd>Image · Video · Smart Code · Chat</dd>
                </div>
                <div>
                  <dt>PLATFORM</dt>
                  <dd>Web &amp; Mobile Flagship Suite</dd>
                </div>
              </dl>

              <div className="lv-cta-group">
                <button
                  type="button"
                  className="lv-pill-cta"
                  onClick={() => openQuoteModal("project", "Custom AI System / Voice Agent")}
                >
                  <span>EXPERIENCE SUNSHOT</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>

            <div className="lv-visual lv-sunshot-visual lv-reveal">
              <img className="lv-art lv-sun-orbit" src="/cinematic/sunshot-orbit.webp" alt="" loading="lazy" />
              <img className="lv-art lv-sun-emblem" src="/cinematic/sunshot-emblem.webp" alt="" loading="lazy" />
              <div className="lv-device lv-device-sun lv-parallax-strong">
                <img src="/cinematic/sunshot-device.webp" alt="SunShot AI smartphone preview" loading="lazy" />
                <form className="lv-device-prompt" onSubmit={handleSunshotSubmit}>
                  <input
                    value={sunshotInput}
                    onChange={(e) => setSunshotInput(e.target.value)}
                    placeholder="Ask anything..."
                    aria-label="Try an example SunShot prompt"
                    maxLength={160}
                  />
                  <button type="submit" aria-label="Preview prompt"><Send size={16} /></button>
                </form>
                <div className="lv-device-tiles">
                  {Object.entries(SUNSHOT_MODES).map(([key, mode]) => (
                    <button
                      key={key}
                      type="button"
                      aria-label={mode.label}
                      aria-pressed={sunshotActiveTile === key}
                      onClick={() => {
                        setSunshotActiveTile(key);
                        setSunshotReply(mode.label);
                      }}
                    />
                  ))}
                </div>
                <output className="lv-device-output" aria-live="polite">{sunshotReply}</output>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            03 / 06 — LEXGLOBAL BD (OBSIDIAN & ANTIQUE GOLD EDITORIAL)
        ================================================================ */}
        <section id="lexglobal" className="lv-chapter lv-chapter-03" aria-labelledby="lexglobal-headline">
          <div className="lv-watermark" aria-hidden="true">
            LEXGLOBAL
          </div>

          <div className="lv-stage-grid lv-product-grid">
            <div className="lv-rail lv-reveal">
              <ChapterIndex index={2} onNavigate={scrollToSection} />
              <p className="lv-kicker">LEGAL INTELLIGENCE</p>
              <h2 id="lexglobal-headline" className="lv-headline">
                Justice Meets
                <br />
                Intelligence.
              </h2>
              <p className="lv-lead">
                Bangladesh’s AI-powered legal ecosystem for people, lawyers and students.
              </p>

              <dl className="lv-specs">
                <div>
                  <dt>DOMAIN</dt>
                  <dd>lexglobalbd.live</dd>
                </div>
                <div>
                  <dt>AUDIENCE</dt>
                  <dd>People · Lawyers · Students</dd>
                </div>
              </dl>

              <div className="lv-cta-group">
                <a
                  href="/products/lexglobal-bd/"
                  target="_blank"
                  rel="noreferrer"
                  className="lv-pill-cta"
                >
                  <span>EXPLORE LEXGLOBAL</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            <div className="lv-visual lv-lex-visual lv-reveal">
              <img className="lv-art lv-bd-map" src="/cinematic/bangladesh-map.webp" alt="Map of Bangladesh" loading="lazy" />
              <img className="lv-art lv-lex-light" src="/cinematic/lexglobal-light.webp" alt="" loading="lazy" />
              <div className="lv-justice-wrap lv-parallax-strong">
                <img
                  src="/cinematic/justice-ensemble.webp"
                  alt="Bronze Lady Justice with scales, a gavel and books"
                  className="lv-justice-img"
                  loading="lazy"
                />
              </div>
              <img className="lv-art lv-lex-seal-float lv-parallax-med" src="/cinematic/lexglobal-seal.webp" alt="LexGlobal BD" loading="lazy" />
            </div>
          </div>
        </section>

        {/* ================================================================
            04 / 06 — CHERRY AI (VELVETY CRIMSON SILK EDITORIAL)
        ================================================================ */}
        <section id="cherry" className="lv-chapter lv-chapter-04" aria-labelledby="cherry-headline">
          <div className="lv-watermark" aria-hidden="true">
            CHERRY
          </div>

          <div className="lv-stage-grid lv-product-grid">
            <div className="lv-rail lv-reveal">
              <ChapterIndex index={3} onNavigate={scrollToSection} />
              <p className="lv-kicker">VOICE INTELLIGENCE</p>
              <h2 id="cherry-headline" className="lv-headline">
                Your Voice.
                <br />
                Your Control.
              </h2>
              <p className="lv-lead">
                Hey Cherry — intelligent voice automation across calls, media and home.
              </p>

              <dl className="lv-specs">
                <div>
                  <dt>WAKE</dt>
                  <dd>Hey Cherry</dd>
                </div>
                <div>
                  <dt>CAPABILITY</dt>
                  <dd>Speak · Connect · Control · Automate</dd>
                </div>
              </dl>

              <div className="lv-cta-group">
                <button
                  type="button"
                  className="lv-pill-cta"
                  onClick={() => openQuoteModal("project", "Custom AI System / Voice Agent")}
                >
                  <span>EXPERIENCE CHERRY</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>

            <div className="lv-visual lv-cherry-visual lv-reveal">
              <img className="lv-art lv-cherry-silk" src="/cinematic/cherry-silk.webp" alt="" loading="lazy" />
              <img className="lv-art lv-cherry-chips lv-parallax-med" src="/cinematic/cherry-chips.webp" alt="" loading="lazy" />
              <img className="lv-art lv-cherry-orb" src="/cinematic/cherry-orb.webp" alt="" loading="lazy" />
              <div className="lv-device lv-device-cherry lv-parallax-strong">
                <img src="/cinematic/cherry-device.webp" alt="Cherry AI voice assistant preview" loading="lazy" />
                <button
                  type="button"
                  className="lv-device-mic"
                  onClick={handleCherryMicClick}
                  aria-pressed={cherryListening}
                  aria-label={cherryListening ? "Pause listening preview" : "Resume listening preview"}
                />
                <output className="lv-cherry-device-status" aria-live="polite">
                  {cherryListening ? "Listening..." : "Tap mic to speak"}
                </output>
                {cherryPromptIdx !== 0 && <p className="lv-cherry-device-example">{CHERRY_PROMPTS[cherryPromptIdx]}</p>}
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            05 / 06 — SERVICES & PRICING (SMOKED AMETHYST + INTERACTIVE WHEEL)
        ================================================================ */}
        <section id="solutions" className="lv-chapter lv-chapter-05" aria-labelledby="solutions-headline">
          <div className="lv-watermark" aria-hidden="true">
            SOLUTIONS
          </div>

          <div className="lv-stage-grid lv-solutions-grid">
            <div className="lv-rail lv-reveal">
              <ChapterIndex index={4} onNavigate={scrollToSection} />
              <p className="lv-kicker">SERVICES &amp; PRICING</p>
              <h2 id="solutions-headline" className="lv-headline">
                Engineered
                <br />
                for Impact.
              </h2>

              {/* Functional BDT / USD Currency Toggle matching Mockup 05 */}
              <div className="lv-currency-pill" role="group" aria-label="Currency selector">
                <button
                  type="button"
                  className={currency === "BDT" ? "is-active" : ""}
                  onClick={() => setCurrency("BDT")}
                  aria-pressed={currency === "BDT"}
                >
                  BDT
                </button>
                <button
                  type="button"
                  className={currency === "USD" ? "is-active" : ""}
                  onClick={() => setCurrency("USD")}
                  aria-pressed={currency === "USD"}
                >
                  USD
                </button>
              </div>

              {/* Verified Service Prices — clickable & synced with the 3D Wheel */}
              <div className="lv-price-rows" aria-label="Service prices">
                {SERVICES.map((svc, idx) => (
                  <button
                    key={svc.id}
                    type="button"
                    className={`lv-price-row ${selectedServiceIdx === idx ? "is-selected" : ""}`}
                    onClick={() => setSelectedServiceIdx(idx)}
                    aria-pressed={selectedServiceIdx === idx}
                  >
                    <span className="lv-price-name">{svc.priceLabel}</span>
                    <span className="lv-price-line" aria-hidden="true" />
                    <span className="lv-price-val">
                      {currency === "BDT" ? svc.bdt : svc.usd}
                      <small>/{svc.unit}</small>
                    </span>
                  </button>
                ))}
              </div>

              {/* Selected Service Detail Box */}
              <details className="lv-selected-service">
                <summary>Service details</summary>
                <div className="lv-selected-head">
                  <strong>{selectedService.title}</strong>
                  <span>{selectedService.subtitle}</span>
                </div>
                <ul className="lv-selected-feats">
                  {selectedService.features.map((feat) => (
                    <li key={feat}>
                      <Check size={13} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </details>

              {/* Market Best Price Challenge Badge matching Mockup 05 */}
              <button
                type="button"
                className="lv-challenge-badge"
                onClick={() => openQuoteModal("challenge", selectedService.title)}
              >
                <span className="lv-challenge-check">
                  <Check size={15} />
                </span>
                <span className="lv-challenge-text">
                  <strong>MARKET BEST PRICE CHALLENGE</strong>
                  <em>WE BEAT COMPARABLE QUOTES</em>
                </span>
              </button>

              <div className="lv-cta-group">
                <button
                  type="button"
                  className="lv-pill-cta"
                  onClick={() => openQuoteModal("project", selectedService.title)}
                >
                  <span>REQUEST QUOTATION</span>
                  <ArrowRight size={14} />
                </button>
                <a
                  href="https://vexora.atheriouslabs.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="lv-pill-cta lv-pill-subtle"
                >
                  <span>VEXORA LIVE</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            {/* Right Interactive 3D Circular Service Wheel */}
            <div className="lv-visual lv-wheel-stage lv-reveal">
              <ServiceWheel
                services={SERVICES}
                selectedIndex={selectedServiceIdx}
                currency={currency}
                onSelect={setSelectedServiceIdx}
              />
            </div>
          </div>
        </section>

        {/* ================================================================
            06 / 06 — ABOUT & CONTACT (PLATINUM & MUTED SAGE EDITORIAL)
        ================================================================ */}
        <section id="about" className="lv-chapter lv-chapter-06" aria-labelledby="about-headline">
          <div className="lv-watermark" aria-hidden="true">
            ATHERIOUS
          </div>

          <div className="lv-stage-grid lv-about-grid">
            {/* Left Editorial Bio + Direct Contact Console */}
            <div className="lv-rail lv-about-rail lv-reveal">
              <ChapterIndex index={5} onNavigate={scrollToSection} />
              <p className="lv-kicker">LEADERSHIP &amp; CONTACT</p>
              <h2 id="about-headline" className="lv-headline">
                Built for
                <br />
                the World.
              </h2>
              <p className="lv-lead lv-founder-title">
                <strong>MD.NAHID (THE ARTIST)</strong>
                <span>FOUNDER &amp; CEO</span>
                <span>ATHERIOUS LABS</span>
              </p>

              <dl className="lv-specs">
                <div>
                  <dt>EMAIL</dt>
                  <dd>
                    <a href="mailto:contact@atheriouslabs.com">contact@atheriouslabs.com</a>
                  </dd>
                </div>
                <div>
                  <dt>WEB</dt>
                  <dd>
                    <a href="https://atheriouslabs.com" target="_blank" rel="noreferrer">
                      www.atheriouslabs.com
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="lv-cta-group">
                <button type="button" className="lv-pill-cta" onClick={() => scrollToSection("contact")}>
                  START A PROJECT <ArrowRight size={14} />
                </button>
              </div>
            </div>
            <div className="lv-visual lv-founder-visual lv-reveal">
              <StudioObjects />
              <img
                src="/cinematic/nahid-artist-awards.webp"
                className="lv-art lv-founder-photo lv-parallax-med"
                alt="Md. Nahid (The Artist), Founder and CEO of Atherious Labs, at the Bangladesh Achievers Award and Leadership Summit Dhaka"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lv-contact-content">
            <div id="contact" className="lv-contact-panel">
                <div className="lv-contact-tabs" role="tablist">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={contactTab === "project"}
                    className={contactTab === "project" ? "is-active" : ""}
                    onClick={() => setContactTab("project")}
                  >
                    Project Inquiry
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={contactTab === "investment"}
                    className={contactTab === "investment" ? "is-active" : ""}
                    onClick={() => setContactTab("investment")}
                  >
                    Investment &amp; Partners
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={contactTab === "challenge"}
                    className={contactTab === "challenge" ? "is-active" : ""}
                    onClick={() => setContactTab("challenge")}
                  >
                    Price Challenge
                  </button>
                </div>

                <form className="lv-contact-form" onSubmit={handleContactSubmit}>
                  <div className="lv-form-pair">
                    <input
                      aria-label="Your Name"
                      name="name"
                      placeholder="Your Name *"
                      required
                      maxLength={100}
                    />
                    <input
                      aria-label="Your Email"
                      name="email"
                      type="email"
                      placeholder="Your Email *"
                      required
                    />
                  </div>
                  <input
                    aria-label="Subject"
                    name="subject"
                    placeholder={
                      contactTab === "investment"
                        ? "Fund / Organization & Partnership Focus *"
                        : contactTab === "challenge"
                          ? `Competing Quote (${currency}) & Scope *`
                          : "Project Subject *"
                    }
                    required
                    maxLength={200}
                  />
                  <textarea
                    aria-label="Message"
                    name="message"
                    rows={3}
                    required
                    placeholder="Share your goals, timeline, or partnership inquiry..."
                  />
                  <div className="lv-contact-submit">
                    <span className="lv-trust-line">
                      <ShieldCheck size={13} /> Direct to Nahid Alom &amp; Core Lab
                    </span>
                    <button type="submit" className="lv-pill-cta">
                      <span>START A PROJECT</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                  {contactNote && (
                    <p className="lv-form-note" aria-live="polite">
                      {contactNote}
                    </p>
                  )}
                </form>
              </div>

              <div className="lv-founder-links">
                <a
                  href="https://linkedin.com/in/nafiul-al-nahid"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Nahid Alom on LinkedIn"
                >
                  <Linkedin size={15} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://github.com/nafiulnahid17"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Atherious Labs GitHub"
                >
                  <Github size={15} />
                  <span>GitHub</span>
                </a>
                <a href="mailto:contact@atheriouslabs.com" aria-label="Email Atherious Labs">
                  <Mail size={15} />
                  <span>Email</span>
                </a>
              </div>
          </div>

          {/* Minimal Editorial Footer inside Chapter 06 */}
          <footer className="lv-footer">
            <div className="lv-footer-row">
              <div className="lv-footer-copy">
                <strong>ATHERIOUS LABS</strong> — Ideas. Intelligence. Infrastructure.
              </div>
              <div className="lv-footer-links">
                <a href="/products/lexglobal-bd/" target="_blank" rel="noreferrer">
                  LexGlobal BD
                </a>
                <a href="https://vexora.atheriouslabs.com/" target="_blank" rel="noreferrer">
                  VEXORA
                </a>
                <a href="#sunshot" onClick={(e) => { e.preventDefault(); scrollToSection("sunshot"); }}>
                  SunShot AI
                </a>
                <a href="#cherry" onClick={(e) => { e.preventDefault(); scrollToSection("cherry"); }}>
                  Cherry AI
                </a>
              </div>
              <form className="lv-footer-sub" onSubmit={handleSubscribe}>
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="Release updates email"
                  aria-label="Email for release updates"
                />
                <button type="submit" aria-label="Subscribe">
                  <ArrowRight size={14} />
                </button>
              </form>
            </div>
            {subscribeNote && <p className="lv-sub-note">{subscribeNote}</p>}
            <div className="lv-footer-legal">
              <span>© {new Date().getFullYear()} Atherious Labs · Bangladesh to the World</span>
              <span>
                <Sparkles size={11} /> All Rights Reserved
              </span>
            </div>
          </footer>
        </section>
      </main>

      {/* ================================================================
          PERSISTENT LENSVERSE BOTTOM CHROME
          (Left: SWIPE TO EXPLORE + Brand Social Icons | Center: 6-Item Glass Dock | Right: ← 01 →)
      ================================================================ */}
      <div className="lv-bottom-bar" inert={introVisible}>
        <div className="lv-bottom-left">
          <div className="lv-swipe-label">
            <span className="lv-swipe-rule" aria-hidden="true" />
            <span>SWIPE TO EXPLORE</span>
          </div>
          <div className="lv-social-icons" aria-label="Atherious Labs channels">
            <a
              href="https://www.facebook.com/atheriouslabs"
              target="_blank"
              rel="noreferrer"
              aria-label="Atherious Labs on Facebook"
              title="Facebook"
            >
              <FacebookBrandIcon size={20} />
            </a>
            <a
              href={whatsappUrl("Hello Atherious Labs")}
              target="_blank"
              rel="noreferrer"
              aria-label="Chat on WhatsApp"
              title="WhatsApp"
            >
              <WhatsAppBrandIcon size={20} />
            </a>
            <a
              href="https://atheriouslabs.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Atherious Labs Website"
              title="Website"
            >
              <GlobeBrandIcon size={18} />
            </a>
            <a
              href="mailto:contact@atheriouslabs.com"
              aria-label="Email Atherious Labs"
              title="Email"
            >
              <EmailBrandIcon size={18} />
            </a>
          </div>
        </div>

        {/* Translucent Frosted Glass 6-Chapter Dock */}
        <nav className="lv-dock" aria-label="Chapter switcher">
          {DOCK_ITEMS.map(({ id, label, Icon }, idx) => (
            <button
              key={id}
              aria-current={activeChapter === idx ? "location" : undefined}
              type="button"
              className={`lv-dock-btn ${activeChapter === idx ? "is-active" : ""}`}
              onClick={() => scrollToSection(id)}
              aria-label={label}
              title={label}
            >
              {id === "home" ? <img src="/cinematic/atherious-emblem.webp" alt="" /> : <Icon size={16} />}
            </button>
          ))}
        </nav>

        {/* Right Chapter Stepper ← 01 → */}
        <div className="lv-stepper" aria-label="Previous and next chapter">
          <button
            type="button"
            onClick={() => stepChapter(-1)}
            aria-label="Previous chapter"
          >
            <ArrowLeft size={14} />
          </button>
          <span className="lv-stepper-num">0{activeChapter + 1}</span>
          <button
            type="button"
            onClick={() => stepChapter(1)}
            aria-label="Next chapter"
          >
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* Quotation / Best Price Challenge / Investment Modal */}
      <QuoteModal
        open={quoteOpen}
        initialMode={quoteMode}
        initialService={quoteService}
        currency={currency}
        onClose={() => setQuoteOpen(false)}
      />
    </div>
  );
}

export default function ExplorePage(){
 const [legacy,setLegacy]=useState(false);
 useEffect(()=>{if(location.hash && location.hash!=="portfolio")setLegacy(true)},[]);
 return legacy?<HomePage/>:<Lab path="explore"/>;
}
