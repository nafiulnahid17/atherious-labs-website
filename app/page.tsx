"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Atom,
  BriefcaseBusiness,
  Check,
  CircuitBoard,
  Code2,
  Cpu,
  Github,
  Globe2,
  Grid,
  Home as HomeIcon,
  Image as ImageIcon,
  Linkedin,
  Mail,
  MessageSquare,
  Mic,
  Music,
  Network,
  Phone,
  Play,
  Search,
  Send,
  Settings,
  ShieldCheck,
  Sparkles,
  Trophy,
  Video,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import CherryWaveform from "./components/CherryWaveform";
import CosmicCanvas from "./components/CosmicCanvas";
import IntroSplash from "./components/IntroSplash";
import Navbar, { type ChapterAccent } from "./components/Navbar";
import QuoteModal, { type CurrencyCode, type QuoteMode } from "./components/QuoteModal";
import {
  AtheriousLogoMark,
  BangladeshConstellation,
  EmailBrandIcon,
  FacebookBrandIcon,
  GlobeBrandIcon,
  LexGlobalSeal,
  SunshotEmblem,
  WhatsAppBrandIcon,
} from "./components/SocialIcons";

const CHAPTER_ACCENTS: ChapterAccent[] = [
  "blue",
  "orange",
  "gold",
  "crimson",
  "violet",
  "platinum",
];

const CHAPTER_IDS = ["home", "sunshot", "lexglobal", "cherry", "solutions", "about"];

