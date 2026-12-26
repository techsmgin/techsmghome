export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: "What kind of businesses does TechSMG work with?",
    answer:
      "We partner with local & national SMEs, D2C brands, SaaS startups, clinics, and service providers—helping both traditional businesses go online and tech teams ship custom apps and web platforms.",
  },
  {
    question: "How is software freelancing different from hiring a typical agency?",
    answer:
      "With TechSMG, you work directly with senior engineering talent rather than account managers outsourcing your project. You get faster turnaround, cleaner code architecture, transparent GitHub PRs, and custom quotes tailored to actual scope.",
  },
  {
    question: "Do I own 100% of the source code, domain, and accounts?",
    answer:
      "Yes, always. Every codebase, GitHub repository, cloud resource, and domain (such as techsmg.in or your own brand domain) is registered under your ownership with zero vendor lock-in.",
  },
  {
    question: "How do you handle SEO if my website is built as a fast static or Next.js site?",
    answer:
      "Static-first Next.js sites are ideal for SEO: they deliver pre-rendered HTML for instant Google indexing, sub-second Core Web Vitals, clean canonical URLs, dynamic XML sitemaps, and JSON-LD structured data out of the box.",
  },
  {
    question: "What happens after I submit the Project Query form?",
    answer:
      "Your structured scope brief is logged immediately (with a unique Reference ID) and routed to us via email/Sheets. You can also open the pre-filled WhatsApp or Email summary in one click for an even faster response within 24 hours.",
  },
  {
    question: "Can we start with a small audit or single landing page before a full build?",
    answer:
      "Absolutely. Many clients start with a Technical SEO & Presence Audit, a high-converting landing page, or a focused MVP Sprint before expanding into mobile apps or a monthly engineering retainer.",
  },
];
