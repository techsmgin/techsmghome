export interface TechStackGroup {
  category: string;
  items: string[];
}

export interface EngagementModel {
  id: string;
  name: string;
  tag: string;
  summary: string;
  highlights: string[];
  bestFor: string;
}

export const freelanceStack: TechStackGroup[] = [
  {
    category: "Frontend & Mobile",
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "React Native",
      "Flutter",
      "HTML5 / CSS",
    ],
  },
  {
    category: "Backend & APIs",
    items: [
      "Node.js",
      "Python / FastAPI",
      "PostgreSQL",
      "GraphQL & REST",
      "Redis",
      "Auth & Payments",
    ],
  },
  {
    category: "Cloud & Delivery",
    items: [
      "GitHub Actions CI/CD",
      "Docker",
      "AWS / GCP",
      "Cloudflare",
      "Vercel / Pages",
    ],
  },
  {
    category: "SEO & Growth",
    items: [
      "Core Web Vitals",
      "JSON-LD Schema",
      "Technical Audits",
      "Analytics & Funnels",
    ],
  },
];

export const engagementModels: EngagementModel[] = [
  {
    id: "mvp-sprint",
    name: "Dedicated MVP Sprint",
    tag: "Fixed-Scope Launch",
    summary:
      "Take a new product or business idea from wireframes to a live, production-ready web or mobile release with clean architecture.",
    highlights: [
      "Milestone-driven weekly demos",
      "Production deployment & domain setup",
      "100% source code & IP ownership",
    ],
    bestFor: "Founders & businesses launching v1 fast",
  },
  {
    id: "monthly-retainer",
    name: "Monthly Engineering Retainer",
    tag: "Ongoing Velocity",
    summary:
      "Continuous senior full-stack engineering for growing products—shipping features, integrations, and SEO improvements every week.",
    highlights: [
      "Direct Slack / WhatsApp & GitHub PRs",
      "Predictable sprint capacity",
      "Proactive performance & uptime care",
    ],
    bestFor: "Funded startups & scaling online businesses",
  },
  {
    id: "arch-rescue",
    name: "Architecture & Speed Rescue",
    tag: "Audit & Optimization",
    summary:
      "Fix slow websites, brittle legacy codebases, broken deployments, or failing Core Web Vitals without a full rewrite.",
    highlights: [
      "Deep codebase & SEO bottleneck audit",
      "Database & bundle performance fixes",
      "Clean refactoring & documentation",
    ],
    bestFor: "Teams blocked by technical debt or low rankings",
  },
  {
    id: "team-embed",
    name: "Senior Feature Augmentation",
    tag: "Team Embed",
    summary:
      "Embed directly with your existing engineering or product team to deliver complex modules, third-party APIs, or mobile apps.",
    highlights: [
      "Seamless Git workflow & code reviews",
      "Zero onboarding friction",
      "Flexible part-time or full-time blocks",
    ],
    bestFor: "Product teams needing immediate senior bandwidth",
  },
];

export const engineeringPrinciples = [
  {
    title: "100% Code & IP Ownership",
    detail:
      "Every repository, domain, cloud account, and asset belongs directly to you from day one.",
  },
  {
    title: "Direct Senior Communication",
    detail:
      "Work straight with the engineer writing your code—no middle-management telephone game.",
  },
  {
    title: "Transparent GitHub Delivery",
    detail:
      "Clean commits, pull requests, and staging previews so you can verify progress anytime.",
  },
];