const SUNSHOT_MODES: Record<string, { label: string; reply: string }> = {
  create: {
    label: "AI Image Generation",
    reply: "4K photorealistic orbital concept rendered in 1.8s.",
  },
  video: {
    label: "AI Video Creation",
    reply: "Cinematic 60fps sequence synthesized with volumetric lighting.",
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
  "“Hey Cherry, draft investor update to Atherious team.”",
];

const SERVICES = [
  {
    id: "flagship-3d",
    badge: "Most Popular",
    title: "Flagship 4K & 3D Web",
    subtitle: "Cinematic WebGL, GSAP & Next.js",
    bdt: "৳45,000",
    usd: "$390",
    unit: "starting",
    features: [
      "4K UHD visual direction & 3D motion",
      "Next.js + Cloudflare Edge performance",
      "Cursor parallax, WebGL & 60 FPS UI",
      "SEO, analytics & mobile-first polish",
    ],
  },
  {
    id: "ai-systems",
    badge: "Core Lab",
    title: "Custom AI & Agents",
    subtitle: "LLMs, Voice & Domain Automation",
    bdt: "৳95,000",
    usd: "$820",
    unit: "starting",
    features: [
      "Custom RAG & multi-agent workflows",
      "Voice AI assistants & Bengali/English NLP",
      "Private API deployment & vector search",
      "Production monitoring & safety guardrails",
    ],
  },
  {
    id: "enterprise-os",
    badge: "Enterprise",
    title: "Production & Business OS",
    subtitle: "JerseyOS · ReVector AI · VEXORA",
    bdt: "৳1,85,000",
    usd: "$1,600",
    unit: "starting",
    features: [
      "End-to-end ERP & manufacturing AI",
      "Automated artwork & vector pipelines",
      "Real-time analytics & predictive ops",
      "Dedicated SLA & cloud architecture",
    ],
  },
  {
    id: "research-retainer",
    badge: "Dedicated Lab",
    title: "Dedicated R&D Partner",
    subtitle: "Embedded Atherious Engineering Squad",
    bdt: "Custom",
    usd: "Custom",
    unit: "monthly",
    features: [
      "Direct access to Atherious AI architects",
      "Rapid prototyping to global launch",
      "IP ownership & full source handoff",
      "Priority roadmap & security audits",
    ],
  },
];

const CAPABILITIES = [
  { icon: Atom, title: "AI Systems", text: "Foundational & specialized AI products" },
  { icon: BriefcaseBusiness, title: "Legal Tech", text: "Accessible legal intelligence (LexGlobal BD)" },
  { icon: CircuitBoard, title: "Production OS", text: "JerseyOS, ReVector AI & VEXORA" },
  { icon: Network, title: "Automation", text: "Autonomous workflows at enterprise scale" },
  { icon: Search, title: "Deep Research", text: "Exploring next-generation human interfaces" },
  { icon: Globe2, title: "Global Reach", text: "Engineered in Bangladesh for the world" },
];

export default function HomePage() {
  const mainRef = useRef<HTMLDivElement>(null);
  const [introVisible, setIntroVisible] = useState(true);
  const [activeChapter, setActiveChapter] = useState(0);
  const [currency, setCurrency] = useState<CurrencyCode>("BDT");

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

  // Skip intro automatically if user prefers reduced motion or passes ?skipIntro=1
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (
      params.get("skipIntro") === "1" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setIntroVisible(false);
    }
  }, []);

  // Cursor-responsive 3D parallax variables
  useEffect(() => {
    const root = mainRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2; // -1..1
      const ny = (e.clientY / window.innerHeight - 0.5) * 2; // -1..1
      root.style.setProperty("--mx", nx.toFixed(4));
      root.style.setProperty("--my", ny.toFixed(4));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  // GSAP ScrollTrigger chapter tracking & cinematic reveals
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>(".chapter-section");

      sections.forEach((sec, idx) => {
        ScrollTrigger.create({
          trigger: sec,
          start: "top 52%",
          end: "bottom 48%",
          onEnter: () => setActiveChapter(idx),
          onEnterBack: () => setActiveChapter(idx),
        });

        if (!reduced) {
          const reveals = sec.querySelectorAll(".gsap-reveal");
          if (reveals.length > 0 && idx > 0) {
            gsap.fromTo(
              reveals,
              { y: 38, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.85,
                stagger: 0.08,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: sec,
                  start: "top 76%",
                  once: true,
                },
              }
            );
          }

          const bg = sec.querySelector<HTMLElement>(".chapter-bg-img");
          if (bg) {
            gsap.fromTo(
              bg,
              { scale: 1.09, yPercent: -4 },
              {
                scale: 1.01,
                yPercent: 4,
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

  const openQuoteModal = useCallback((mode: QuoteMode = "project", serviceName?: string) => {
    setQuoteMode(mode);
    setQuoteService(serviceName);
    setQuoteOpen(true);
  }, []);

  function handleSunshotSubmit(e: FormEvent) {
    e.preventDefault();
    if (!sunshotInput.trim()) return;
    setSunshotReply(`SunShot AI: Synthesizing "${sunshotInput.trim()}" across multi-modal engines...`);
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
    setContactNote(
      "Your email app has been opened with your formatted inquiry to contact@atheriouslabs.com."
    );
  }

  function handleSubscribe(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") || "");
    window.location.href = `mailto:contact@atheriouslabs.com?subject=${encodeURIComponent(
      "Atherious Labs Universe Updates"
    )}&body=${encodeURIComponent(`Please add ${email} to Atherious Labs product releases.`)}`;
    setSubscribeNote("Email request prepared — send to join our release list.");
  }

  const currentAccent = CHAPTER_ACCENTS[activeChapter] ?? "blue";

  return (
    <div ref={mainRef} className={`al-universe al-accent--${currentAccent}`}>
      {/* 10-Second Cinematic Logo Assembly Intro */}
      <IntroSplash visible={introVisible} onComplete={() => setIntroVisible(false)} />

      {/* Persistent 60 FPS Three.js WebGL Starfield & Orbital Rings */}
      <CosmicCanvas activeChapter={activeChapter} />

      {/* Fixed Theme-Reactive Navigation Bar */}
      <Navbar
        activeChapter={activeChapter}
        accent={currentAccent}
        onNavigate={scrollToSection}
        onOpenQuote={(mode) => openQuoteModal(mode)}
      />

      {/* Right-Edge Chapter Rail (Desktop) */}
      <aside className="chapter-rail" aria-label="Chapter navigation">
        {CHAPTER_IDS.map((id, idx) => (
          <button
            key={id}
            type="button"
            className={`chapter-rail-dot ${activeChapter === idx ? "is-active" : ""}`}
            onClick={() => scrollToSection(id)}
            aria-label={`Jump to section 0${idx + 1}`}
            title={`0${idx + 1} / 06`}
          />
        ))}
      </aside>

      <main>
        {/* ================================================================
            CHAPTER 01 / 06 — HOMEPAGE (COSMIC BLUE)
        ================================================================ */}
        <section id="home" className="chapter-section chapter-hero" aria-labelledby="hero-headline">
          <div className="chapter-bg">
            <img
              src="/cinematic/bg-hero-blue.jpg"
              alt=""
              className="chapter-bg-img"
              fetchPriority="high"
            />
            <div className="chapter-shade shade-blue" />
            <div className="hero-solar-flare" aria-hidden="true" />
            <div className="hero-orbital-arc" aria-hidden="true" />
          </div>

          {/* Left-edge NEXT SECTION indicator matching mockup */}
          <button
            type="button"
            className="hero-next-edge"
            onClick={() => scrollToSection("sunshot")}
            aria-label="Scroll to next section"
          >
            <span className="edge-dot" />
            <span className="edge-line" />
            <span>NEXT<br />SECTION</span>
          </button>

          <div className="chapter-container hero-stage">
            {/* Monumental ATHERIOUS + Floating 3D Sapphire A Emblem + LABS */}
            <div className="hero-wordmark-wrap">
              <div className="hero-giant-text" aria-hidden="true">
                <span className="hero-giant-left">ATHE</span>
                <span className="hero-giant-gap" />
                <span className="hero-giant-right">IOUS</span>
              </div>

              <div className="hero-emblem-3d parallax-strong">
                <div className="hero-emblem-glow" />
                <img
                  src="/cinematic/logo-a-3d.png"
                  alt="Atherious Labs 3D Metallic Orbital Emblem"
                  className="hero-emblem-img"
                  fetchPriority="high"
                />
              </div>

              <span className="hero-labs-sub" aria-hidden="true">LABS</span>
            </div>

            {/* Metallic Italic Headline */}
            <div className="hero-copy">
              <h1 id="hero-headline" className="hero-title">
                <span className="metallic-silver">ENGINEERING</span>
                <br />
                <span className="metallic-silver">THE </span>
                <span className="metallic-cyan">FUTURE.</span>
              </h1>

              <div className="hero-tagline-row">
                <span className="hero-rule" />
                <p>Engineering Intelligent Systems for the Future.</p>
                <span className="hero-rule" />
              </div>

              <div className="hero-cta-row">
                <button
                  type="button"
                  className="al-cta-primary al-cta-blue"
                  onClick={() => scrollToSection("sunshot")}
                >
                  <span>Explore Our Universe</span>
                  <ArrowUpRight size={17} />
                </button>
                <button
                  type="button"
                  className="al-cta-glass al-cta-glass-blue"
                  onClick={() => openQuoteModal("project")}
                >
                  <span>Start a Project</span>
                  <ArrowUpRight size={17} />
                </button>
              </div>
            </div>
          </div>

          {/* Bottom HUD matching mockup */}
          <div className="chapter-hud hud-blue">
            <button
              type="button"
              className="hud-discover"
              onClick={() => setIntroVisible(true)}
            >
              <span className="hud-play-circle">
                <Play size={13} fill="currentColor" />
              </span>
              <span>DISCOVER MORE</span>
              <span className="hud-short-line" />
            </button>

            <button
              type="button"
              className="hud-scroll-pill"
              onClick={() => scrollToSection("sunshot")}
              aria-label="Scroll to SunShot AI"
            >
              <span className="scroll-capsule">
                <ArrowDown size={15} />
              </span>
              <span>SCROLL</span>
            </button>

            <div className="hud-pillars">BUILD · INNOVATE · TRANSFORM</div>
          </div>
        </section>

        {/* ================================================================
            CHAPTER 02 / 06 — SUNSHOT AI (SOLAR ORANGE)
        ================================================================ */}
        <section id="sunshot" className="chapter-section chapter-sunshot" aria-labelledby="sunshot-headline">
          <div className="chapter-bg">
            <img
              src="/cinematic/bg-sunshot-orange.jpg"
              alt=""
              className="chapter-bg-img"
              loading="lazy"
            />
            <div className="chapter-shade shade-orange" />
          </div>

          <div className="chapter-container product-grid-2col">
            {/* Left Content */}
            <div className="product-left gsap-reveal">
              <div className="sunshot-brand-row">
                <SunshotEmblem className="sunshot-emblem-spin" />
                <span className="sunshot-wordmark">
                  <strong>Sun</strong><em>shot</em>
                </span>
              </div>

              <h2 id="sunshot-headline" className="sunshot-title">
                <span className="metallic-chrome-warm">BEYOND</span>
                <br />
                <span className="metallic-solar">THE LIMITS.</span>
              </h2>

              <div className="solar-flare-divider" />
              <p className="product-subtitle">One Intelligence. Infinite Possibilities.</p>

              <div className="product-cta-wrap">
                <button
                  type="button"
                  className="al-cta-primary al-cta-orange"
                  onClick={() => openQuoteModal("project", "Custom AI System / Voice Agent")}
                >
                  <span>Experience SunShot</span>
                  <ArrowUpRight size={17} />
                </button>
              </div>
            </div>

            {/* Right Interactive 3D Phone + Floating Feature Cards */}
            <div className="product-stage sunshot-stage gsap-reveal">
              <div className="solar-orbit-ring ring-a" aria-hidden="true" />
              <div className="solar-orbit-ring ring-b" aria-hidden="true" />

              {/* Floating Card 1: AI Image Generation */}
              <button
                type="button"
                className={`float-card sun-card-tl parallax-med ${sunshotActiveTile === "create" ? "is-selected" : ""}`}
                onClick={() => {
                  setSunshotActiveTile("create");
                  setSunshotReply(SUNSHOT_MODES.create.reply);
                }}
              >
                <div className="float-card-head">
                  <ImageIcon size={15} />
                  <span>AI Image Generation</span>
                </div>
                <div className="float-card-preview sun-preview-img" />
              </button>

              {/* Floating Card 2: AI Video Creation */}
              <button
                type="button"
                className={`float-card sun-card-tr parallax-med ${sunshotActiveTile === "video" ? "is-selected" : ""}`}
                onClick={() => {
                  setSunshotActiveTile("video");
                  setSunshotReply(SUNSHOT_MODES.video.reply);
                }}
              >
                <div className="float-card-head">
                  <Video size={15} />
                  <span>AI Video Creation</span>
                </div>
                <div className="float-card-preview sun-preview-vid" />
              </button>

              {/* Floating Card 3: Smart Coding */}
              <button
                type="button"
                className={`float-card sun-card-bl parallax-med ${sunshotActiveTile === "code" ? "is-selected" : ""}`}
                onClick={() => {
                  setSunshotActiveTile("code");
                  setSunshotReply(SUNSHOT_MODES.code.reply);
                }}
              >
                <div className="float-card-head">
                  <Code2 size={15} />
                  <span>Smart Coding</span>
                </div>
                <div className="float-card-code">
                  <code>const ai = init(&quot;sunshot&quot;);</code>
                  <code>await ai.architect(4k);</code>
                </div>
              </button>

              {/* Floating Card 4: Intelligent Chat */}
              <button
                type="button"
                className={`float-card sun-card-br parallax-med ${sunshotActiveTile === "more" ? "is-selected" : ""}`}
                onClick={() => {
                  setSunshotActiveTile("more");
                  setSunshotReply(SUNSHOT_MODES.more.reply);
                }}
              >
                <div className="float-card-head">
                  <MessageSquare size={15} />
                  <span>Intelligent Chat</span>
                </div>
                <div className="float-card-brain">
                  <Cpu size={28} />
                </div>
              </button>

              {/* 3D Tilted Interactive Smartphone */}
              <div className="phone-3d phone-sunshot parallax-strong">
                <div className="phone-bezel">
                  <div className="phone-status-bar">
                    <span>10:24</span>
                    <span className="phone-notch" />
                    <span>5G</span>
                  </div>

                  <div className="phone-screen-body">
                    <SunshotEmblem className="phone-sun-icon" />
                    <div className="phone-app-name">Sunshot</div>

                    <form className="phone-prompt-bar" onSubmit={handleSunshotSubmit}>
                      <input
                        type="text"
                        value={sunshotInput}
                        onChange={(e) => setSunshotInput(e.target.value)}
                        placeholder="Ask anything..."
                        aria-label="Ask SunShot AI"
                      />
                      <button type="submit" aria-label="Send prompt">
                        <Send size={13} />
                      </button>
                    </form>

                    <div className="phone-tile-grid">
                      {[
                        { key: "create", label: "Create", Icon: ImageIcon },
                        { key: "video", label: "Video", Icon: Play },
                        { key: "code", label: "Code", Icon: Code2 },
                        { key: "more", label: "More", Icon: Grid },
                      ].map(({ key, label, Icon }) => (
                        <button
                          key={key}
                          type="button"
                          className={`phone-tile ${sunshotActiveTile === key ? "is-active" : ""}`}
                          onClick={() => {
                            setSunshotActiveTile(key);
                            setSunshotReply(SUNSHOT_MODES[key].reply);
                          }}
                        >
                          <Icon size={18} />
                          <span>{label}</span>
                        </button>
                      ))}
                    </div>

                    <div className="phone-live-reply">{sunshotReply}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Pills Row */}
          <div className="product-pills-row gsap-reveal">
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              className="al-pill-btn al-pill-orange"
            >
              <FacebookBrandIcon size={20} />
              <span>Facebook</span>
            </a>
            <button
              type="button"
              className="al-pill-btn al-pill-orange"
              onClick={() => openQuoteModal("project", "Custom AI System / Voice Agent")}
            >
              <GlobeBrandIcon size={19} />
              <span>Visit Website »</span>
            </button>
            <a
              href="mailto:contact@atheriouslabs.com?subject=SunShot%20AI%20Inquiry"
              className="al-pill-btn al-pill-orange"
            >
              <EmailBrandIcon size={19} />
              <span>Email Us</span>
            </a>
          </div>

          {/* Bottom HUD */}
          <div className="chapter-hud hud-orange">
            <button
              type="button"
              className="hud-counter-btn"
              onClick={() => scrollToSection("lexglobal")}
            >
              <span className="hud-down-circle">
                <ArrowDown size={14} />
              </span>
              <span className="hud-mono">02 / 06</span>
            </button>
            <div className="hud-center-pillars">CHAT · CREATE · CODE · AUTOMATE</div>
            <div className="hud-arrows">
              <button type="button" onClick={() => scrollToSection("home")} aria-label="Previous section">
                <ArrowLeft size={15} />
              </button>
              <button type="button" onClick={() => scrollToSection("lexglobal")} aria-label="Next section">
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </section>

        {/* ================================================================
            CHAPTER 03 / 06 — LEXGLOBAL BD (ROYAL GOLD)
        ================================================================ */}
        <section id="lexglobal" className="chapter-section chapter-lexglobal" aria-labelledby="lexglobal-headline">
          <div className="chapter-bg">
            <img
              src="/cinematic/bg-lexglobal-gold.jpg"
              alt=""
              className="chapter-bg-img"
              loading="lazy"
            />
            <div className="chapter-shade shade-gold" />
          </div>

          <div className="chapter-container product-grid-2col lex-grid">
            {/* Left Regal Column */}
            <div className="product-left gsap-reveal">
              <div className="lex-badge-row">
                <LexGlobalSeal className="lex-seal-svg" />
                <span className="lex-badge-divider" aria-hidden="true" />
                <div className="lex-attribution">
                  <small>A Product of</small>
                  <strong>
                    Atherious <span>Labs</span>
                  </strong>
                </div>
              </div>

              <h2 id="lexglobal-headline" className="lex-title">
                <span className="metallic-silver-serif">LEX</span>
                <span className="metallic-royal-gold">GLOBAL </span>
                <span className="metallic-silver-serif">BD</span>
              </h2>

              <div className="lex-tagline">
                — JUSTICE <span>MEETS</span> INTELLIGENCE. —
              </div>
              <p className="product-subtitle">Bangladesh&apos;s AI-Powered Legal Ecosystem.</p>

              <div className="product-cta-wrap">
                <a
                  href="https://lexglobalbd.live/"
                  target="_blank"
                  rel="noreferrer"
                  className="al-cta-primary al-cta-gold"
                >
                  <span>Explore LexGlobal BD</span>
                  <ArrowUpRight size={17} />
                </a>
              </div>

              <div className="lex-pills-inline">
                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="al-pill-btn al-pill-gold"
                >
                  <FacebookBrandIcon size={19} />
                  <span>Facebook</span>
                </a>
                <a
                  href="https://lexglobalbd.live/"
                  target="_blank"
                  rel="noreferrer"
                  className="al-pill-btn al-pill-gold"
                >
                  <GlobeBrandIcon size={18} />
                  <span>Visit Website</span>
                </a>
                <a
                  href="mailto:contact@atheriouslabs.com?subject=LexGlobal%20BD%20Inquiry"
                  className="al-pill-btn al-pill-gold"
                >
                  <EmailBrandIcon size={18} />
                  <span>Email Us</span>
                </a>
              </div>

              <div className="lex-pillars">PEOPLE · LAWYERS · STUDENTS</div>
            </div>

            {/* Right 3D Lady Justice + Golden Bangladesh Constellation */}
            <div className="product-stage lex-stage gsap-reveal">
              <div className="gold-orbit-arc" aria-hidden="true" />
              <BangladeshConstellation className="bd-constellation parallax-med" />

              <div className="justice-3d-wrap parallax-strong">
                <img
                  src="/cinematic/statue-justice-3d.png"
                  alt="3D Bronze Lady Justice Statue holding scales"
                  className="justice-statue-img"
                  loading="lazy"
                />
              </div>

              <div className="law-books-stack" aria-hidden="true">
                <div className="law-book">JUSTICE</div>
                <div className="law-book">LAW</div>
                <div className="law-book">BANGLADESH</div>
              </div>
            </div>
          </div>

          {/* Bottom HUD */}
          <div className="chapter-hud hud-gold">
            <div className="hud-progress-group">
              <span className="hud-mono">03 / 06</span>
              <span className="hud-gold-bar">
                <span style={{ width: "50%" }} />
              </span>
            </div>
            <div className="hud-arrows">
              <button type="button" onClick={() => scrollToSection("sunshot")} aria-label="Previous section">
                <ArrowLeft size={15} />
              </button>
              <button type="button" onClick={() => scrollToSection("cherry")} aria-label="Next section">
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </section>

        {/* ================================================================
            CHAPTER 04 / 06 — CHERRY AI (CRIMSON RED)
        ================================================================ */}
        <section id="cherry" className="chapter-section chapter-cherry" aria-labelledby="cherry-headline">
          <div className="chapter-bg">
            <img
              src="/cinematic/bg-cherry-crimson.jpg"
              alt=""
              className="chapter-bg-img"
              loading="lazy"
            />
            <div className="chapter-shade shade-crimson" />
            <CherryWaveform active={cherryListening} />
          </div>

          <div className="chapter-container product-grid-2col">
            {/* Left Crimson Column */}
            <div className="product-left cherry-left gsap-reveal">
              <div className={`cherry-orb ${cherryListening ? "is-pulsing" : ""}`} aria-hidden="true">
                <svg viewBox="0 0 120 120" className="cherry-orb-wave">
                  <path
                    d="M12 60 Q32 30, 50 60 T88 60 T112 60"
                    fill="none"
                    stroke="#ff6b81"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M12 60 Q36 86, 60 54 T110 60"
                    fill="none"
                    stroke="#ff1e42"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    opacity="0.75"
                  />
                </svg>
              </div>

              <div className="cherry-wordmark-row">
                <div className="cherry-eq-icon" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
                <h2 id="cherry-headline" className="cherry-title">
                  Cherr<span>y</span>
                </h2>
              </div>

              <div className="cherry-tagline">
                <span className="cherry-rule" />
                <span>YOUR VOICE. YOUR CONTROL.</span>
                <span className="cherry-rule" />
              </div>

              <p className="product-subtitle">Your Intelligent AI Voice Assistant.</p>
              <p className="cherry-wake-phrase">
                &ldquo;Hey <span>Cherry.</span>&rdquo;
              </p>

              <div className="product-cta-wrap">
                <button
                  type="button"
                  className="al-cta-primary al-cta-crimson"
                  onClick={() => openQuoteModal("project", "Custom AI System / Voice Agent")}
                >
                  <span>Experience Cherry</span>
                  <ArrowUpRight size={17} />
                </button>
              </div>
            </div>

            {/* Right Interactive 3D Cherry Voice Smartphone + Floating Crimson App Tiles */}
            <div className="product-stage cherry-stage gsap-reveal">
              <div className="crimson-orbit-ring ring-c1" aria-hidden="true" />
              <div className="crimson-orbit-ring ring-c2" aria-hidden="true" />
              <div className="crimson-pedestal" aria-hidden="true" />

              {/* 5 Floating Glass App Tiles matching mockup */}
              <div className="cherry-app-tile tile-phone parallax-med" title="Voice Calls">
                <Phone size={20} />
              </div>
              <div className="cherry-app-tile tile-music parallax-med" title="Media Control">
                <Music size={20} />
              </div>
              <div className="cherry-app-tile tile-apps parallax-med" title="App Launcher">
                <Grid size={20} />
              </div>
              <div className="cherry-app-tile tile-home parallax-med" title="Smart Home">
                <HomeIcon size={20} />
              </div>
              <div className="cherry-app-tile tile-settings parallax-med" title="Automation Settings">
                <Settings size={20} />
              </div>

              <div className="phone-3d phone-cherry parallax-strong">
                <div className="phone-bezel">
                  <div className="phone-status-bar">
                    <span>9:41</span>
                    <span className="phone-notch" />
                    <span>5G</span>
                  </div>

                  <div className="phone-screen-body cherry-phone-body">
                    <div className="cherry-mini-orb" />
                    <div className="cherry-phone-logo">
                      Cherr<span>y</span>
                    </div>

                    <button
                      type="button"
                      className={`cherry-mic-btn ${cherryListening ? "is-listening" : ""}`}
                      onClick={handleCherryMicClick}
                      aria-label={cherryListening ? "Pause Cherry listening" : "Activate Cherry listening"}
                    >
                      <Mic size={26} />
                    </button>

                    <div className="cherry-status-text">
                      {cherryListening ? "Listening..." : "Tap mic to speak"}
                    </div>
                    <div className="cherry-prompt-preview">
                      {CHERRY_PROMPTS[cherryPromptIdx]}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Pills Row */}
          <div className="product-pills-row gsap-reveal">
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              className="al-pill-btn al-pill-crimson"
            >
              <FacebookBrandIcon size={20} />
              <span>Facebook</span>
            </a>
            <button
              type="button"
              className="al-pill-btn al-pill-crimson"
              onClick={() => openQuoteModal("project", "Custom AI System / Voice Agent")}
            >
              <GlobeBrandIcon size={19} />
              <span>Visit Website</span>
            </button>
            <a
              href="mailto:contact@atheriouslabs.com?subject=Cherry%20AI%20Inquiry"
              className="al-pill-btn al-pill-crimson"
            >
              <EmailBrandIcon size={19} />
              <span>Email Us</span>
            </a>
          </div>

          {/* Bottom HUD */}
          <div className="chapter-hud hud-crimson">
            <button
              type="button"
              className="hud-counter-btn"
              onClick={() => scrollToSection("solutions")}
            >
              <span className="hud-down-circle">
                <ArrowDown size={14} />
              </span>
              <span className="hud-mono">04 / 06</span>
            </button>
            <div className="hud-center-pillars">SPEAK · CONNECT · CONTROL · AUTOMATE</div>
            <div className="hud-arrows">
              <button type="button" onClick={() => scrollToSection("lexglobal")} aria-label="Previous section">
                <ArrowLeft size={15} />
              </button>
              <button type="button" onClick={() => scrollToSection("solutions")} aria-label="Next section">
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </section>

        {/* ================================================================
            CHAPTER 05 / 06 — SERVICES & PRICING (COSMIC VIOLET)
        ================================================================ */}
        <section id="solutions" className="chapter-section chapter-solutions" aria-labelledby="solutions-headline">
          <div className="chapter-bg">
            <img
              src="/cinematic/bg-services-violet.jpg"
              alt=""
              className="chapter-bg-img"
              loading="lazy"
            />
            <div className="chapter-shade shade-violet" />
          </div>

          <div className="chapter-container solutions-wrap">
            <div className="solutions-header gsap-reveal">
              <div>
                <span className="chapter-kicker kicker-violet">
                  <Sparkles size={13} /> SOLUTIONS · ECOSYSTEM · TRANSPARENT PRICING
                </span>
                <h2 id="solutions-headline" className="solutions-title">
                  <span className="metallic-silver">ENGINEERED </span>
                  <span className="metallic-violet">FOR SCALE.</span>
                </h2>
                <p className="solutions-sub">
                  From 4K cinematic web platforms to custom AI agents and production operating systems — transparent pricing with zero agency bloat.
                </p>
              </div>

              {/* Functional BDT / USD Currency Toggle */}
              <div className="currency-toggle-box" role="group" aria-label="Currency selector">
                <span className="currency-label">DISPLAY CURRENCY</span>
                <div className="currency-pill">
                  <button
                    type="button"
                    className={currency === "BDT" ? "is-active" : ""}
                    onClick={() => setCurrency("BDT")}
                    aria-pressed={currency === "BDT"}
                  >
                    ৳ BDT
                  </button>
                  <button
                    type="button"
                    className={currency === "USD" ? "is-active" : ""}
                    onClick={() => setCurrency("USD")}
                    aria-pressed={currency === "USD"}
                  >
                    $ USD
                  </button>
                </div>
              </div>
            </div>

            {/* 4 Pricing Tiers */}
            <div className="pricing-grid gsap-reveal">
              {SERVICES.map((svc) => (
                <article key={svc.id} className="pricing-card">
                  <div className="pricing-card-top">
                    <span className="pricing-badge">{svc.badge}</span>
                    <h3>{svc.title}</h3>
                    <p className="pricing-card-sub">{svc.subtitle}</p>
                  </div>

                  <div className="pricing-amount-row">
                    <span className="pricing-amount">
                      {currency === "BDT" ? svc.bdt : svc.usd}
                    </span>
                    <span className="pricing-unit">/ {svc.unit}</span>
                  </div>

                  <ul className="pricing-features">
                    {svc.features.map((feat) => (
                      <li key={feat}>
                        <Check size={14} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    className="al-cta-glass al-cta-glass-violet pricing-btn"
                    onClick={() => openQuoteModal("project", svc.title)}
                  >
                    <span>Request Quotation</span>
                    <ArrowUpRight size={15} />
                  </button>
                </article>
              ))}
            </div>

            {/* Market Best Price Challenge + Ecosystem Strip */}
            <div className="solutions-bottom-grid gsap-reveal">
              <div className="challenge-banner">
                <div className="challenge-icon">
                  <Trophy size={24} />
                </div>
                <div className="challenge-copy">
                  <span className="challenge-tag">MARKET BEST PRICE CHALLENGE</span>
                  <h3>Have a verified quote? We&apos;ll beat it.</h3>
                  <p>
                    Bring any comparable agency or studio proposal. Atherious Labs guarantees sharper pricing with superior 4K 3D &amp; AI engineering.
                  </p>
                </div>
                <button
                  type="button"
                  className="al-cta-primary al-cta-violet"
                  onClick={() => openQuoteModal("challenge", "Market Best Price Challenge")}
                >
                  <span>Beat My Quote</span>
                  <ArrowUpRight size={16} />
                </button>
              </div>

              <div className="ecosystem-strip">
                <div className="eco-item">
                  <span className="eco-tag">IN DEVELOPMENT</span>
                  <strong>JerseyOS + ReVector AI</strong>
                  <p>Intelligent production OS &amp; predictive manufacturing engine.</p>
                </div>
                <a
                  href="https://vexora.atheriouslabs.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="eco-item eco-link"
                >
                  <span className="eco-tag eco-live">LIVE PRODUCT</span>
                  <strong>
                    VEXORA <ArrowUpRight size={14} />
                  </strong>
                  <p>Official Artwork &amp; Vector Production platform by Atherious Labs.</p>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom HUD */}
          <div className="chapter-hud hud-violet">
            <button
              type="button"
              className="hud-counter-btn"
              onClick={() => scrollToSection("about")}
            >
              <span className="hud-down-circle">
                <ArrowDown size={14} />
              </span>
              <span className="hud-mono">05 / 06</span>
            </button>
            <div className="hud-center-pillars">ARCHITECT · ENGINEER · SCALE · DOMINATE</div>
            <div className="hud-arrows">
              <button type="button" onClick={() => scrollToSection("cherry")} aria-label="Previous section">
                <ArrowLeft size={15} />
              </button>
              <button type="button" onClick={() => scrollToSection("about")} aria-label="Next section">
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </section>

        {/* ================================================================
            CHAPTER 06 / 06 — ABOUT & CONTACT (PLATINUM TITANIUM)
        ================================================================ */}
        <section id="about" className="chapter-section chapter-platinum" aria-labelledby="about-headline">
          <div className="chapter-bg">
            <img
              src="/cinematic/bg-about-platinum.jpg"
              alt=""
              className="chapter-bg-img"
              loading="lazy"
            />
            <div className="chapter-shade shade-platinum" />
          </div>

          <div className="chapter-container platinum-wrap">
            <div className="platinum-grid">
              {/* Left: About Atherious Labs + Founder Nahid Alom */}
              <div className="platinum-about gsap-reveal">
                <span className="chapter-kicker kicker-platinum">
                  ABOUT ATHERIOUS LABS · BANGLADESH TO THE WORLD
                </span>
                <h2 id="about-headline" className="platinum-title">
                  <span className="metallic-platinum">BUILDING INTELLIGENT</span>
                  <br />
                  <span className="metallic-silver">SYSTEMS THAT LAST.</span>
                </h2>
                <p className="platinum-lead">
                  Atherious Labs is a Bangladesh-born AI and product research lab engineering specialized software, autonomous intelligence, and digital infrastructure for global impact.
                </p>

                {/* Founder Spotlight */}
                <div className="founder-platinum-card">
                  <div className="founder-photo-box">
                    <img
                      src="/assets/founder.webp"
                      alt="Nahid Alom — Founder & Director of Atherious Labs"
                      loading="lazy"
                    />
                  </div>
                  <div className="founder-meta">
                    <span className="founder-role-tag">FOUNDER &amp; DIRECTOR</span>
                    <h3>Nahid Alom</h3>
                    <p>
                      Leading the vision behind SunShot AI, LexGlobal BD, Cherry AI, JerseyOS, and VEXORA — uniting research rigor with 4K product craft.
                    </p>
                    <div className="founder-social-row">
                      <a
                        href="https://linkedin.com/in/nafiul-al-nahid"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Nahid Alom on LinkedIn"
                      >
                        <Linkedin size={16} />
                      </a>
                      <a
                        href="https://github.com/nafiulnahid17"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Atherious Labs GitHub"
                      >
                        <Github size={16} />
                      </a>
                      <a
                        href="mailto:contact@atheriouslabs.com"
                        aria-label="Email Atherious Labs"
                      >
                        <Mail size={16} />
                      </a>
                      <span className="founder-note">Board &amp; Team profiles announced as confirmed</span>
                    </div>
                  </div>
                </div>

                {/* 6 Core Capabilities */}
                <div className="cap-mini-grid">
                  {CAPABILITIES.map(({ icon: Icon, title, text }) => (
                    <div key={title} className="cap-mini-card">
                      <Icon size={18} />
                      <div>
                        <strong>{title}</strong>
                        <span>{text}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Contact, Investment & Partnership Hub */}
              <div id="contact" className="platinum-contact gsap-reveal">
                <div className="contact-console">
                  <div className="console-head">
                    <span className="chapter-kicker kicker-platinum">DIRECT CONTACT &amp; INQUIRIES</span>
                    <h3>Let&apos;s Build the Next Breakthrough.</h3>
                  </div>

                  <div className="console-tabs" role="tablist">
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

                  <form className="console-form" onSubmit={handleContactSubmit}>
                    <div className="al-form-row">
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
                            ? `Competing Quote (${currency}) & Project Type *`
                            : "Project Subject *"
                      }
                      required
                      maxLength={200}
                    />
                    <textarea
                      aria-label="Message"
                      name="message"
                      rows={4}
                      required
                      placeholder={
                        contactTab === "investment"
                          ? "Share your investment inquiry, strategic partnership idea, or product interest..."
                          : contactTab === "challenge"
                            ? "Describe the deliverables in your competing quote and your desired launch timeline..."
                            : "Tell us about your vision, timeline, and goals..."
                      }
                    />
                    <div className="console-submit-row">
                      <span className="console-trust">
                        <ShieldCheck size={14} /> Direct to contact@atheriouslabs.com
                      </span>
                      <button type="submit" className="al-cta-primary al-cta-platinum">
                        <span>Send Inquiry</span>
                        <ArrowUpRight size={16} />
                      </button>
                    </div>
                    {contactNote && (
                      <p className="console-note" aria-live="polite">
                        {contactNote}
                      </p>
                    )}
                  </form>

                  {/* Authentic Brand Direct Channels */}
                  <div className="direct-channels">
                    <a
                      href="mailto:contact@atheriouslabs.com"
                      className="al-pill-btn al-pill-platinum"
                    >
                      <EmailBrandIcon size={18} />
                      <span>contact@atheriouslabs.com</span>
                    </a>
                    <a
                      href="https://wa.me/8801700000000?text=Hello%20Atherious%20Labs"
                      target="_blank"
                      rel="noreferrer"
                      className="al-pill-btn al-pill-platinum"
                    >
                      <WhatsAppBrandIcon size={19} />
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href="https://www.facebook.com/"
                      target="_blank"
                      rel="noreferrer"
                      className="al-pill-btn al-pill-platinum"
                    >
                      <FacebookBrandIcon size={19} />
                      <span>Facebook</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Luxury Platinum Footer */}
            <footer className="al-footer">
              <div className="al-footer-grid">
                <div className="al-footer-brand">
                  <div className="al-nav-brand">
                    <AtheriousLogoMark className="al-nav-logo" />
                    <span className="al-nav-wordmark">
                      <strong>Atherious</strong> <em>Labs</em>
                    </span>
                  </div>
                  <p>Ideas. Intelligence. Infrastructure. Engineering Intelligent Systems for the Future.</p>
                </div>

                <div>
                  <h4>Universe</h4>
                  <a href="#sunshot" onClick={(e) => { e.preventDefault(); scrollToSection("sunshot"); }}>SunShot AI</a>
                  <a href="https://lexglobalbd.live/" target="_blank" rel="noreferrer">LexGlobal BD</a>
                  <a href="#cherry" onClick={(e) => { e.preventDefault(); scrollToSection("cherry"); }}>Cherry AI</a>
                  <a href="https://vexora.atheriouslabs.com/" target="_blank" rel="noreferrer">VEXORA</a>
                  <a href="#solutions" onClick={(e) => { e.preventDefault(); scrollToSection("solutions"); }}>JerseyOS &amp; ReVector AI</a>
                </div>

                <div>
                  <h4>Lab</h4>
                  <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection("home"); }}>Homepage</a>
                  <a href="#solutions" onClick={(e) => { e.preventDefault(); scrollToSection("solutions"); }}>Services &amp; Pricing</a>
                  <a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection("about"); }}>Founder &amp; Vision</a>
                  <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection("contact"); }}>Contact &amp; Partners</a>
                </div>

                <div>
                  <h4>Release Updates</h4>
                  <form className="footer-subscribe" onSubmit={handleSubscribe}>
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder="Your email"
                      aria-label="Email for product updates"
                    />
                    <button type="submit" aria-label="Subscribe">
                      <ArrowRight size={16} />
                    </button>
                  </form>
                  {subscribeNote && <p className="footer-sub-note">{subscribeNote}</p>}
                </div>
              </div>

              <div className="al-footer-bottom">
                <span>© {new Date().getFullYear()} Atherious Labs. All rights reserved.</span>
                <span>06 / 06 · VISION · PRECISION · LEGACY</span>
              </div>
            </footer>
          </div>
        </section>
      </main>

      {/* Interactive Service Quotation / Price Challenge / Investment Modal */}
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
