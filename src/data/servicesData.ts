export type ServiceQueryKey =
  | "Mobile App"
  | "Business Website"
  | "Web App / SaaS"
  | "SEO & Online Presence"
  | "Software Freelancing";

export interface ServicePillar {
  id: string;
  queryKey: ServiceQueryKey;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  idealFor: string;
  iconName: "smartphone" | "globe" | "trendingUp" | "layers";
}

export interface ProcessPhase {
  step: string;
  title: string;
  summary: string;
  output: string;
}

export const servicePillars: ServicePillar[] = [
  {
    id: "app-dev",
    queryKey: "Mobile App",
    index: "01",
    title: "App Development",
    subtitle: "iOS, Android & Cross-Platform",
    description:
      "Fast, reliable mobile applications engineered for real-world customer retention, smooth offline-first workflows, and secure payment or booking integrations.",
    deliverables: [
      "React Native / Flutter & native mobile builds",
      "Clean REST/GraphQL APIs & real-time sync",
      "Play Store & App Store release pipeline",
      "Push notifications, analytics & crash monitoring",
    ],
    idealFor: "Service businesses, D2C brands, booking & logistics platforms",
    iconName: "smartphone",
  },
  {
    id: "web-saas",
    queryKey: "Business Website",
    index: "02",
    title: "Websites & Custom Web Apps",
    subtitle: "High-Converting & Built for Speed",
    description:
      "Custom-engineered websites, e-commerce portals, and SaaS dashboards that load instantaneously, convert visitors into inquiries, and scale effortlessly.",
    deliverables: [
      "Next.js / React static & full-stack architectures",
      "Custom inquiry, booking & CRM lead workflows",
      "Razorpay / Stripe checkout & customer portals",
      "WCAG-accessible, mobile-first responsive UI",
    ],
    idealFor: "Growing SMEs, B2B firms, startups & product launches",
    iconName: "globe",
  },
  {
    id: "seo-growth",
    queryKey: "SEO & Online Presence",
    index: "03",
    title: "Technical SEO & Search Visibility",
    subtitle: "Core Web Vitals & Organic Growth",
    description:
      "Search engine optimization built into the code—not bolted on later. We fix crawlability, structured schema, local search signals, and page speed to rank higher.",
    deliverables: [
      "95+ Core Web Vitals & page speed optimization",
      "JSON-LD structured data, sitemaps & canonicals",
      "Local SEO & Google Business Profile alignment",
      "High-intent service landing page architecture",
    ],
    idealFor: "Businesses tired of invisible websites or high ad spend",
    iconName: "trendingUp",
  },
  {
    id: "online-business",
    queryKey: "Web App / SaaS",
    index: "04",
    title: "Online Business Transformation",
    subtitle: "End-to-End Digital Presence",
    description:
      "Turn offline operations or scattered tools into a unified digital engine—combining brand positioning, automated lead capture, WhatsApp/email flows, and analytics.",
    deliverables: [
      "Full digital presence & competitor gap audit",
      "Automated Google Sheets / CRM lead pipelines",
      "WhatsApp Business & email inquiry routing",
      "Conversion tracking & monthly growth roadmap",
    ],
    idealFor: "Traditional businesses expanding online & multi-branch teams",
    iconName: "layers",
  },
];

export const processPhases: ProcessPhase[] = [
  {
    step: "01",
    title: "Discover & Audit",
    summary:
      "We map your business goals, customer journey, competitors, and current digital bottlenecks before writing a single line of code.",
    output: "Clear Scope & Architecture Plan",
  },
  {
    step: "02",
    title: "Design & Prototype",
    summary:
      "Editorial-grade UI/UX tailored to your brand credibility, reviewed with interactive flows so there are zero surprises.",
    output: "Responsive Design System",
  },
  {
    step: "03",
    title: "Engineer & Integrate",
    summary:
      "Clean, documented production code with automated lead capture, payment gateways, APIs, and technical SEO baked in.",
    output: "Production Build + Full IP",
  },
  {
    step: "04",
    title: "Launch, SEO & Scale",
    summary:
      "Zero-downtime deployment, Search Console indexing, analytics verification, and ongoing iteration as your traffic grows.",
    output: "Live Product & Growth Telemetry",
  },
];
