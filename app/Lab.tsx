"use client";
import { useState, type FormEvent } from "react";
import { ArrowUpRight, Menu, X, ChevronDown } from "lucide-react";
import "./lab.css";
import People from "./People";

const nav: Record<string, string> = {
  "": "Home",
  services: "Services",
  explore: "Explore",
  research: "Research & Innovation",
  "client-success": "Client Success",
  about: "About Us",
  team: "Our Team",
  founder: "Founder’s Journey",
  partnership: "Partnerships & Sponsorships",
  contact: "Contact",
};
const hero: Record<string, string[]> = {
  explore: [
    "Explore our products.",
    "Find a tool for your next task, from preparing a legal draft to processing a batch of vector files.",
    "/lab/1.webp",
    "Browse products",
    "#portfolio",
  ],
  research: [
    "Questions we’re testing.",
    "How can software save time while keeping people in control of the decisions that matter? Explore three questions behind our products.",
    "/lab/2.webp",
    "Explore research",
    "#portfolio",
  ],
  "client-success": [
    "What would success look like?",
    "Pick one task your team wants to improve. We’ll help you decide what to measure before you invest in a full build.",
    "/lab/3.webp",
    "See example projects",
    "#portfolio",
  ],
  about: [
    "Built in Bangladesh.",
    "Atherious Labs builds AI products, custom software and creative tools for people and businesses in Bangladesh and around the world.",
    "/home/depth.webp",
    "Meet our team",
    "/team/",
  ],
  team: [
    "Our team.",
    "Meet the founder and explore how research, engineering and design come together at Atherious Labs.",
    "/lab/team.webp",
    "Meet the founder",
    "/founder/",
  ],
  founder: [
    "Md. Nahid Alom",
    "Founder & CEO of Atherious Labs. Known as The Artist, Nahid brings a designer’s eye to the software he builds.",
    "/lab/nahid.webp",
    "Follow the journey",
    "#portfolio",
  ],
  partnership: [
    "Build with us.",
    "Bring a research question, an audience or a product challenge. Let’s decide what each partner can contribute and what we can deliver together.",
    "/lab/summit.webp",
    "Propose a partnership",
    "#message",
  ],
  contact: [
    "Tell us your idea.",
    "A rough sketch of the problem is enough. Tell us who needs help and what you want them to be able to do.",
    "/lab/4.webp",
    "Send a message",
    "#message",
  ],
};
const press =
  "https://www.dhakatribune.com/business/425851/iqramlemagne-to-attend-leadership-summit-dhaka";
