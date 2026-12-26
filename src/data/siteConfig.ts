export const siteConfig = {
  brandName: "TechSMG",
  legalName: "TechSMG Digital Studio",
  domain: "techsmg.in",
  url: "https://techsmg.in",
  tagline:
    "End-to-end digital products, websites, technical SEO, and senior software engineering.",
  location: "India · Serving Global & Indian Businesses",
  // Contact channels
  email: "hello@techsmg.in",
  phoneDisplay: "+91 86183 33210",
  phoneHref: "tel:+918618333210",
  whatsappNumber: "918618333210",
  whatsappDisplay: "+91 86183 33210",
  githubUrl: "https://github.com/techsmgin",
  linkedinUrl: "https://www.linkedin.com/in/techsmgin/",
  queryEndpoint: process.env.NEXT_PUBLIC_QUERY_SCRIPT_URL ?? "",
  freelancer: {
    name: "TechSMG Lead Engineering",
    role: "Senior Full-Stack & Mobile Engineer",
    availability: "Available for Q1–Q2 2027 Engagements",
    experienceSummary:
      "Direct senior engineering partnership without agency layers—shipping production web platforms, mobile apps, and scalable APIs with clean GitHub workflows.",
  },
} as const;
