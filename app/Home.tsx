"use client";
import { useState, useRef, useEffect } from "react";
import "./home.css";
const email = "contact@atheriouslabs.com";
const mail = (subject: string) =>
  "mailto:" + email + "?subject=" + encodeURIComponent(subject);
const article =
  "https://www.dhakatribune.com/business/425851/iqramlemagne-to-attend-leadership-summit-dhaka";
const projects = [
  [
    "LexGlobal BD",
    "lex",
    "/cinematic/lexglobal-seal.webp",
    "lexglobal-bd",
    "Legal intelligence for Bangladesh",
    "বাংলাদেশের জন্য আইনি সহায়তা",
    "Temporarily unavailable",
    "সাময়িকভাবে বন্ধ",
    "/explore/#lexglobal",
    "justice-ensemble",
  ],
  [
    "SunShot AI",
    "sun",
    "/cinematic/sunshot-emblem.webp",
    "sunshot-ai",
    "One workspace. Multiple AI capabilities.",
    "লেখা, কোড ও ছবি এক জায়গায়",
    "Website online",
    "ওয়েবসাইট চালু",
    "https://sunshot.atheriouslabs.com/",
    "sunshot-device",
  ],
  [
    "Cherry",
    "voice",
    "/cinematic/cherry-orb.webp",
    "cherry",
    "Intelligence that listens",
    "কণ্ঠের নির্দেশে দৈনন্দিন কাজ",
    "In development",
    "নির্মাণাধীন",
    "/explore/#cherry",
    "cherry-device",
  ],
  [
    "Vexora AI",
    "vexora",
    "/home/vex.svg",
    "vexora",
    "Automation for Adobe Illustrator",
    "ইলাস্ট্রেটরে ডিজাইনের কাজ স্বয়ংক্রিয় করুন",
    "Website online",
    "ওয়েবসাইট চালু",
    "https://vexora.atheriouslabs.com/",
    "",
  ],
];
const nav = [
  ["Home", "হোম", "#home"],
  ["Services", "সেবা", "/services/"],
  ["Explore", "এক্সপ্লোর", "/explore/"],
  ["Research & Innovation", "গবেষণা ও উদ্ভাবন", "#research"],
  ["Client Success", "ক্লায়েন্ট সাফল্য", "#clients"],
  ["About Us", "আমাদের সম্পর্কে", "/about/"],
  ["Our Team", "আমাদের টিম", "#team"],
  [
    "Founder's Journey",
    "প্রতিষ্ঠাতার পথচলা",
    "https://ceo.artist.atheriouslabs.com/",
  ],
  ["Partnerships & Sponsorships", "অংশীদারিত্ব ও স্পনসরশিপ", "#partners"],
  ["Contact", "যোগাযোগ", "/contact/"],
];
const consult = mail("Book a free consultation");
function Arrow() {
  return (
    <svg
      aria-hidden="true"
      width="1em"
      height="1em"
      viewBox="0 0 20 20"
      stroke="currentColor"
      strokeWidth="1.8"
      fill="none"
    >
      <path d="M4 16 16 4M5 4h11v11" />
    </svg>
  );
}
export default function Home() {
  const [bn, setBn] = useState(false),
    [menu, setMenu] = useState(false),
    [company, setCompany] = useState(false),
    [query, setQuery] = useState(""),
    [index, setIndex] = useState(0),
    [modal, setModal] = useState(""),
    [choice, setChoice] = useState(""),
    [remember, setRemember] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null),
    head = useRef<HTMLElement>(null),
    rail = useRef<HTMLDivElement>(null);
  const t = (en: string, bd: string) => (bn ? bd : en);
  useEffect(() => {
    try {
      const lang = localStorage.getItem("al-language");
      setRemember(!!lang);
      setBn(lang === "bn");
    } catch {}
  }, []);
  useEffect(() => {
    if (modal) dialog.current?.showModal();
  }, [modal]);
  useEffect(() => {
    function close(e: Event) {
      if (!head.current?.contains(e.target as Node)) {
        setMenu(false);
        setCompany(false);
      }
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        head.current
          ?.querySelector<HTMLButtonElement>("button[aria-expanded=true]")
          ?.focus();
        setMenu(false);
        setCompany(false);
      }
    }
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  // Treat one wheel burst as one step. Leave touch and oversized content native.
  useEffect(() => {
    let lastStep = 0;
    function step(event: WheelEvent) {
      if (
        event.ctrlKey ||
        event.shiftKey ||
        event.defaultPrevented ||
        Math.abs(event.deltaY) <= Math.abs(event.deltaX) ||
        document.documentElement.dataset.entrance ||
        dialog.current?.open ||
        (event.target as Element)?.closest?.(".panel")
      )
        return;
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>(
          ".depth > main > section, .depth > footer",
        ),
      );
      const now = performance.now();
      if (lastStep && now - lastStep < 650) {
        event.preventDefault();
        return;
      }
      const down = event.deltaY > 0;
      const i = sections.findIndex((section) => {
        const rect = section.getBoundingClientRect();
        return (
          Math.abs(down ? rect.bottom - window.innerHeight : rect.top) <= 2
        );
      });
      if (i < 0) return;
      const next = sections[i + (down ? 1 : -1)];
      if (!next) return;
      event.preventDefault();
      lastStep = now;
      next.scrollIntoView({
        block: down ? "start" : "end",
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
    }
    window.addEventListener("wheel", step, { passive: false });
    return () => window.removeEventListener("wheel", step);
  }, []);
  function open(type: string, item = "") {
    setMenu(false);
    setCompany(false);
    setQuery("");
    setChoice(item);
    setModal(type);
  }
  function language(next: boolean, save: boolean) {
    setBn(next);
    setRemember(save);
    try {
      if (save) localStorage.setItem("al-language", next ? "bn" : "en");
      else localStorage.removeItem("al-language");
    } catch {}
  }
  const brand = (
    <a className="sea-brand" href="#home">
      <img width="72" height="56" src="/home/brand.webp" alt="" />
      Atherious Labs
    </a>
  );
  const links = nav.map(([en, bd, url], i) => (
    <a key={en} href={url}>
      <small>{String(i + 1).padStart(2, "0")}</small>
      {t(en, bd)}
    </a>
  ));
  const extras = [
    ["Products", "পণ্য", "#projects"],
    ["Careers", "ক্যারিয়ার", "/community/"],
    ["Newsroom", "সংবাদ", "#press"],
    ["Employee Portal", "কর্মী পোর্টাল", "https://crew.atheriouslabs.com/"],
    ["Free consultation", "বিনামূল্যে পরামর্শ", consult],
    ["Join waitlist", "অপেক্ষমাণ তালিকা", "#next"],
  ];
  const results = [
    ...nav,
    ...extras,
    ...projects.map((p) => [
      p[0],
      p[0],
      "/products/" + p[3] + "/",
      p[4] +
        " " +
        p[5] +
        " " +
        (
          {
            lex: "আইন লেক্সগ্লোবাল lawyer legal research drafting",
            sun: "সানশট writing code images",
            voice: "চেরি voice assistant ভয়েস",
            vexora: "ভেক্সোরা vector design",
          } as Record<string, string>
        )[p[1]],
    ]),
    [
      "Website & app development",
      "ওয়েবসাইট ও অ্যাপ ডেভেলপমেন্ট",
      "/services/",
      "software design build automation",
    ],
    ["Contact support", "সহায়তা", "/contact/", "help phone email"],
  ].filter((row) =>
    query
      .toLowerCase()
      .trim()
      .split(/\s+/)
      .every((w) => row.join(" ").toLowerCase().includes(w)),
  );
  function slide(dir: number) {
    const el = rail.current!;
    el.scrollBy({
      left:
        dir * (el.children[1] as HTMLElement).offsetLeft -
        dir * (el.children[0] as HTMLElement).offsetLeft,
      behavior: matchMedia("(prefers-reduced-motion:reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  const cur = projects.find((p) => p[0] === choice);

  const productNotes: Record<string, [string, string]> = {
    lex: [
      "Organize case notes, draft a first document and prepare questions for a lawyer in Bangladesh.",
      "মামলার নোট সাজান, নথির খসড়া লিখুন এবং আইনজীবীর জন্য প্রশ্ন তৈরি করুন।",
    ],
    sun: [
      "Start with a brief, refine the copy, then explore images and code for the same project.",
      "একটি ব্রিফ থেকে লেখা তৈরি করুন। একই প্রজেক্টের ছবি ও কোড নিয়ে কাজ করুন।",
    ],
    voice: [
      "Say “Hey Cherry” to begin. The assistant is being built for calls, music and hands-free app controls.",
      "“Hey Cherry” বলে শুরু করুন। কথা বলে কল করা, গান চালানো ও অ্যাপ খোলার সুবিধা তৈরি হচ্ছে।",
    ],
    vexora: [
      "Give repetitive Illustrator tasks to Vexora so your design team can focus on the artwork.",
      "ইলাস্ট্রেটরের পুনরাবৃত্তিমূলক কাজ Vexora-কে দিয়ে ডিজাইনে বেশি সময় দিন।",
    ],
  };
  function more(href: string, topic: string) {
    return (
      <a
        className="read-link"
        aria-label={t("Read more", "আরও পড়ুন") + " · " + topic}
        href={href}
      >
        {t("Read more", "আরও পড়ুন")} <Arrow />
      </a>
    );
  }
  function steps(items: string[][]) {
    return (
      <ol className="pathway">
        {items.map(([en, bd, note, translation], i) => (
          <li key={en}>
            <span>0{i + 1}</span>
            <div>
              <b>{t(en, bd)}</b>
              <p>{t(note, translation)}</p>
            </div>
          </li>
        ))}
      </ol>
    );
  }
  const action = (p: string[]) => (
    <div className="actions">
      {more("/products/" + p[3] + "/", p[0])}
      <a href={p[8]}>
        {p[8].startsWith("https")
          ? t("Visit website", "সাইট দেখুন")
          : t("View showcase", "প্রিভিউ দেখুন")}{" "}
        <Arrow />
      </a>
    </div>
  );
  const consent = t(
    "Opens your email app. Send the request to join. You can unsubscribe by email anytime.",
    "ইমেইল অ্যাপ খুলবে। যুক্ত হতে অনুরোধ পাঠান। যেকোনো সময় ইমেইলে বাতিল করতে পারেন।",
  );
  return (
    <div className="depth" id="home" lang={bn ? "bn" : "en"}>
      <main>
        <section className="sea">
          <picture>
            <source
              media="(max-width:1024px) and (orientation:portrait)"
              srcSet="/home/depth-mobile.webp"
            />
            <img
              className="ocean-art"
              src="/home/depth.webp"
              alt=""
              fetchPriority="high"
            />
          </picture>
          <header
            className="mast"
            ref={head}
            onClick={(e) => {
              if ((e.target as Element).closest("a")) {
                setMenu(false);
                setCompany(false);
              }
            }}
          >
            {brand}
            <nav className="primary" aria-label={t("Main", "মূল মেনু")}>
              {[0, 1, 2, 3, 4].map((i) => (
                <a key={i} href={nav[i][2]}>
                  {i === 3 ? t("Research", "গবেষণা") : t(nav[i][0], nav[i][1])}
                </a>
              ))}
              <div className="company">
                <button
                  aria-expanded={company}
                  aria-controls="company-links"
                  onClick={() => {
                    setCompany(!company);
                    setMenu(false);
                  }}
                >
                  {t("Company", "কোম্পানি")} ⌄
                </button>
                {company && (
                  <div id="company-links" className="panel">
                    {links.slice(5, 8)}
                  </div>
                )}
              </div>
              <a href="#partners">{t("Partnerships", "অংশীদারিত্ব")}</a>
              {links[9]}
            </nav>
            <div className="tools">
              <button
                aria-label={t("Intelligent search", "অনুসন্ধান")}
                onClick={() => open("search")}
              >
                <svg
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="10" cy="10" r="7" />
                  <path d="m15 15 6 6" />
                </svg>
              </button>
              <button
                className="lng-trigger"
                aria-haspopup="dialog"
                aria-label={t("Choose language", "ভাষা নির্বাচন")}
                onClick={() => open("language")}
              >
                <svg
                  aria-hidden="true"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                >
                  <circle cx="12" cy="12" r="10" />
                  <ellipse cx="12" cy="12" rx="4.5" ry="10" />
                  <path d="M2 12h20" />
                </svg>
              </button>
              <a className="outline" href={consult}>
                {t("Free consultation", "বিনামূল্যে পরামর্শ")} <Arrow />
              </a>
              <button
                aria-label={t("Menu", "মেনু")}
                aria-expanded={menu}
                aria-controls="all-links"
                onClick={() => {
                  setCompany(false);
                  setMenu(!menu);
                }}
              >
                <svg
                  width="22"
                  height="22"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    d={
                      menu ? "M3 3L19 19M3 19L19 3" : "M1 5H21M1 11H21M1 17H21"
                    }
                  />
                </svg>
              </button>
            </div>
            {menu && (
              <nav id="all-links" className="panel">
                {links}
                <a href={consult}>
                  {t("Free consultation", "বিনামূল্যে পরামর্শ")} <Arrow />
                </a>
                <a href="#replay-intro">{t("Replay intro", "ইন্ট্রো দেখুন")}</a>
              </nav>
            )}
          </header>
          <div className="sea-copy">
            <h1>
              {t("Intelligence,", "বুদ্ধিমত্তার")}
              <br />
              {t("in depth.", "গভীরে।")}
            </h1>
            <div className="sea-actions">
              <a href="#projects">{t("Explore projects", "প্রজেক্ট দেখুন")}</a>
              <a href="/services/">
                {t("Services", "সেবা")} <Arrow />
              </a>
            </div>
          </div>
        </section>
        <section id="projects" className="block">
          <small>{t("Featured projects", "নির্বাচিত প্রজেক্ট")}</small>
          <div className="row">
            <h2>{t("Intelligence in Action.", "কাজে বুদ্ধিমত্তা।")}</h2>
            <div className="controls">
              <button
                aria-label={t("Previous", "আগেরটি")}
                disabled={index === 0}
                onClick={() => slide(-1)}
              >
                ←
              </button>
              <button
                aria-label={t("Next", "পরবর্তী")}
                disabled={index === 2}
                onClick={() => slide(1)}
              >
                →
              </button>
            </div>
          </div>
          <div
            className="rail"
            ref={rail}
            onScroll={(e) => {
              const r = e.currentTarget;
              setIndex(
                r.scrollLeft < 2
                  ? 0
                  : r.scrollLeft + r.clientWidth >= r.scrollWidth - 2
                    ? 2
                    : 1,
              );
            }}
          >
            {projects.map((p) => (
              <article key={p[0]}>
                <button
                  className="art"
                  aria-label={
                    t("Fullscreen preview", "পূর্ণপর্দায় দেখুন") + " " + p[0]
                  }
                  onClick={() => open("preview", p[0])}
                  onPointerMove={(e) => {
                    if (
                      e.pointerType !== "mouse" ||
                      matchMedia("(prefers-reduced-motion:reduce)").matches
                    )
                      return;
                    const b = e.currentTarget.getBoundingClientRect();
                    e.currentTarget.style.transform =
                      "perspective(900px) rotateY(" +
                      ((e.clientX - b.left) / b.width - 0.5) * 9 +
                      "deg) rotateX(" +
                      (0.5 - (e.clientY - b.top) / b.height) * 9 +
                      "deg)";
                  }}
                  onPointerLeave={(e) => (e.currentTarget.style.transform = "")}
                >
                  <img
                    className="poster"
                    src={"/home/" + p[1] + ".webp"}
                    alt=""
                  />
                  {p[9] && (
                    <img
                      className="device"
                      src={"/cinematic/" + p[9] + ".webp"}
                      alt=""
                    />
                  )}
                  <span>⛶</span>
                </button>
                <div className="identity">
                  <img src={p[2]} alt="" />
                  <h3>{p[0]}</h3>
                </div>
                <p className="tagline">{t(p[4], p[5])}</p>
                <p className="note">{t(...productNotes[p[1]])}</p>
                <small className="availability">{t(p[6], p[7])}</small>
                {action(p)}
              </article>
            ))}
          </div>
        </section>

        <section className="block split" id="team">
          <div>
            <img
              className="signature"
              alt=""
              loading="lazy"
              src="/cinematic/atherious-emblem.webp"
            />
            <small>{t("Who we are", "আমরা কারা")}</small>
            <h2>
              {t(
                "Engineering Intelligent Systems for the Future.",
                "আগামীর জন্য বুদ্ধিমান প্রযুক্তি।",
              )}
            </h2>
          </div>
          <div>
            <p>
              {t(
                "Atherious Labs is a Bangladesh-founded AI and technology company. Our team builds software, automation systems and digital products for people and businesses around the world. We combine applied research, engineering and creative technology to solve everyday problems, from helping lawyers organize case materials to giving designers more time for creative work.",
                "বাংলাদেশে প্রতিষ্ঠিত অ্যাথেরিয়াস ল্যাবসের টিম বিশ্বজুড়ে ব্যক্তি ও প্রতিষ্ঠানের জন্য এআই সফটওয়্যার, অটোমেশন সিস্টেম ও ডিজিটাল পণ্য তৈরি করে। আইনি নথি সাজানো থেকে ডিজাইনের পুনরাবৃত্তিমূলক কাজ সহজ করা পর্যন্ত আমরা গবেষণা, প্রকৌশল ও সৃজনশীল প্রযুক্তির সমন্বয়ে কাজ করি।",
              )}
            </p>
            <p>{t("Founder & CEO", "প্রতিষ্ঠাতা ও সিইও")} · Md. Nahid Alom</p>
            <div className="actions">
              {more("/about/", t("Our team", "আমাদের টিম"))}
              <a href={nav[7][2]}>
                {t("Founder’s journey", "প্রতিষ্ঠাতার পথচলা")} <Arrow />
              </a>
            </div>
          </div>
        </section>
        <section className="block" id="research">
          <small>{t("Capabilities", "দক্ষতা")}</small>
          <h2>{t("Research & Innovation", "গবেষণা ও উদ্ভাবন")}</h2>
          <p>
            {t(
              "How do you know whether automation helps? Choose a task, measure how long it takes today and compare the pilot against the same task. Check the exceptions that still need human review.",
              "অটোমেশন কতটা কাজে লাগছে? একটি কাজ বেছে নিয়ে এখন কত সময় লাগে মাপুন। পরীক্ষামূলক সংস্করণের সঙ্গে তুলনা করুন এবং কোথায় মানুষের যাচাই দরকার দেখুন।",
            )}
          </p>
          <div className="cap">
            {[
              [
                "Artificial Intelligence",
                "কৃত্রিম বুদ্ধিমত্তা",
                "Legal research and voice interfaces",
                "আইনি গবেষণা ও কণ্ঠভিত্তিক সেবা",
                "/products/",
              ],
              [
                "Software Engineering",
                "সফটওয়্যার প্রকৌশল",
                "Web, mobile and business systems",
                "ওয়েব, মোবাইল ও ব্যবসায়িক সিস্টেম",
                "/services/",
              ],
              [
                "Research & Innovation",
                "গবেষণা ও উদ্ভাবন",
                "Joint research and product pilots",
                "যৌথ গবেষণা ও পরীক্ষামূলক পণ্য",
                "/partnership/",
              ],
              [
                "Creative Technology",
                "সৃজনশীল প্রযুক্তি",
                "Design workflow automation",
                "ডিজাইনের কাজ স্বয়ংক্রিয়করণ",
                "/products/vexora/",
              ],
            ].map((a, i) => (
              <a href={a[4]} key={a[0]}>
                <small>
                  0{i + 1} <Arrow />
                </small>
                <h3>{t(a[0], a[1])}</h3>
                <p>{t(a[2], a[3])}</p>
                <span>
                  {t("Read more", "আরও পড়ুন")} <Arrow />
                </span>
              </a>
            ))}
          </div>
        </section>
        <section className="block" id="next">
          <small>{t("Coming soon", "আসছে")}</small>
          <h2>{t("What We're Building Next.", "আমাদের পরবর্তী কাজ।")}</h2>
          <p>
            {t(
              "Cherry is designed for moments when your hands are busy. Try the voice showcase to see how a spoken request could work on your phone.",
              "হাত ব্যস্ত থাকলেও যেন ফোন ব্যবহার করা যায়, সেই লক্ষ্যেই Cherry। কথা বলে কীভাবে কাজ করা যায় তা প্রিভিউতে দেখুন।",
            )}
          </p>
          <div className="teaser">
            <div>
              <div className="identity">
                <img src="/cinematic/cherry-orb.webp" alt="" />
                <h3>Cherry</h3>
              </div>
              <small>{t("In development", "নির্মাণাধীন")}</small>
              <p>
                {t(
                  "Open apps, place calls and control music with your voice.",
                  "কণ্ঠের নির্দেশে অ্যাপ খুলুন, কল করুন ও গান নিয়ন্ত্রণ করুন।",
                )}
              </p>
              <blockquote>
                {t(
                  "“Hey Cherry, play my music.”",
                  "“Hey Cherry, আমার গান চালাও।”",
                )}
              </blockquote>
              {more("/products/cherry/", "Cherry")}{" "}
              <div className="actions">
                {[
                  ["Join waitlist", "অপেক্ষমাণ তালিকায় যোগ দিন"],
                  ["Get early access", "আগাম অ্যাক্সেস চাই"],
                  ["Notify me", "আমাকে জানান"],
                ].map(([en, bd]) => (
                  <button key={en} onClick={() => open("join", en)}>
                    {t(en, bd)} <Arrow />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section id="clients" className="block split">
          <div>
            <small>{t("Client success", "ক্লায়েন্ট সাফল্য")}</small>
            <h2>{t("What changed for your team?", "আপনার টিমে কী বদলেছে?")}</h2>
          </div>
          <div>
            <p>
              {t(
                "Worked with our team? Share your project and what changed for you. We’ll ask for your approval before publishing your story.",
                "আমাদের সঙ্গে কাজ করেছেন? আপনার অভিজ্ঞতা জানান। প্রকাশের আগে আমরা আপনার অনুমোদন নেব।",
              )}
            </p>
            {steps([
              [
                "The challenge",
                "সমস্যা",
                "Which task was slowing your team down?",
                "কোন কাজে বেশি সময় যেত?",
              ],
              [
                "The solution",
                "সমাধান",
                "What did you build or use with us?",
                "আমাদের কোন পণ্য বা সেবা ব্যবহার করেছেন?",
              ],
              [
                "The outcome",
                "ফলাফল",
                "What became faster, clearer or easier?",
                "কোন কাজ এখন সহজ বা দ্রুত হয়েছে?",
              ],
            ])}
            <div className="actions">
              {more("/services/", t("Services", "সেবা"))}
              <a href={mail("My project with Atherious Labs")}>
                {t("Share your experience", "অভিজ্ঞতা জানান")} <Arrow />
              </a>
            </div>
          </div>
        </section>
        <section className="block" id="partners">
          <small>
            {t("Partnerships & Sponsorships", "অংশীদারিত্ব ও স্পনসরশিপ")}
          </small>
          <h2>{t("Building Together.", "একসঙ্গে গড়ি।")}</h2>
          <a className="event" href={article}>
            <small>{t("Event partnership", "ইভেন্ট অংশীদারিত্ব")}</small>{" "}
            Leadership Summit Dhaka 2026 <Arrow />
          </a>
          <p>
            {t(
              "We welcome strategic, technology, corporate, academic, event and media partnerships.",
              "কৌশলগত, প্রযুক্তি, কর্পোরেট, শিক্ষা, ইভেন্ট ও মিডিয়া অংশীদারিত্বের প্রস্তাব পাঠান।",
            )}
          </p>
          {steps([
            [
              "Research partnerships",
              "গবেষণা",
              "Test a shared question with a university or technical team.",
              "বিশ্ববিদ্যালয় বা প্রযুক্তি টিমের সঙ্গে গবেষণা করুন।",
            ],
            [
              "Product pilots",
              "পরীক্ষামূলক পণ্য",
              "Choose a workflow to test with a business team.",
              "একটি ব্যবসায়িক প্রক্রিয়া নিয়ে কাজ শুরু করুন।",
            ],
            [
              "Events and sponsorships",
              "ইভেন্ট ও স্পনসরশিপ",
              "Send the audience, date and role you have in mind.",
              "আয়োজনের তারিখ, দর্শক ও প্রত্যাশিত ভূমিকা জানান।",
            ],
          ])}
          <div className="actions">
            {more("/partnership/", t("Partnerships", "অংশীদারিত্ব"))}
            <a href={mail("Partnership proposal")}>
              {t("Become a Partner", "অংশীদার হোন")} <Arrow />
            </a>
          </div>
        </section>
        <section id="press" className="block split">
          <div>
            <small>{t("Media recognition", "গণমাধ্যম")}</small>
            <h2>
              {t("Atherious Labs in the Media.", "গণমাধ্যমে অ্যাথেরিয়াস ল্যাবস।")}
            </h2>
          </div>
          <a className="news-card" href={article}>
            <strong>Dhaka Tribune</strong>
            <p>
              {t(
                "Media mention · 26 November 2026",
                "সংবাদে উল্লেখ · ২৬ নভেম্বর ২০২৬",
              )}
            </p>
            <h3 lang="en">
              Iqramlemagne to attend Leadership Summit Dhaka 2026 as honorable
              guest
            </h3>
            <p>
              {t(
                "The report names Atherious Labs among the organizations supporting Leadership Summit Dhaka 2026. The event brought attention to leadership development for students, entrepreneurs and professionals.",
                "প্রতিবেদনে লিডারশিপ সামিট ঢাকা ২০২৬-এর সহযোগী হিসেবে অ্যাথেরিয়াস ল্যাবসের নাম উল্লেখ করা হয়েছে। শিক্ষার্থী, উদ্যোক্তা ও পেশাজীবীদের নেতৃত্বের দক্ষতা ছিল আয়োজনের মূল বিষয়।",
              )}
            </p>
            <span>
              {t("Read more on Dhaka Tribune", "ঢাকা ট্রিবিউনে আরও পড়ুন")}{" "}
              <Arrow />
            </span>
          </a>
        </section>
        <section className="block final">
          <h2>
            {t("Let's Build Something Intelligent.", "চলুন একসঙ্গে তৈরি করি।")}
          </h2>
          <p>
            {t(
              "Have an idea, a business challenge or a vision for the future? Let's turn it into a working intelligent system.",
              "নতুন ধারণা কিংবা ব্যবসায়িক চ্যালেঞ্জ নিয়ে কথা বলুন। একসঙ্গে তৈরি করি কার্যকর সমাধান।",
            )}
          </p>
          {steps([
            [
              "Start with a brief",
              "প্রয়োজন জানান",
              "Tell us who will use the product and what they need to do.",
              "কারা পণ্যটি ব্যবহার করবেন এবং কী কাজে লাগবে জানান।",
            ],
            [
              "Review the design",
              "ডিজাইন দেখুন",
              "Walk through the key screens before development begins.",
              "ডেভেলপমেন্টের আগে প্রধান স্ক্রিনগুলো দেখুন।",
            ],
            [
              "Build and launch",
              "তৈরি ও প্রকাশ",
              "Plan testing, hosting, deployment and handover with our team.",
              "পরীক্ষা, হোস্টিং, প্রকাশ ও হস্তান্তরের পরিকল্পনা করুন।",
            ],
          ])}
          <div className="service-more">
            {more("/services/", t("Our process", "আমাদের কাজের ধাপ"))}
          </div>
          <div className="actions">
            <a className="outline" href={consult}>
              {t("Book a Free Consultation", "বিনামূল্যে পরামর্শ নিন")}
            </a>
            <a href="/explore/#contact">
              {t("Start a Project", "প্রজেক্ট শুরু করুন")} <Arrow />
            </a>
            <a href="/contact/">
              {t("Talk to Our Team", "টিমের সঙ্গে কথা বলুন")} <Arrow />
            </a>
          </div>
        </section>
      </main>
      <footer className="block foot">
        <div>
          {brand}
          <p>
            {t(
              "We build AI tools, websites, mobile apps and automation systems in Bangladesh.",
              "বাংলাদেশে আমরা এআই টুল, ওয়েবসাইট, মোবাইল অ্যাপ ও অটোমেশন সিস্টেম তৈরি করি।",
            )}
          </p>
          <p>Banani, Dhaka 1213, Bangladesh</p>
          <a href={mail("")}>{email}</a>
          <p>
            <a href="https://www.facebook.com/atheriouslabs">
              Facebook <Arrow />
            </a>
          </p>
          <button onClick={() => open("join", "Newsletter")}>
            {t("Subscribe to newsletter", "নিউজলেটারে যোগ দিন")} <Arrow />
          </button>
        </div>
        <nav>{links}</nav>
        <div>
          {extras.slice(0, 4).map(([en, bd, url]) => (
            <a key={en} href={url}>
              {t(en, bd)}
            </a>
          ))}
          <a href={mail("Media kit request")}>
            {t("Request media kit", "মিডিয়া কিট চাই")}
          </a>
          <a href={mail("Request for privacy policy")}>
            {t("Request privacy policy", "গোপনীয়তা নীতি চাই")}
          </a>
          <a href={mail("Request for terms and conditions")}>
            {t("Request terms & conditions", "শর্তাবলি চাই")}
          </a>
          <a href={mail("Security report")}>{t("Security", "নিরাপত্তা")}</a>
          <button onClick={() => open("cookies")}>
            {t("Cookie settings", "কুকি সেটিংস")}
          </button>
        </div>
        <p>© 2026 Atherious Labs</p>
      </footer>
      <dialog
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            event.currentTarget.close();
          }
        }}
        ref={dialog}
        aria-label={
          modal === "language"
            ? t("Choose language", "ভাষা নির্বাচন")
            : t("Atherious Labs details", "বিস্তারিত")
        }
        className={modal === "preview" ? "full" : ""}
        onClose={() => setModal("")}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div>
          <button
            aria-label={t("Close", "বন্ধ করুন")}
            className="close"
            onClick={() => dialog.current?.close()}
          >
            ×
          </button>
          {modal === "language" && (
            <div className="languages">
              <h3>{t("Choose language", "ভাষা নির্বাচন")}</h3>
              {["English", "বাংলা"].map((label, i) => (
                <button
                  key={label}
                  lang={i ? "bn" : "en"}
                  aria-pressed={bn === (i === 1)}
                  onClick={() => {
                    language(i === 1, remember);
                    dialog.current?.close();
                  }}
                >
                  {label}
                  <span aria-hidden="true">{bn === (i === 1) ? "✓" : ""}</span>
                </button>
              ))}
            </div>
          )}
          {modal === "search" && (
            <>
              <h3>{t("Intelligent search", "অনুসন্ধান")}</h3>
              <input
                type="search"
                aria-label={t("Search", "খুঁজুন")}
                ref={(el) => {
                  if (el && !dialog.current?.open)
                    requestAnimationFrame(() => el.focus());
                }}
                placeholder={t(
                  "Products, services, people…",
                  "পণ্য, সেবা, মানুষ…",
                )}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && results.length) {
                    dialog.current?.close();
                    location.href = results[0][2];
                  }
                }}
              />
              {results.map(([en, bd, url]) => (
                <a
                  className="result"
                  key={en}
                  href={url}
                  onClick={() => dialog.current?.close()}
                >
                  {t(en, bd)} <Arrow />
                </a>
              ))}
              {!results.length && (
                <p>
                  {t(
                    "No matches. Try another keyword.",
                    "কিছু পাওয়া যায়নি। অন্য শব্দ লিখুন।",
                  )}
                </p>
              )}
            </>
          )}
          {modal === "preview" && cur && (
            <>
              <div className="preview">
                <img src={"/home/" + cur[1] + ".webp"} alt="" />
                {cur[9] && (
                  <img
                    className="device"
                    src={"/cinematic/" + cur[9] + ".webp"}
                    alt=""
                  />
                )}
              </div>
              <h2>{cur[0]}</h2>
              <p>{t(cur[4], cur[5])}</p>
              {action(cur)}
            </>
          )}
          {modal === "join" && (
            <>
              <h3>
                {choice === "Newsletter"
                  ? t("Newsletter", "নিউজলেটার")
                  : "Cherry"}
              </h3>
              <p>{consent}</p>
              <a
                href={mail(
                  choice === "Newsletter"
                    ? "Subscribe me to Atherious Labs news"
                    : "Cherry — " + choice,
                )}
              >
                {t("Send email request", "ইমেইলে অনুরোধ পাঠান")} <Arrow />
              </a>
              <p>{email}</p>
            </>
          )}
          {modal === "cookies" && (
            <>
              <h3>{t("Cookie settings", "কুকি সেটিংস")}</h3>
              <p>
                {t(
                  "This page can remember your language in this browser. Turning this off clears that preference.",
                  "এই ব্রাউজারে ভাষা সংরক্ষণ করতে পারেন। বন্ধ করলে সংরক্ষিত ভাষা মুছে যাবে।",
                )}
              </p>
              <label>
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => language(bn, e.target.checked)}
                />{" "}
                {t("Remember language", "ভাষা মনে রাখুন")}
              </label>
            </>
          )}
        </div>
      </dialog>
    </div>
  );
}
