export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const assetPath = (path: string) => `${basePath}${path}`;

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
    name: "Nagarjuna GS & Rohan H",
    role: "Lead Software Engineers · Full-Stack, Mobile & SEO",
    availability: "Available for Q1–Q2 2027 Engagements",
    experienceSummary:
      "Direct partnership with TechSMG's lead engineers—shipping production web platforms, mobile apps, and scalable APIs with clean GitHub workflows and zero agency layers.",
  },
  leadEngineers: [
    {
      initials: "NG",
      name: "Nagarjuna GS",
      title: "Lead Software Engineer",
      focus: "Full-Stack Systems, Mobile Apps & Cloud Architecture",
    },
    {
      initials: "RH",
      name: "Rohan H",
      title: "Lead Software Engineer",
      focus: "Web Platforms, Product Engineering & Technical SEO",
    },
  ],
} as const;
