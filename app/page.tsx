"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Compass,
  Github,
  Grid,
  Home as HomeIcon,
  Image as ImageIcon,
  Layers,
  Linkedin,
  Mail,
  Mic,
  Music,
  Phone,
  Play,
  Scale,
  Send,
  Settings,
  ShieldCheck,
  Sparkles,
  Sun,
  User,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import AmbientPrismCanvas from "./components/AmbientPrismCanvas";
import IntroSplash from "./components/IntroSplash";
import Navbar, { type ChapterTheme } from "./components/Navbar";
import QuoteModal, { type CurrencyCode, type QuoteMode } from "./components/QuoteModal";
import ServiceWheel, { type ServiceItem } from "./components/ServiceWheel";
import {
  BangladeshConstellation,
  EmailBrandIcon,
  FacebookBrandIcon,
  GlobeBrandIcon,
  LexGlobalSeal,
  SunshotEmblem,
  WhatsAppBrandIcon,
} from "./components/SocialIcons";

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

const SUNSHOT_MODES: Record<string, { label: string; reply: string }> = {
  create: {
    label: "AI Image Generation",
    reply: "4K photorealistic concept rendered in 1.8s.",
  },
  video: {
    label: "AI Video Creation",
    reply: "60fps studio sequence synthesized with volumetric light.",
  },
  code: {
    label: "Smart Coding",
    reply: "Full-stack TypeScript module generated & verified.",
  },
  more: {
    label: "Intelligent Chat",
    reply: "Multi-modal reasoning active across 128K context.",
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

export default function HomePage() {
  const mainRef = useRef<HTMLDivElement>(null);
  const [introVisible, setIntroVisible] = useState(true);
  const [activeChapter, setActiveChapter] = useState(0);
  const [currency, setCurrency] = useState<CurrencyCode>("BDT");
  const [selectedServiceIdx, setSelectedServiceIdx] = useState(0);

  // Modal state
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteMode, setQuoteMode] = useState<QuoteMode>("project");
  const [quoteService, setQuoteService] = useState<string | undefined>(undefined);

  // Interactive SunShot phone state
  const [sunshotInput, setSunshotInput] = useState("");
  const [sunshotReply, setSunshotReply] = useState("Ready — select a capability or ask anything.");
  const [sunshotActiveTile, setSunshotActiveTile] = useState<string>("create");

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
    }
  }, []);

  // Mouse-responsive parallax CSS variables
  useEffect(() => {
    const root = mainRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onMove = (e: PointerEvent) => {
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
      el.scrollIntoView({ behavior: "smooth", block: "start" });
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
    setSunshotReply(`SunShot AI: Synthesizing "${sunshotInput.trim()}" across multimodal engines...`);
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

  const currentTheme = CHAPTER_THEMES[activeChapter] ?? "sapphire";
  const selectedService = SERVICES[selectedServiceIdx] ?? SERVICES[0];

  return (
    <div ref={mainRef} className={`lv-root lv-theme--${currentTheme}`}>
      {/* 8–10s Cinematic Editorial Intro */}
      <IntroSplash visible={introVisible} onComplete={() => setIntroVisible(false)} />

      {/* Subtle Sculptural 3D Glass Prisms & Brushed Rings */}
      <AmbientPrismCanvas activeChapter={activeChapter} />

      {/* Minimal Luxury Header */}
      <Navbar
        activeChapter={activeChapter}
        onNavigate={scrollToSection}
        onOpenQuote={(mode) => openQuoteModal(mode)}
      />

      <main>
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
              <div className="lv-index">
                <strong>01</strong>
                <span>/ 06</span>
              </div>
              <p className="lv-kicker">BD TOP RANKING AI INNOVATION LAB</p>
              <h1 id="hero-headline" className="lv-headline">
                Engineering
                <br />
                the Future.
              </h1>
              <p className="lv-lead">
                Bangladesh-born AI and product research lab building intelligent software, digital infrastructure, and scalable systems for real-world impact.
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
                <button
                  type="button"
                  className="lv-pill-cta lv-pill-subtle"
                  onClick={() => setIntroVisible(true)}
                >
                  <Play size={12} fill="currentColor" />
                  <span>REPLAY INTRO</span>
                </button>
              </div>
            </div>

            {/* Center/Right Monumental 3D Atherious Emblem */}
            <div className="lv-visual lv-hero-visual">
              <div className="lv-hero-halo" aria-hidden="true" />
              <div className="lv-emblem-float lv-parallax-strong">
                <img
                  src="/cinematic/logo-a-3d.png"
                  alt="Atherious Labs 3D Sapphire Orbital Emblem"
                  className="lv-emblem-img"
                  fetchPriority="high"
                />
              </div>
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

          {/* Flowing silk-gold architectural ribbon matching Mockup 02 */}
          <svg className="lv-silk-ribbon lv-ribbon-amber" viewBox="0 0 1200 700" fill="none" aria-hidden="true">
            <path
              d="M680 650 C880 560, 1080 430, 1040 240 C1010 100, 1140 50, 1240 20"
              stroke="url(#amber-ribbon-grad)"
              strokeWidth="18"
              strokeLinecap="round"
              opacity="0.48"
            />
            <path
              d="M640 520 C840 460, 950 280, 1180 180"
              stroke="url(#amber-ribbon-grad)"
              strokeWidth="6"
              strokeLinecap="round"
              opacity="0.35"
            />
            <defs>
              <linearGradient id="amber-ribbon-grad" x1="650" y1="600" x2="1200" y2="50" gradientUnits="userSpaceOnUse">
                <stop stopColor="#f59e0b" stopOpacity="0" />
                <stop offset="0.45" stopColor="#fde68a" />
                <stop offset="1" stopColor="#d97706" stopOpacity="0.2" />
              </linearGradient>
            </defs>
          </svg>

          <div className="lv-stage-grid lv-product-grid">
            <div className="lv-rail lv-reveal">
              <div className="lv-index">
                <strong>02</strong>
                <span>/ 06</span>
              </div>
              <p className="lv-kicker">MULTIMODAL INTELLIGENCE</p>
              <h2 id="sunshot-headline" className="lv-headline">
                Beyond
                <br />
                the Limits.
              </h2>
              <p className="lv-lead">
                One intelligence. Infinite possibilities. Unified image generation, cinema-grade video synthesis, smart coding, and deep reasoning.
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
              {/* Interactive Photorealistic SunShot Smartphone */}
              <div className="lv-phone lv-phone-sunshot lv-parallax-strong">
                <div className="lv-phone-frame">
                  <div className="lv-phone-status">
                    <span>10:24</span>
                    <span className="lv-phone-island" />
                    <span>5G</span>
                  </div>
                  <div className="lv-phone-screen lv-sun-screen">
                    <SunshotEmblem className="lv-phone-sun-logo" />
                    <div className="lv-sun-wordmark">Sunshot</div>

                    <form className="lv-sun-prompt" onSubmit={handleSunshotSubmit}>
                      <input
                        type="text"
                        value={sunshotInput}
                        onChange={(e) => setSunshotInput(e.target.value)}
                        placeholder="Ask anything..."
                        aria-label="Ask SunShot AI"
                      />
                      <button type="submit" aria-label="Send prompt">
                        <Send size={12} />
                      </button>
                    </form>

                    <div className="lv-sun-tiles">
                      {[
                        { key: "create", label: "Create", Icon: ImageIcon },
                        { key: "video", label: "Video", Icon: Play },
                        { key: "code", label: "Code", Icon: Code2 },
                        { key: "more", label: "More", Icon: Grid },
                      ].map(({ key, label, Icon }) => (
                        <button
                          key={key}
                          type="button"
                          className={`lv-sun-tile ${sunshotActiveTile === key ? "is-active" : ""}`}
                          onClick={() => {
                            setSunshotActiveTile(key);
                            setSunshotReply(SUNSHOT_MODES[key].reply);
                          }}
                        >
                          <Icon size={17} />
                          <span>{label}</span>
                        </button>
                      ))}
                    </div>

                    <div className="lv-sun-reply">{sunshotReply}</div>
                  </div>
                </div>
              </div>

              {/* Floating Golden SunShot Spiral Emblem on right matching Mockup 02 */}
              <div className="lv-sunshot-orb lv-parallax-med" aria-hidden="true">
                <SunshotEmblem className="lv-sunshot-orb-svg" />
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
              <div className="lv-index">
                <strong>03</strong>
                <span>/ 06</span>
              </div>
              <p className="lv-kicker">LEGAL INTELLIGENCE · A PRODUCT OF ATHERIOUS LABS</p>
              <h2 id="lexglobal-headline" className="lv-headline">
                Justice Meets
                <br />
                Intelligence.
              </h2>
              <p className="lv-lead">
                Bangladesh&apos;s AI-powered legal ecosystem empowering everyday citizens, practicing lawyers, and law students with instant statutory intelligence.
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
                  href="https://lexglobalbd.live/"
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
              <BangladeshConstellation className="lv-bd-map lv-parallax-med" />

              <div className="lv-justice-wrap lv-parallax-strong">
                <img
                  src="/cinematic/statue-justice-3d.png"
                  alt="Bronze Lady Justice Statue holding scales"
                  className="lv-justice-img"
                  loading="lazy"
                />
              </div>

              <div className="lv-lex-seal-float lv-parallax-med">
                <LexGlobalSeal className="lv-lex-seal-svg" />
              </div>

              <div className="lv-law-books" aria-hidden="true">
                <span>JUSTICE</span>
                <span>LAW</span>
                <span>BANGLADESH</span>
              </div>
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

          {/* Flowing Crimson Silk Fabric Wave Layer matching Mockup 04 */}
          <div className="lv-crimson-silk" aria-hidden="true" />

          <div className="lv-stage-grid lv-product-grid">
            <div className="lv-rail lv-reveal">
              <div className="lv-index">
                <strong>04</strong>
                <span>/ 06</span>
              </div>
              <p className="lv-kicker">VOICE INTELLIGENCE</p>
              <h2 id="cherry-headline" className="lv-headline">
                Your Voice.
                <br />
                Your Control.
              </h2>
              <p className="lv-lead">
                &ldquo;Hey Cherry.&rdquo; — Your intelligent AI voice assistant orchestrating calls, media, applications, and smart environments with natural speech.
              </p>

              <dl className="lv-specs">
                <div>
                  <dt>WAKE PHRASE</dt>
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
              {/* Interactive Photorealistic Cherry Smartphone */}
              <div className="lv-phone lv-phone-cherry lv-parallax-strong">
                <div className="lv-phone-frame">
                  <div className="lv-phone-status">
                    <span>9:41</span>
                    <span className="lv-phone-island" />
                    <span>5G</span>
                  </div>
                  <div className="lv-phone-screen lv-cherry-screen">
                    <div className="lv-cherry-mini-orb" aria-hidden="true" />
                    <div className="lv-cherry-logo">
                      Cherr<span>y</span>
                    </div>

                    <button
                      type="button"
                      className={`lv-cherry-mic ${cherryListening ? "is-listening" : ""}`}
                      onClick={handleCherryMicClick}
                      aria-label={cherryListening ? "Pause Cherry listening" : "Activate Cherry listening"}
                    >
                      <Mic size={24} />
                    </button>

                    <div className="lv-cherry-status">
                      {cherryListening ? "Listening..." : "Tap mic to speak"}
                    </div>
                    <div className="lv-cherry-prompt">{CHERRY_PROMPTS[cherryPromptIdx]}</div>
                  </div>
                </div>
              </div>

              {/* Right Floating Crimson Voice Orb + 5 Ruby App Tiles matching Mockup 04 */}
              <div className="lv-cherry-orbit lv-parallax-med" aria-hidden="true">
                <div className={`lv-cherry-hero-orb ${cherryListening ? "is-pulsing" : ""}`}>
                  <svg viewBox="0 0 120 120" className="lv-cherry-wave-svg">
                    <path
                      d="M12 60 Q32 28, 52 60 T90 60 T112 60"
                      fill="none"
                      stroke="#fda4af"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M10 62 Q38 88, 62 52 T112 60"
                      fill="none"
                      stroke="#f43f5e"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      opacity="0.8"
                    />
                  </svg>
                </div>

                <span className="lv-ruby-tile tile-1"><Phone size={17} /></span>
                <span className="lv-ruby-tile tile-2"><Grid size={17} /></span>
                <span className="lv-ruby-tile tile-3"><Music size={17} /></span>
                <span className="lv-ruby-tile tile-4"><HomeIcon size={17} /></span>
                <span className="lv-ruby-tile tile-5"><Settings size={17} /></span>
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
              <div className="lv-index">
                <strong>05</strong>
                <span>/ 06</span>
              </div>
              <p className="lv-kicker">SERVICES &amp; TRANSPARENT PRICING</p>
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
              <div className="lv-price-rows" role="list">
                {SERVICES.map((svc, idx) => (
                  <button
                    key={svc.id}
                    type="button"
                    className={`lv-price-row ${selectedServiceIdx === idx ? "is-selected" : ""}`}
                    onClick={() => setSelectedServiceIdx(idx)}
                  >
                    <span className="lv-price-name">{svc.title}</span>
                    <span className="lv-price-line" aria-hidden="true" />
                    <span className="lv-price-val">
                      {currency === "BDT" ? svc.bdt : svc.usd}
                      <small>/{svc.unit}</small>
                    </span>
                  </button>
                ))}
              </div>

              {/* Selected Service Detail Box */}
              <div className="lv-selected-service">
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
              </div>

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
              <div className="lv-index">
                <strong>06</strong>
                <span>/ 06</span>
              </div>
              <p className="lv-kicker">LEADERSHIP &amp; CONTACT</p>
              <h2 id="about-headline" className="lv-headline">
                Built for
                <br />
                the World.
              </h2>
              <p className="lv-lead">
                <strong>Nahid Alom</strong>, Founder &amp; Director — Atherious Labs. Bangladesh-born AI and product research lab uniting deep engineering with global craft.
              </p>

              <div className="lv-signature-row">
                <span className="lv-artist-sig">The Artist</span>
                <span className="lv-sig-meta">Nahid Alom · Founder &amp; CEO</span>
              </div>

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

              {/* Inline Editorial Contact & Investment Form */}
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
            </div>

            {/* Right: EXACT ORIGINAL FOUNDER PHOTOGRAPH (/assets/founder.webp) */}
            <div className="lv-visual lv-founder-visual lv-reveal">
              <div className="lv-founder-frame lv-parallax-med">
                <img
                  src="/assets/founder.webp"
                  alt="Nahid Alom — Founder and CEO of Atherious Labs"
                  className="lv-founder-img"
                  loading="lazy"
                />
                <div className="lv-founder-vignette" aria-hidden="true" />
                <div className="lv-founder-badge">
                  <span>FOUNDER &amp; CEO</span>
                  <strong>Nahid Alom</strong>
                </div>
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
          </div>

          {/* Minimal Editorial Footer inside Chapter 06 */}
          <footer className="lv-footer">
            <div className="lv-footer-row">
              <div className="lv-footer-copy">
                <strong>ATHERIOUS LABS</strong> — Ideas. Intelligence. Infrastructure.
              </div>
              <div className="lv-footer-links">
                <a href="https://lexglobalbd.live/" target="_blank" rel="noreferrer">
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
      <div className="lv-bottom-bar">
        <div className="lv-bottom-left">
          <div className="lv-swipe-label">
            <span className="lv-swipe-rule" aria-hidden="true" />
            <span>SWIPE TO EXPLORE</span>
          </div>
          <div className="lv-social-icons" aria-label="Atherious Labs channels">
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Atherious Labs on Facebook"
              title="Facebook"
            >
              <FacebookBrandIcon size={20} />
            </a>
            <a
              href="https://wa.me/8801700000000?text=Hello%20Atherious%20Labs"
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
              type="button"
              className={`lv-dock-btn ${activeChapter === idx ? "is-active" : ""}`}
              onClick={() => scrollToSection(id)}
              aria-label={label}
              title={label}
            >
              <Icon size={16} />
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
