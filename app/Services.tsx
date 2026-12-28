"use client";
import Tide from "./Tide";
import { useState, useRef, type FormEvent } from "react";
import {
  Globe,
  PanelsTopLeft,
  Smartphone,
  BrainCircuit,
  Workflow,
  ShoppingBag,
  PenTool,
  Clapperboard,
  ChartNoAxesCombined,
  ArrowUpRight,
  ArrowDown,
  ArrowRight,
  Menu,
  X,
  Mail,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";
import { services, specialties, packages } from "./catalogue";
import "./services.css";
const icons = [
  PanelsTopLeft,
  Smartphone,
  BrainCircuit,
  Workflow,
  ShoppingBag,
  PenTool,
  Clapperboard,
  ChartNoAxesCombined,
];
const address = "contact@atheriouslabs.com";
const general = "General inquiry";
export default function Services() {
  const [selected, choose] = useState(general),
    [tier, setTier] = useState(""),
    [detail, setDetail] = useState(""),
    [menu, toggle] = useState(false),
    [pending, busy] = useState(false),
    [error, warn] = useState(""),
    [ref, confirm] = useState("");
  const name = useRef<HTMLInputElement>(null);
  function start(service: string, item = "", plan = tier) {
    setTier(plan);
    setDetail(item);
    choose(service);
    confirm("");
    warn("");
    toggle(false);
    requestAnimationFrame(() => name.current?.focus({ preventScroll: true }));
  }
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (!String(data.name).trim() || !String(data.idea).trim()) {
      warn("Please enter your name and a message.");
      return;
    }
    const prefix = [
      detail && "Sub-service: " + detail,
      tier && "Package preference: " + tier,
    ]
      .filter(Boolean)
      .join("\n");
    if (prefix) data.idea = prefix + "\n\n" + data.idea;
    busy(true);
    warn("");
    try {
      const result = await fetch("/api/inquiry/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (result.status === 429) {
        warn("Please wait a minute before trying again.");
        return;
      }
      if (result.status === 400) {
        warn("Please check your email and message.");
        return;
      }
      const response = await result.json();
      if (result.status !== 201 || !response.ok || !response.reference)
        throw Error();
      confirm(response.reference);
      form.reset();
      choose(general);
      setTier("");
      setDetail("");
    } catch {
      warn(
        "We couldn't confirm delivery. Your message is still here. Try again or contact us by email or WhatsApp.",
      );
    } finally {
      busy(false);
    }
  }
  return (
    <div
      className="svc"
      onKeyDown={(e) => {
        if (e.key === "Escape") toggle(false);
      }}
    >
      <header>
        <a className="sbrand" href="/">
          <img src="/home/brand.webp" alt="" />
          Atherious Labs
        </a>
        <nav
          id="service-links"
          className={menu ? "show" : ""}
          onClick={() => toggle(false)}
        >
          <a href="/">Home</a>
          <a aria-current="page" href="#services">
            Services
          </a>
          <a href="#pricing">Pricing</a>
          <a href="/explore/">Explore</a>
          <a href="/research/">Research</a>
          <a href="/client-success/">Client Success</a>
          <a href="/about/">About Us</a>
          <a href="/team/">Our Team</a>
          <a href="/founder/">Founder’s Journey</a>
          <a href="/partnership/">Partnerships</a>
          <a href="/contact/">Contact</a>
        </nav>
        <a className="sconsult" href="#idea">
          Free consultation <ArrowUpRight />
        </a>
        <button
          className="stoggle"
          aria-controls="service-links"
          aria-label="Menu"
          aria-expanded={menu}
          onClick={() => toggle(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </header>
      <main>
        <section className="sintro">
          <img
            src="/home/services.webp"
            className="shell"
            alt=""
            fetchPriority="high"
          />
          <Tide />
          <div>
            <small>Professional services</small>
            <h1>
              Have an idea?
              <br />
              Let’s turn it
              <br />
              into reality.
            </h1>
            <div className="sactions">
              <a className="sbutton" href="#idea">
                Share your idea <ArrowUpRight />
              </a>
              <a href="#services">
                Our services <ArrowDown />
              </a>
            </div>
            <p>
              <Globe />
              Available for local and international clients.
            </p>
          </div>
        </section>
        <section id="services">
          <small>What we do</small>
          <h2>Explore our professional services.</h2>
          <a href="#pricing" className="price-jump">
            View pricing estimates <ArrowDown />
          </a>
          <div className="sgrid">
            {services.map(([title, description, features], i) => {
              const Icon = icons[i];
              return (
                <article key={title}>
                  <div className="svc-art" aria-hidden="true">
                    <img
                      src={`/services/${i + 1}.webp`}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      width="824"
                      height="458"
                    />
                    <span>
                      <Icon /> 0{i + 1}
                    </span>
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <div className="sfeatures">
                    {features.split(" · ").map((x) => (
                      <span key={x}>{x}</span>
                    ))}
                  </div>
                  <details className="subservices">
                    <summary>
                      Explore all {specialties[title].length} sub-services
                    </summary>
                    {specialties[title].map((item) => (
                      <a
                        key={item}
                        href="#idea"
                        onClick={() => start(title, item)}
                      >
                        {item}
                        <ArrowUpRight />
                      </a>
                    ))}
                  </details>
                  <div className="service-actions">
                    <a
                      href="#pricing"
                      onClick={() => {
                        choose(title);
                        setDetail("");
                      }}
                    >
                      View pricing
                    </a>
                    <a
                      href="#idea"
                      aria-label={"Discuss " + title}
                      onClick={() => start(title)}
                    >
                      Discuss this service <ArrowUpRight />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
        <section id="pricing">
          <small>Pricing guide · USD</small>
          <h2>Plan your project.</h2>
          <p>
            These prices are estimates. Your exact quote depends on the service,
            the work involved and your specific requirements. Book a free
            consultation to confirm the scope and price.
          </p>
          <div className="price-cards">
            {packages.map(([label, price, example]) => (
              <article key={label}>
                <h3>{label}</h3>
                <strong>{price}</strong>
                <p>{example}</p>
                <a
                  className="sbutton"
                  href="#idea"
                  aria-label={"Free consultation for " + label}
                  onClick={() => start(selected, detail, label)}
                >
                  Free consultation <ArrowUpRight />
                </a>
              </article>
            ))}
          </div>
          <p className="price-note">
            Not sure which package fits?{" "}
            <a href="#idea" onClick={() => start(selected, detail, "")}>
              Request a custom quote <ArrowRight />
            </a>
          </p>
        </section>
        <section id="idea">
          <div>
            <small>Free consultation</small>
            <h2>Let’s discuss your next big project.</h2>
            <p>
              Simply inbox us with your requirements. Tell us what you want to
              build, what’s getting in the way or anything else you’d like to
              ask.
            </p>
            <a href={"mailto:" + address}>
              <Mail />
              {address}
            </a>
            <a href="https://wa.me/8801303498506">
              <MessageCircle />
              Message us on WhatsApp
            </a>
          </div>
          <div className="spad">
            {ref ? (
              <div role="status">
                <CheckCircle2 />
                <h3>We received your idea.</h3>
                <p>
                  Reference #{ref}. Our team can follow up using the email you
                  provided.
                </p>
                <button className="sbutton" onClick={() => start(general)}>
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={submit}>
                <h3>Share your idea</h3>
                <label>
                  Your name
                  <input
                    ref={name}
                    name="name"
                    autoComplete="name"
                    required
                    maxLength={100}
                    placeholder="Full name"
                  />
                </label>
                <label>
                  Email address
                  <input
                    name="email"
                    autoComplete="email"
                    type="email"
                    required
                    maxLength={254}
                    placeholder="you@example.com"
                  />
                </label>
                <label>
                  Company (optional)
                  <input
                    name="company"
                    autoComplete="organization"
                    maxLength={120}
                    placeholder="Business or organization"
                  />
                </label>
                <label>
                  Service
                  <select
                    name="service"
                    value={selected}
                    onChange={(e) => {
                      choose(e.target.value);
                      setDetail("");
                    }}
                  >
                    <option value={general}>
                      General inquiry / Not sure yet
                    </option>
                    {services.map(([title]) => (
                      <option key={title}>{title}</option>
                    ))}
                  </select>
                </label>
                {selected !== general && (
                  <label>
                    Sub-service (optional)
                    <select
                      value={detail}
                      onChange={(e) => setDetail(e.target.value)}
                    >
                      <option value="">Not sure yet / Multiple needs</option>
                      {specialties[selected as keyof typeof specialties]?.map(
                        (item) => (
                          <option key={item}>{item}</option>
                        ),
                      )}
                    </select>
                  </label>
                )}
                <label>
                  Package preference (optional)
                  <select
                    value={tier}
                    onChange={(e) => setTier(e.target.value)}
                  >
                    <option value="">Custom quote / Not sure yet</option>
                    {packages.map(([label, price]) => (
                      <option key={label} value={label}>
                        {label} · {price} estimate
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Your idea or question
                  <textarea
                    name="idea"
                    required
                    rows={5}
                    maxLength={2800}
                    placeholder="Describe your project in English or বাংলা. Include a timeline or budget if you have one."
                  />
                </label>
                <input hidden name="fax" autoComplete="off" />
                <p>
                  We store your details to respond to your inquiry. Please leave
                  out passwords and sensitive documents.
                </p>
                {error && <p role="alert">{error}</p>}
                <button disabled={pending} className="sbutton">
                  {pending ? "Sending…" : "Request free consultation"}{" "}
                  <ArrowRight />
                </button>
              </form>
            )}
          </div>
        </section>
      </main>
      <footer>
        <a href="/">www.atheriouslabs.com</a>
        <a href={"mailto:" + address}>{address}</a>
        <a href="#services">Services ↑</a>
      </footer>
    </div>
  );
}

