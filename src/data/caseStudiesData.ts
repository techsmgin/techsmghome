import type { ServiceQueryKey } from "./servicesData";

export type CaseCategory = "App Dev" | "Web & SaaS" | "SEO & Growth";

export interface CaseStudy {
  id: string;
  title: string;
  category: CaseCategory;
  clientType: string;
  summary: string;
  challenge: string;
  solution: string;
  impactMetrics: { label: string; value: string }[];
  stack: string[];
  image: string;
  imageAlt: string;
  queryPreset: {
    services: ServiceQueryKey[];
    freelanceMode?: string;
  };
}

export const caseStudies: CaseStudy[] = [
  {
    id: "vyapar-ops-app",
    title: "VyaparOps — SME Invoicing & Stock App",
    category: "App Dev",
    clientType: "Wholesale & Distribution SME (India)",
    summary:
      "Cross-platform mobile app unifying GST billing, real-time warehouse stock alerts, and UPI payment reminders for field teams.",
    challenge:
      "Field sales reps relied on WhatsApp photos and manual spreadsheets, causing stockouts and delayed invoice reconciliation.",
    solution:
      "Engineered an offline-capable React Native mobile app synced to a lightweight Node/PostgreSQL API with instant PDF GST invoicing.",
    impactMetrics: [
      { label: "Invoice Turnaround", value: "3.4x faster" },
      { label: "Stock Discrepancies", value: "-68%" },
      { label: "Daily Active Reps", value: "96% adoption" },
    ],
    stack: ["React Native", "TypeScript", "Node.js", "PostgreSQL"],
    image: "/images/case-app-fintech.jpg",
    imageAlt: "VyaparOps mobile invoicing and inventory dashboard preview",
    queryPreset: {
      services: ["Mobile App", "Web App / SaaS"],
    },
  },
  {
    id: "nexus-b2b-portal",
    title: "Nexus Supply — B2B & D2C Order Portal",
    category: "Web & SaaS",
    clientType: "Multi-City Consumer Goods Brand",
    summary:
      "High-speed Next.js storefront and dealer bulk-ordering portal with tiered pricing, live catalog search, and automated order routing.",
    challenge:
      "Legacy template website took 6+ seconds to load on mobile networks and lacked self-serve bulk reordering for repeat buyers.",
    solution:
      "Rebuilt as a static-first Next.js commerce frontend with edge-cached catalog filtering and one-click repeat order summaries.",
    impactMetrics: [
      { label: "Mobile Page Load", value: "0.9s LCP" },
      { label: "Online Order Share", value: "+142%" },
      { label: "Support Calls", value: "-45%" },
    ],
    stack: ["Next.js", "TypeScript", "REST API", "Razorpay"],
    image: "/images/case-web-commerce.jpg",
    imageAlt: "Nexus B2B and D2C web storefront and order portal on laptop",
    queryPreset: {
      services: ["Business Website", "Web App / SaaS"],
    },
  },
  {
    id: "local-seo-turnaround",
    title: "Aura Clinics — Technical SEO & Lead Engine",
    category: "SEO & Growth",
    clientType: "Multi-Location Healthcare & Wellness",
    summary:
      "Complete technical SEO overhaul, Core Web Vitals optimization, and structured local landing pages driving qualified organic bookings.",
    challenge:
      "Heavy agency dependence on paid ads with poor Google Maps visibility, duplicate URLs, and 48/100 mobile Lighthouse scores.",
    solution:
      "Implemented clean semantic HTML, LocalBusiness & FAQ JSON-LD schema, sub-second image delivery, and conversion-focused query funnels.",
    impactMetrics: [
      { label: "Organic Traffic (YoY)", value: "+184%" },
      { label: "Core Web Vitals", value: "100 / 100" },
      { label: "Local Pack Visibility", value: "+42.8%" },
    ],
    stack: ["Technical SEO", "JSON-LD Schema", "Core Web Vitals", "GA4"],
    image: "/images/case-seo-growth.jpg",
    imageAlt: "Organic search growth curve and 100/100 Core Web Vitals metrics",
    queryPreset: {
      services: ["SEO & Online Presence", "Business Website"],
    },
  },
];
