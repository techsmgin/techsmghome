"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MessageSquare,
  Phone,
  Send,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import type { ServiceQueryKey } from "@/data/servicesData";
import { engagementModels } from "@/data/freelanceData";
import styles from "./QueryBuilderSection.module.css";

interface QueryBuilderSectionProps {
  preselectedServices: ServiceQueryKey[];
  preselectedFreelanceMode: string;
}

const SERVICE_OPTIONS: ServiceQueryKey[] = [
  "Mobile App",
  "Business Website",
  "Web App / SaaS",
  "SEO & Online Presence",
  "Software Freelancing",
];

const STAGE_OPTIONS = [
  "New Venture / MVP",
  "Growing Local / SME Business",
  "Established Brand / Scaling Team",
];

const TIMELINE_OPTIONS = [
  "Urgent (2–4 Weeks)",
  "Standard (1–3 Months)",
  "Ongoing / Flexible",
];

const BUDGET_OPTIONS = [
  "Let's Scope First",
  "Starter Build",
  "Growth / Full Product",
  "Enterprise / Retainer",
];

export function QueryBuilderSection({
  preselectedServices,
  preselectedFreelanceMode,
}: QueryBuilderSectionProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [services, setServices] = useState<ServiceQueryKey[]>(
    preselectedServices.length > 0 ? preselectedServices : ["Business Website"]
  );
  const [freelanceMode, setFreelanceMode] = useState<string>(
    preselectedFreelanceMode || engagementModels[0].name
  );
  const [businessStage, setBusinessStage] = useState<string>(STAGE_OPTIONS[1]);
  const [timeline, setTimeline] = useState<string>(TIMELINE_OPTIONS[1]);
  const [budget, setBudget] = useState<string>(BUDGET_OPTIONS[0]);

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [brief, setBrief] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [savedToSheets, setSavedToSheets] = useState(false);
  const [copied, setCopied] = useState(false);

  const toggleService = (item: ServiceQueryKey) => {
    setError("");
    setServices((prev) =>
      prev.includes(item) ? prev.filter((s) => s !== item) : [...prev, item]
    );
  };

  const formattedSummary = useMemo(() => {
    const lines = [
      `TechSMG Project Query`,
      submittedRef ? `Ref: ${submittedRef}` : "",
      `Services: ${services.join(", ") || "Not specified"}`,
      services.includes("Software Freelancing")
        ? `Freelance Mode: ${freelanceMode}`
        : "",
      `Business Stage: ${businessStage}`,
      `Timeline: ${timeline}`,
      `Budget Band: ${budget}`,
      `Name: ${name || "-"}`,
      company ? `Company: ${company}` : "",
      `Email: ${email || "-"}`,
      phone ? `Phone/WhatsApp: ${phone}` : "",
      website ? `Current URL: ${website}` : "",
      `Brief: ${brief || "-"}`,
    ].filter(Boolean);
    return lines.join("\n");
  }, [
    submittedRef,
    services,
    freelanceMode,
    businessStage,
    timeline,
    budget,
    name,
    company,
    email,
    phone,
    website,
    brief,
  ]);

  const whatsappHref = useMemo(() => {
    return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
      formattedSummary
    )}`;
  }, [formattedSummary]);

  const mailtoHref = useMemo(() => {
    const subject = `Project Query${submittedRef ? ` [${submittedRef}]` : ""} — ${
      company || name || "techsmg.in"
    }`;
    return `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(formattedSummary)}`;
  }, [submittedRef, company, name, formattedSummary]);

  const handleNext = () => {
    setError("");
    if (step === 1 && services.length === 0) {
      setError("Please select at least one service or engineering focus.");
      return;
    }
    setStep((prev) => (prev < 3 ? ((prev + 1) as 1 | 2 | 3) : prev));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (honeypot.trim() !== "") {
      // Silently ignore automated bot submissions
      setSubmittedRef("TSMG-SPAM-FILTERED");
      return;
    }

    if (services.length === 0) {
      setError("Please select at least one service in Step 1.");
      setStep(1);
      return;
    }

    if (!name.trim() || !email.trim() || !brief.trim()) {
      setError("Please fill in your name, email address, and a short project brief.");
      return;
    }

    const refId = `TSMG-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const payload = {
      refId,
      services: services.join(", "),
      freelanceMode: services.includes("Software Freelancing") ? freelanceMode : "N/A",
      businessStage,
      timeline,
      budget,
      name: name.trim(),
      company: company.trim(),
      email: email.trim(),
      phone: phone.trim(),
      website: website.trim(),
      brief: brief.trim(),
      source: siteConfig.domain,
    };

    setSubmitting(true);
    let sheetSuccess = false;

    if (siteConfig.queryEndpoint) {
      try {
        const res = await fetch(siteConfig.queryEndpoint, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload),
        });
        if (res.ok) {
          sheetSuccess = true;
        }
      } catch {
        // Fall back gracefully to direct WhatsApp/Email actions
        sheetSuccess = false;
      }
    }

    setSubmitting(false);
    setSavedToSheets(sheetSuccess);
    setSubmittedRef(refId);
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setSavedToSheets(false);
    setStep(1);
    setError("");
  };

  return (
    <section id="query" className="section">
      <div className="container">
        <div className="sectionHeaderCenter">
          <div className="eyebrow">06 · Start Your Project Query</div>
          <h2 className="sectionTitle">
            Tell us what you&apos;re{" "}
            <span className="sectionTitleStrong">building or growing.</span>
          </h2>
          <p className="sectionLead">
            Use this 3-step scope builder to share your goals—whether it&apos;s
            a new app, website, SEO turnaround, or a direct software freelancing
            engagement.
          </p>
        </div>

        <div className={styles.wrapper}>
          <div>
            <div className={styles.asideCard}>
              <ul className={styles.asideList}>
                <li className={styles.asideItem}>
                  <CheckCircle2 size={17} className={styles.asideIcon} />
                  <span>
                    <strong>24-hour response:</strong> You&apos;ll receive a
                    practical scope breakdown and next-step options.
                  </span>
                </li>
                <li className={styles.asideItem}>
                  <CheckCircle2 size={17} className={styles.asideIcon} />
                  <span>
                    <strong>Zero obligation:</strong> Honest architectural advice
                    even before any contract begins.
                  </span>
                </li>
                <li className={styles.asideItem}>
                  <CheckCircle2 size={17} className={styles.asideIcon} />
                  <span>
                    <strong>Instant backup:</strong> Send your structured brief
                    straight to WhatsApp or Email in one click.
                  </span>
                </li>
              </ul>

              <div className={styles.directBox}>
                <span className={styles.directLabel}>Prefer Direct Contact?</span>
                <div className={styles.directLinks}>
                  <a href={siteConfig.phoneHref} className="btnSecondary">
                    <Phone size={16} />
                    {siteConfig.phoneDisplay}
                  </a>
                  <a
                    href={`https://wa.me/${siteConfig.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btnSecondary"
                  >
                    <MessageSquare size={16} />
                    WhatsApp
                  </a>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="btnSecondary"
                  >
                    <Mail size={16} />
                    {siteConfig.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

        <div className={styles.formCard}>
          {submittedRef ? (
            <div className={styles.successBox} id="query-success-state">
              <div className={styles.successHeader}>
                <div className={styles.successIcon}>
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: "1.25rem" }}>
                    {savedToSheets
                      ? "Query Logged Successfully"
                      : "Your Project Brief Is Ready"}
                  </h3>
                  <p style={{ margin: "0.2rem 0 0", color: "var(--ink-secondary)", fontSize: "0.9rem" }}>
                    {savedToSheets
                      ? "Your inquiry has been saved to our Google Sheets pipeline and emailed to TechSMG."
                      : "Send this structured brief directly via WhatsApp or Email below for an immediate response."}
                  </p>
                </div>
              </div>

              <div>
                <span className={styles.refBadge}>Reference ID: {submittedRef}</span>
              </div>

              <div className={styles.summaryPreview}>{formattedSummary}</div>

              <div className={styles.successActions}>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="query-send-whatsapp"
                  className="btnPrimary"
                >
                  <MessageSquare size={16} />
                  Send via WhatsApp
                </a>
                <a
                  href={mailtoHref}
                  id="query-send-email"
                  className="btnSecondary"
                >
                  <Mail size={16} />
                  Open in Email Client
                </a>
                <button
                  type="button"
                  id="query-copy-brief"
                  className="btnSecondary"
                  onClick={() => {
                    navigator.clipboard?.writeText(formattedSummary).then(() => {
                      setCopied(true);
                      setTimeout(() => setCopied(false), 2500);
                    }).catch(() => {});
                  }}
                >
                  <Copy size={16} />
                  {copied ? "Copied!" : "Copy Brief"}
                </button>
                <button
                  type="button"
                  className="btnGhost"
                  onClick={resetForm}
                >
                  Submit Another Query
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className={styles.stepper} role="tablist" aria-label="Query Steps">
                {[
                  { num: 1 as const, label: "Scope & Services" },
                  { num: 2 as const, label: "Stage & Timeline" },
                  { num: 3 as const, label: "Contact & Brief" },
                ].map((s) => (
                  <button
                    key={s.num}
                    type="button"
                    id={`query-step-tab-${s.num}`}
                    onClick={() => {
                      setError("");
                      if (s.num > 1 && services.length === 0) {
                        setError("Select at least one service first.");
                        return;
                      }
                      setStep(s.num);
                    }}
                    className={`${styles.stepBtn} ${
                      step === s.num
                        ? styles.stepBtnActive
                        : step > s.num
                        ? styles.stepBtnDone
                        : ""
                    }`}
                  >
                    <span className={styles.stepIndex}>STEP 0{s.num}</span>
                    <span className={styles.stepName}>{s.label}</span>
                  </button>
                ))}
              </div>

              {error && (
                <div className={styles.errorBanner} role="alert">
                  {error}
                </div>
              )}

              {step === 1 && (
                <div>
                  <div className={styles.fieldGroup}>
                    <label className={styles.fieldLabel}>
                      What would you like to build or improve?
                    </label>
                    <span className={styles.fieldHint}>
                      Select one or more capabilities.
                    </span>
                    <div className={styles.pillGrid}>
                      {SERVICE_OPTIONS.map((opt) => {
                        const selected = services.includes(opt);
                        return (
                          <button
                            key={opt}
                            type="button"
                            id={`service-opt-${opt
                              .toLowerCase()
                              .replace(/[^a-z0-9]/g, "-")}`}
                            aria-pressed={selected}
                            onClick={() => toggleService(opt)}
                            className={`${styles.choicePill} ${
                              selected ? styles.choicePillSelected : ""
                            }`}
                          >
                            {selected && <Check size={15} />}
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {services.includes("Software Freelancing") && (
                    <div className={styles.fieldGroup}>
                      <label className={styles.fieldLabel}>
                        Preferred Freelance Engagement Model
                      </label>
                      <div className={styles.pillGrid}>
                        {engagementModels.map((model) => {
                          const selected = freelanceMode === model.name;
                          return (
                            <button
                              key={model.id}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => setFreelanceMode(model.name)}
                              className={`${styles.choicePill} ${
                                selected ? styles.choicePillSelected : ""
                              }`}
                            >
                              {selected && <Check size={15} />}
                              <span>{model.name}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {step === 2 && (
                <div>
                  <div className={styles.fieldGroup}>
                    <label className={styles.fieldLabel}>
                      Current Business Stage
                    </label>
                    <div className={styles.pillGrid}>
                      {STAGE_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          aria-pressed={businessStage === opt}
                          onClick={() => setBusinessStage(opt)}
                          className={`${styles.choicePill} ${
                            businessStage === opt ? styles.choicePillSelected : ""
                          }`}
                        >
                          {businessStage === opt && <Check size={15} />}
                          <span>{opt}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className={styles.fieldGroup}>
                    <label className={styles.fieldLabel}>Target Timeline</label>
                    <div className={styles.pillGrid}>
                      {TIMELINE_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          aria-pressed={timeline === opt}
                          onClick={() => setTimeline(opt)}
                          className={`${styles.choicePill} ${
                            timeline === opt ? styles.choicePillSelected : ""
                          }`}
                        >
                          {timeline === opt && <Check size={15} />}
                          <span>{opt}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className={styles.fieldGroup}>
                    <label className={styles.fieldLabel}>
                      Scope / Budget Comfort
                    </label>
                    <div className={styles.pillGrid}>
                      {BUDGET_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          aria-pressed={budget === opt}
                          onClick={() => setBudget(opt)}
                          className={`${styles.choicePill} ${
                            budget === opt ? styles.choicePillSelected : ""
                          }`}
                        >
                          {budget === opt && <Check size={15} />}
                          <span>{opt}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div>
                  {/* Honeypot field for spam protection */}
                  <input
                    type="text"
                    name="company_fax"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    className={styles.honeypot}
                    aria-hidden="true"
                  />

                  <div className={styles.inputGrid}>
                    <div className={styles.fieldGroup}>
                      <label htmlFor="query-name" className={styles.fieldLabel}>
                        Your Name *
                      </label>
                      <input
                        id="query-name"
                        type="text"
                        required
                        placeholder="e.g. Aarav Sharma"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={styles.inputControl}
                      />
                    </div>

                    <div className={styles.fieldGroup}>
                      <label htmlFor="query-company" className={styles.fieldLabel}>
                        Business / Brand Name
                      </label>
                      <input
                        id="query-company"
                        type="text"
                        placeholder="e.g. Apex Retail Pvt Ltd"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        className={styles.inputControl}
                      />
                    </div>

                    <div className={styles.fieldGroup}>
                      <label htmlFor="query-email" className={styles.fieldLabel}>
                        Email Address *
                      </label>
                      <input
                        id="query-email"
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={styles.inputControl}
                      />
                    </div>

                    <div className={styles.fieldGroup}>
                      <label htmlFor="query-phone" className={styles.fieldLabel}>
                        Phone / WhatsApp
                      </label>
                      <input
                        id="query-phone"
                        type="tel"
                        placeholder="+91 98XXX XXXXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className={styles.inputControl}
                      />
                    </div>
                  </div>

                  <div className={styles.fieldGroup}>
                    <label htmlFor="query-website" className={styles.fieldLabel}>
                      Existing Website or App Link (Optional)
                    </label>
                    <input
                      id="query-website"
                      type="url"
                      placeholder="https://yourbusiness.in"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      className={styles.inputControl}
                    />
                  </div>

                  <div className={styles.fieldGroup}>
                    <label htmlFor="query-brief" className={styles.fieldLabel}>
                      Project Goals &amp; Key Requirements *
                    </label>
                    <textarea
                      id="query-brief"
                      required
                      placeholder="Briefly describe what you want to build, key features, or SEO/business challenges you'd like to solve..."
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      className={styles.textareaControl}
                    />
                  </div>
                </div>
              )}

              <div className={styles.navFooter}>
                {step > 1 ? (
                  <button
                    type="button"
                    id="query-prev-btn"
                    className="btnSecondary"
                    onClick={() => setStep((prev) => (prev - 1) as 1 | 2 | 3)}
                  >
                    <ArrowLeft size={16} />
                    Back
                  </button>
                ) : (
                  <span style={{ fontSize: "0.84rem", color: "var(--ink-muted)" }}>
                    Step {step} of 3
                  </span>
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    id="query-next-btn"
                    className="btnPrimary"
                    onClick={handleNext}
                  >
                    Continue
                    <ArrowRight size={16} />
                  </button>
                ) : (
                  <button
                    type="submit"
                    id="query-submit-btn"
                    className="btnPrimary"
                    disabled={submitting}
                  >
                    <Send size={16} />
                    {submitting ? "Submitting..." : "Submit Project Query"}
                  </button>
                )}
              </div>
            </form>
          )}
          </div>
        </div>
      </div>
    </section>
  );
}
