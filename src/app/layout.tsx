import type { Metadata, Viewport } from "next";
import { Raleway, Montserrat, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/siteConfig";
import { faqItems } from "@/data/faqData";

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-raleway",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0e12" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "TechSMG — Digital Products, App & Web Dev, SEO & Software Freelancing",
    template: "%s | TechSMG",
  },
  description:
    "TechSMG builds end-to-end digital products for ambitious businesses—custom mobile apps, high-converting websites, technical SEO, and senior software freelancing.",
  keywords: [
    "TechSMG",
    "techsmg.in",
    "software freelancing India",
    "full stack freelance developer",
    "mobile app development",
    "custom website development",
    "technical SEO services",
    "online business growth",
    "Next.js developer India",
  ],
  authors: [{ name: siteConfig.brandName, url: siteConfig.url }],
  creator: siteConfig.brandName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: siteConfig.brandName,
    title: "TechSMG — Digital Products, SEO & Senior Software Freelancing",
    description:
      "Custom mobile apps, fast websites, technical SEO, and direct senior software engineering for growing businesses.",
    images: [
      {
        url: "/images/hero-studio-showcase.jpg",
        width: 1200,
        height: 900,
        alt: "TechSMG Digital Studio & Software Engineering",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TechSMG — Digital Products, SEO & Software Freelancing",
    description:
      "End-to-end app development, websites, technical SEO, and senior software freelancing at techsmg.in.",
    images: ["/images/hero-studio-showcase.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.legalName,
      url: siteConfig.url,
      email: siteConfig.email,
      telephone: siteConfig.phoneDisplay,
      description: siteConfig.tagline,
      areaServed: ["IN", "Global"],
      sameAs: [siteConfig.githubUrl, siteConfig.linkedinUrl],
      serviceType: [
        "Mobile App Development",
        "Custom Website Development",
        "Technical SEO & Core Web Vitals",
        "Software Freelancing",
      ],
    },
    ...siteConfig.leadEngineers.map((eng) => ({
      "@type": "Person",
      name: eng.name,
      jobTitle: `${eng.title} — ${eng.focus}`,
      worksFor: { "@id": `${siteConfig.url}/#organization` },
      url: `${siteConfig.url}/#freelancing`,
      sameAs: [siteConfig.githubUrl, siteConfig.linkedinUrl],
    })),
    {
      "@type": "FAQPage",
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('techsmg-theme');
    if (saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  } catch (e) {}
})();
`;

const gtmInitScript = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${raleway.variable} ${montserrat.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-KXML5ZG5"
        />
        <script dangerouslySetInnerHTML={{ __html: gtmInitScript }} />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        <a href="#main-content" className="skipLink">
          Skip to main content
        </a>
        {children}
        {/* Cloudflare Web Analytics */}
        <script
          defer
          type="module"
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "321e2f038e3142c5b51f36b50e86a6b6"}'
        />
        {/* End Cloudflare Web Analytics */}
      </body>
    </html>
  );
}