const profile = "https://ceo.artist.atheriouslabs.com/";
const email = "contact@atheriouslabs.com";
const topics = [
  "General inquiry",
  "Project consultation",
  "Product support",
  "Research collaboration",
  "Project feedback",
  "Partnership proposal",
  "Sponsorship request",
  "Media inquiry",
];
const paths: Record<string, number> = {
  research: 3,
  "client-success": 4,
  partnership: 5,
  contact: 0,
};
const rows: Record<string, [string, string[][]]> = {
  research: [
    "Research questions",
    [
      [
        "Legal research",
        "Can a reader trace an answer to the law?",
        "For LexGlobal BD, compare each claim with its cited passage. Flag missing sources and ask a legal reviewer to check whether the passage supports the answer.",
        "LexGlobal BD",
        "/products/lexglobal-bd/",
      ],
      [
        "Voice interaction",
        "When should Cherry ask again?",
        "Try similar contact names in quiet and noisy rooms. Count wrong selections and unnecessary prompts separately. Require confirmation before placing an ambiguous call.",
        "Cherry",
        "/products/cherry/",
      ],
      [
        "Creative automation",
        "What changes when a file is processed in bulk?",
        "Compare Illustrator exports with an approved reference. Check paths, scale and layer names, then record the time a designer spends correcting each file.",
        "Vexora AI",
        "/products/vexora/",
      ],
    ],
  ],
  "client-success": [
    "Illustrative projects",
    [
      [
        "Online retail",
        "Fewer abandoned checkouts",
        "Compare the share of mobile shoppers who finish checkout before and after simplifying the address form. Track failed payments separately so a gateway problem doesn’t distort the result.",
        "Explore e-commerce",
        "/services/",
      ],
      [
        "Design production",
        "Less time preparing artwork",
        "Time a designer exporting the same set of files manually and with automation. Include corrections in both totals and inspect the final artwork before approval.",
        "Explore Vexora AI",
        "/products/vexora/",
      ],
      [
        "Customer support",
        "Faster replies to routine questions",
        "Pilot AI drafts for one category of tickets. Compare response times, edits and reopened cases with the previous process. Keep an agent responsible for sending each reply.",
        "Discuss a pilot",
        "/services/#idea",
      ],
    ],
  ],
  about: [
    "What we do",
    [
      [
        "01 / Products",
        "Tools for everyday work",
        "A legal question in Bangladesh and a designer preparing a print file need different kinds of help. LexGlobal BD and Vexora AI each focus on the details of one profession.",
        "Explore products",
        "/explore/",
      ],
      [
        "02 / Services",
        "Software for your business",
        "We work with teams on websites, mobile apps, online stores and automation. Branding, video and marketing help introduce the finished product to its audience.",
        "Services and pricing",
        "/services/#pricing",
      ],
      [
        "03 / Research",
        "Testing the difficult cases",
        "A voice assistant can misunderstand a name. A document search can miss a crucial passage. These are the kinds of mistakes we design tests around.",
        "Our research",
        "/research/",
      ],
    ],
  ],
  team: [
    "How we work together",
    [
      [
        "Applied AI",
        "Research and evaluation",
        "Identify the questions a product must answer, prepare examples and mark the cases where a person should review the output.",
        "Research questions",
        "/research/",
      ],
      [
        "Engineering",
        "Web, mobile and infrastructure",
        "Connect interfaces to APIs, test complete user journeys and plan deployments. A checkout, for example, needs a way to recover from a failed payment.",
        "Engineering services",
        "/services/",
      ],
      [
        "Creative technology",
        "Product design and storytelling",
        "Map the steps a person takes, prototype screens and create the visuals and motion that explain how a product works.",
        "Explore the work",
        "/explore/",
      ],
      [
        "Community",
        "Work with us",
        "Interested in joining Atherious Labs? Visit our community page for registration information and team access.",
        "Community and registration",
        "/community/",
      ],
    ],
  ],
  founder: [
    "From Rajshahi to Atherious Labs",
    [
      [
        "01 / Beginnings",
        "A creative foundation",
        "Nahid grew up in Rajshahi, Bangladesh. His interest in visual design developed alongside his studies in computer science and engineering at North Bengal International University.",
        "Founder’s portfolio",
        profile,
      ],
      [
        "02 / Building",
        "From design to software",
        "At Atherious Labs, Nahid brought those interests together. SunShot AI connects writing, coding and image creation in a single workspace.",
        "Explore SunShot AI",
        "https://sunshot.atheriouslabs.com/",
      ],
      [
        "03 / Bangladesh",
        "Making legal information easier to navigate",
        "LexGlobal BD focuses on the questions people, students and lawyers encounter in Bangladesh. It helps organize case material and prepare first drafts for review.",
        "Explore LexGlobal BD",
        "/products/lexglobal-bd/",
      ],
      [
        "04 / Profile",
        "In the press",
        "Read The Daily Campus profile in Bangla for more on Nahid’s background and path into technology.",
        "The Daily Campus",
        "https://thedailycampus.com/success-story/268543",
      ],
    ],
  ],
  partnership: [
    "Ways to work together",
    [
      [
        "Strategic & corporate",
        "Pilot a product",
        "Bring one business problem, an internal owner and a small group of users. Together we can define a trial and agree on how to evaluate it.",
      ],
      [
        "Technology & academic",
        "Collaborate on research",
        "Propose an integration, a student project or an evaluation method. Include the research question, available resources and any data restrictions.",
      ],
      [
        "Events & media",
        "Request sponsorship",
        "Share the event date, venue, audience, sponsorship options and decision deadline. For media inquiries, include the publication and interview topic.",
      ],
      [
        "Event support / November 2026",
        "Leadership Summit Dhaka",
        "Dhaka Tribune listed Atherious Labs among the supporting organizations for Leadership Summit Dhaka 2026 in its 26 November coverage.",
        "Read Dhaka Tribune",
        press,
      ],
    ],
  ],
  contact: [
    "Contact options",
    [
      [
        "Email",
        "Write to our team",
        "For product support, include the product name, device and the step where you got stuck.",
        email,
        "mailto:" + email,
      ],
      [
        "WhatsApp",
        "Chat with us",
        "For a quick conversation, send a short description of your project and your preferred time zone.",
        "+880 1303 498506",
        "https://wa.me/8801303498506",
      ],
      [
        "Banani, Dhaka 1213",
        "Meet the team",
        "Based in Bangladesh and available for international projects. Request a meeting before visiting, or ask for a remote consultation.",
        "Free consultation",
        "/services/#idea",
      ],
    ],
  ],
};
const items = [
  [
    "LexGlobal BD",
    "Legal research",
    "Prepare a first draft or organize case materials for a lawyer to review.",
    "lex",
    "lexglobal-bd",
    "Check availability",
  ],
  [
    "SunShot AI",
    "Creative workspace",
    "Move from a written brief to code and visual concepts in one workspace.",
    "sun",
    "sunshot-ai",
    "Website available",
    "https://sunshot.atheriouslabs.com/",
  ],
  [
    "Cherry",
    "Voice assistant",
    "Explore hands-free calling, app controls and music playback by voice.",
    "voice",
    "cherry",
    "In development",
  ],
  [
    "Vexora AI",
    "Design automation",
    "Automate repetitive steps in Adobe Illustrator production.",
    "vexora",
    "vexora",
    "Website available",
    "https://vexora.atheriouslabs.com/",
  ],
  [
    "LexWork",
    "Product roadmap",
    "Contact the team about evaluating LexWork when details are announced.",
    "services",
    "lexwork",
    "Planned",
  ],
];
function Products() {
  const [filter, select] = useState("All");
  return (
    <section id="portfolio">
      <h2>Product directory</h2>
      <div className="filters">
        {[
          "All",
          "Website available",
          "In development",
          "Planned",
          "Check availability",
        ].map((f) => (
          <button key={f} aria-pressed={filter === f} onClick={() => select(f)}>
            {f}
          </button>
        ))}
      </div>
      <div className="gallery">
        {items
          .filter((a) => filter === "All" || a[5] === filter)
          .map(([title, category, copy, img, slug, status, url]) => (
            <article key={slug}>
              <img loading="lazy" src={"/home/" + img + ".webp"} alt="" />
              <small>
                {category} · {status}
              </small>
              <h3>{title}</h3>
              <p>{copy}</p>
              <div>
                <a href={"/products/" + slug + "/"}>Explore product ↗</a>{" "}
                {url && <a href={url}>Visit website ↗</a>}
              </div>
            </article>
          ))}
      </div>
    </section>
  );
}
function Inquiry({ path }: { path: string }) {
  const [pending, setPending] = useState(false),
    [error, warn] = useState(""),
    [receipt, save] = useState("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    const data = Object.fromEntries(new FormData(e.currentTarget));
    if (!String(data.name).trim() || !String(data.idea).trim()) {
      warn("Enter your name and message.");
      return;
    }
    setPending(true);
    warn("");
    try {
      const r = await fetch("/api/inquiry/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          service: topics[0],
          idea: data.topic + "\n\n" + data.idea,
        }),
      });
      if (r.status === 429) {
        warn("Please wait a minute before trying again.");
        return;
      }
      const result = await r.json();
      if (r.status !== 201 || !result.ok || !result.reference) throw Error();
      save(result.reference);
    } catch {
      warn("We couldn’t confirm delivery. Please try again or email " + email);
    } finally {
      setPending(false);
    }
  }
  return (
    <section id="message">
      <div>
        <small>Contact Atherious Labs</small>
        <h2>
          {path === "client-success"
            ? "Share your experience."
            : path === "partnership"
              ? "Send a proposal."
              : path === "research"
                ? "Propose a study."
                : "Send a message."}
        </h2>
        <p>
          {path === "client-success"
            ? "Tell us which project you worked on, what changed and what we could improve. We’ll ask for permission before publishing feedback."
            : "We store your details to respond to your inquiry. Please leave out passwords, private documents and confidential data."}
        </p>
        <a href={"mailto:" + email}>{email}</a>
      </div>
      {receipt ? (
        <p role="status">Message received. Your reference is {receipt}.</p>
      ) : (
        <form onSubmit={submit}>
          <label>
            Topic
            <select name="topic" defaultValue={topics[paths[path]]}>
              {topics.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <label>
            Name
            <input required name="name" autoComplete="name" maxLength={100} />
          </label>
          <label>
            Email
            <input
              required
              type="email"
              name="email"
              autoComplete="email"
              maxLength={254}
            />
          </label>
          <label>
            Organization (optional)
            <input name="company" autoComplete="organization" maxLength={120} />
          </label>
          <input hidden name="fax" autoComplete="off" />
          <label>
            Message
            <textarea name="idea" rows={5} required maxLength={2800} />
          </label>
          {error && <p role="alert">{error}</p>}
          <button className="go" disabled={pending}>
            {pending ? "Sending…" : "Send message"} <ArrowUpRight />
          </button>
        </form>
      )}
    </section>
  );
}
export default function Lab({ path }: { path: string }) {
  const [open, toggle] = useState(false);
  const [heading, intro, img, cta, target] = hero[path];
  const link = (key: string) => (
    <a
      key={key}
      href={key ? "/" + key + "/" : "/"}
      aria-current={key === path ? "page" : undefined}
    >
      {nav[key]}
    </a>
  );
  return (
    <div
      className={"labx lx-" + path}
      onKeyDown={(e) => {
        if (e.key === "Escape") toggle(false);
      }}
    >
      <header>
        <a className="lxbrand" href="/">
          <img src="/home/brand.webp" width="42" height="38" alt="" />
          Atherious Labs
        </a>
        <nav aria-label="Primary">
          {link("")}
          {link("services")}
          {link("explore")}
          <a href="/research/">Research</a>
          {link("client-success")}
          <details>
            <summary>
              Company <ChevronDown size={15} />
            </summary>
            <div>
              {link("about")}
              {link("team")}
              {link("founder")}
            </div>
          </details>
          <a href="/partnership/">Partnerships</a>
          {link("contact")}
        </nav>
        <a className="quote" href="/services/#idea">
          Free consultation <ArrowUpRight size={17} />
        </a>
        <button
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        {open && (
          <aside>
            {Object.keys(nav).map(link)}
            <a href="/services/#idea">Free consultation ↗</a>
          </aside>
        )}
      </header>
      <main>
        {path === "team" ? <People /> : <>
        <div className="lxhero">
          <img
            src={img}
            fetchPriority="high"
            alt={path === "founder" ? "Md. Nahid Alom" : ""}
          />
          <div>
            <small>{nav[path]}</small>
            <h1>{heading}</h1>
            <p>{intro}</p>
            <a className="go" href={target}>
              {cta}
              <ArrowUpRight size={20} />
            </a>
          </div>
        </div>
        {path === "explore" ? (
          <Products />
        ) : (
          <section id="portfolio">
            <h2>{rows[path][0]}</h2>
            {path === "client-success" && (
              <p>
                These examples show how to measure a pilot. They describe
                hypothetical projects and do not report client results.
              </p>
            )}
            {rows[path][1].map(([tag, title, copy, label, url]) => (
              <article key={tag}>
                <small>{tag}</small>
                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                  {url && <a href={url}>{label} ↗</a>}
                </div>
              </article>
            ))}
          </section>
        )}
        {path in paths && <Inquiry path={path} />}
      </>}
      </main>
      <footer>
        <div>
          <strong>Atherious Labs</strong>
          <p>Engineering Intelligent Systems for the Future.</p>
          <a href={"mailto:" + email}>{email}</a>
        </div>
        <nav aria-label="Footer">{Object.keys(nav).map(link)}</nav>
      </footer>
    </div>
  );
}
