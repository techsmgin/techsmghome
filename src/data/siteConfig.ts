export const siteConfig = {
  brandName: "TechSMG",
  legalName: "TechSMG Digital Studio",
  domain: "techsmg.in",
  url: "https://techsmg.in",
  tagline:
    "End-to-end digital products, websites, technical SEO, and senior software engineering.",
  location: "India · Serving Global & Indian Businesses",
  // Replace with your live contact details when ready
  email: "hello@techsmg.in",
  whatsappNumber: "919000000000", // Digits only with country code (e.g. 9198XXXXXXXX)
  whatsappDisplay: "+91 90000 00000",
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
