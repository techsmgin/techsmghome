import type { ServiceQueryKey } from "./servicesData";

export type CaseCategory = "App Dev" | "Web & SaaS" | "SEO & Growth";

export interface CaseStudy {
  id: string;
  title: string;
  category: CaseCategory;
  clientType: string;
  isFeaturedClient?: boolean;
  liveUrl?: string;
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
    id: "puc-physicspeptalk",
    title: "Physics Pep Talk — PUC, KCET & Counselling Portal",
    category: "SEO & Growth",
    clientType: "EdTech Client · puc.physicspeptalk.com",
    isFeaturedClient: true,
    liveUrl: "https://puc.physicspeptalk.com",
    summary:
      "Dedicated discovery, online MCQ test series, faculty showcase, and admission counselling portal built for Karnataka 1st & 2nd PUC and KCET/COMEDK aspirants.",
    challenge:
      "Students and parents needed a fast, structured entry point to compare board batches, KCET crash courses, online tests, and one-on-one counselling without getting lost.",
    solution:
      "Engineered a high-speed, SEO-structured portal with academic goal pathways, interactive batch highlights, community video proof, and direct WhatsApp/Play Store conversion flows.",
    impactMetrics: [
      { label: "Paid Students", value: "5,000+" },
      { label: "Counselled Students", value: "1,000+" },
      { label: "Play Store Rating", value: "4.5 ★" },
    ],
    stack: ["Web Platform", "Technical SEO", "Online MCQ Tests", "Conversion UX"],
    image: "/images/client-puc-physicspeptalk.png",
    imageAlt: "Screenshot of puc.physicspeptalk.com PUC and KCET preparation portal",
    queryPreset: {
      services: ["Business Website", "SEO & Online Presence"],
    },
  },
  {
    id: "physicspeptalk-main",
    title: "Physics PeP Talk — Course Storefront & Learning Hub",
    category: "Web & SaaS",
    clientType: "EdTech Client · physicspeptalk.com",
    isFeaturedClient: true,
    liveUrl: "https://physicspeptalk.com",
    summary:
      "Full course storefront and student learning platform powering 2nd PUC PCM, KCET, COMEDK, NEET, and Azure (AZ-900) cohorts across web, Android, and Windows.",
    challenge:
      "Deliver a unified digital classroom and storefront supporting free demo classes, paid batch enrollments, handwritten notes, DPPs, and doubt-clearing workflows.",
    solution:
      "Built an intuitive course catalog with instant search, demo previews, student authentication, and cross-platform links to the Physics PeP Talk mobile and desktop apps.",
    impactMetrics: [
      { label: "Annual Students", value: "2,000+" },
      { label: "Batch Tracks", value: "PUC · KCET · AZ" },
      { label: "Platforms", value: "Web · Android · Win" },
    ],
    stack: ["Course Storefront", "Student Portal", "Mobile App Ecosystem", "Payments"],
    image: "/images/client-physicspeptalk.png",
    imageAlt: "Screenshot of physicspeptalk.com main course storefront and featured batches",
    queryPreset: {
      services: ["Web App / SaaS", "Mobile App"],
    },
  },
  {
    id: "vyapar-ops-app",
    title: "VyaparOps — SME Invoicing & Stock App",
    category: "App Dev",
    clientType: "Wholesale & Distribution SME",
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
];
