"use client";

import { ArrowUpRight, CheckCircle2, Mail, ShieldCheck, Sparkles, X } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { CONTACT_EMAIL, whatsappUrl } from "../contact";
import { WhatsAppBrandIcon } from "./SocialIcons";

export type QuoteMode = "project" | "challenge" | "investment";
export type CurrencyCode = "BDT" | "USD";

interface QuoteModalProps {
  open: boolean;
  initialMode: QuoteMode;
  initialService?: string;
  currency: CurrencyCode;
  onClose: () => void;
}

const SERVICE_OPTIONS = [
  "Flagship 3D & 4K Web Platform",
  "Custom AI System / Voice Agent",
  "Enterprise OS (JerseyOS / ReVector AI)",
  "VEXORA Production & Vector Pipeline",
  "Dedicated AI Research Lab Retainer",
];

export default function QuoteModal({
  open,
  initialMode,
  initialService,
  currency,
  onClose,
}: QuoteModalProps) {
  const [mode, setMode] = useState<QuoteMode>(initialMode);
  const [service, setService] = useState(initialService || SERVICE_OPTIONS[0]);
  const [submitted, setSubmitted] = useState(false);
  const [summaryText, setSummaryText] = useState("");

  useEffect(() => {
    if (open) {
      setMode(initialMode);
      setService(initialService ?? SERVICE_OPTIONS[0]);
      setSubmitted(false);
    }
  }, [open, initialMode, initialService]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const org = String(data.get("org") || "");
    const budget = String(data.get("budget") || "");
    const competitor = String(data.get("competitor") || "");
    const details = String(data.get("details") || "");

    const subject =
      mode === "challenge"
        ? `[Market Best Price Challenge] ${service} — ${name}`
        : mode === "investment"
          ? `[Investment / Partnership] ${org || name}`
          : `[Project Quotation] ${service} — ${name}`;

    const bodyLines = [
      `Inquiry Type: ${mode.toUpperCase()}`,
      `Name: ${name}`,
      `Email: ${email}`,
      org ? `Organization: ${org}` : "",
      `Service / Focus: ${service}`,
      budget ? `Target Budget (${currency}): ${budget}` : "",
      competitor ? `Competing Quote to Beat: ${competitor}` : "",
      "",
      "Project / Proposal Details:",
      details,
    ].filter(Boolean);

    const body = bodyLines.join("\n");
    setSummaryText(body);
    setSubmitted(true);

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  }

  const whatsappHref = whatsappUrl(summaryText || `Hello Atherious Labs! I would like to discuss ${service}.`);

  return (
    <div className="al-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Atherious Labs Project Quotation">
      <div className="al-modal-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="al-modal-close" onClick={onClose} aria-label="Close modal">
          <X size={18} />
        </button>

        <div className="al-modal-header">
          <span className="al-modal-kicker">
            <Sparkles size={13} /> ATHERIOUS LABS · DIRECT ENGINEERING DESK
          </span>
          <h3>
            {mode === "challenge"
              ? "Market Best Price Challenge"
              : mode === "investment"
                ? "Investment & Strategic Partnership"
                : "Request a Project Quotation"}
          </h3>
          <p>
            {mode === "challenge"
              ? "Share a verified agency quote. We beat comparable market pricing with superior 4K & AI engineering."
              : mode === "investment"
                ? "Partner with Atherious Labs on SunShot AI, LexGlobal BD, Cherry AI, or enterprise AI infrastructure."
                : "Tell us what you want to build. Our engineering team responds within 24 hours."}
          </p>
        </div>

        <div className="al-modal-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={mode === "project"}
            className={mode === "project" ? "is-active" : ""}
            onClick={() => {
              setMode("project");
              setSubmitted(false);
            }}
          >
            Service Quote
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "challenge"}
            className={mode === "challenge" ? "is-active" : ""}
            onClick={() => {
              setMode("challenge");
              setSubmitted(false);
            }}
          >
            Beat My Price
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "investment"}
            className={mode === "investment" ? "is-active" : ""}
            onClick={() => {
              setMode("investment");
              setSubmitted(false);
            }}
          >
            Investment / Partner
          </button>
        </div>

        {submitted ? (
          <div className="al-modal-success">
            <CheckCircle2 size={42} className="al-success-icon" />
            <h4>Draft Ready for Dispatch</h4>
            <p>
              Your email client has been opened with your formatted inquiry to{" "}
              <strong>contact@atheriouslabs.com</strong>. You can also send it directly on WhatsApp.
            </p>
            <div className="al-modal-success-actions">
              <a href={whatsappHref} target="_blank" rel="noreferrer" className="al-pill-btn al-pill-whatsapp">
                <WhatsAppBrandIcon size={18} />
                <span>Send via WhatsApp</span>
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Atherious Labs Inquiry")}&body=${encodeURIComponent(summaryText)}`}
                className="al-pill-btn al-pill-violet"
              >
                <Mail size={16} />
                <span>Reopen Email Draft</span>
              </a>
            </div>
          </div>
        ) : (
          <form className="al-modal-form" onSubmit={handleSubmit}>
            <div className="al-form-row">
              <label>
                <span>Your Name *</span>
                <input name="name" required placeholder="Full name" maxLength={100} />
              </label>
              <label>
                <span>Email Address *</span>
                <input name="email" type="email" required placeholder="you@company.com" />
              </label>
            </div>

            <div className="al-form-row">
              <label>
                <span>{mode === "investment" ? "Fund / Organization *" : "Company / Brand"}</span>
                <input
                  name="org"
                  required={mode === "investment"}
                  placeholder={mode === "investment" ? "Venture firm or enterprise" : "Optional"}
                />
              </label>
              <label>
                <span>
                  {mode === "challenge"
                    ? `Competing Quote (${currency}) *`
                    : `Estimated Budget (${currency})`}
                </span>
                <input
                  name={mode === "challenge" ? "competitor" : "budget"}
                  required={mode === "challenge"}
                  placeholder={currency === "BDT" ? "e.g. ৳75,000" : "e.g. $1,200"}
                />
              </label>
            </div>

            <label>
              <span>Service / Product Focus</span>
              <select
                name="service"
                value={service}
                onChange={(e) => setService(e.target.value)}
              >
                {initialService && !SERVICE_OPTIONS.includes(initialService) && <option value={initialService}>{initialService}</option>}
                {SERVICE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </label>

            <label>
              <span>Project Scope & Timeline *</span>
              <textarea
                name="details"
                required
                rows={4}
                placeholder={
                  mode === "challenge"
                    ? "Describe the deliverables in the competing quote and your target deadline..."
                    : mode === "investment"
                      ? "Share your investment thesis, partnership scope, or target product..."
                      : "Describe your goals, key features, and target launch timeline..."
                }
              />
            </label>

            <div className="al-modal-footer-row">
              <span className="al-modal-trust">
                <ShieldCheck size={15} /> Direct to Nahid Alom &amp; Core Lab · Zero Middlemen
              </span>
              <button type="submit" className="al-cta-primary al-cta-violet">
                <span>
                  {mode === "challenge"
                    ? "Challenge Our Price"
                    : mode === "investment"
                      ? "Send Partnership Brief"
                      : "Get Quotation"}
                </span>
                <ArrowUpRight size={16} />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
