"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ProcessSection } from "@/components/ProcessSection";
import { WorkSection } from "@/components/WorkSection";
import { FreelancingSection } from "@/components/FreelancingSection";
import { FaqSection } from "@/components/FaqSection";
import { QueryBuilderSection } from "@/components/QueryBuilderSection";
import { Footer } from "@/components/Footer";
import type { ServiceQueryKey } from "@/data/servicesData";

export default function HomePage() {
  const [preselectedServices, setPreselectedServices] = useState<ServiceQueryKey[]>([
    "Business Website",
  ]);
  const [preselectedFreelanceMode, setPreselectedFreelanceMode] = useState("");
  const [presetVersion, setPresetVersion] = useState(0);

  const scrollToQuery = (
    services: ServiceQueryKey[],
    freelanceMode = ""
  ) => {
    setPreselectedServices(services);
    setPreselectedFreelanceMode(freelanceMode);
    setPresetVersion((v) => v + 1);
    const el = document.getElementById("query");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <Navbar />
      <main id="main-content">
        <HeroSection
          onStartFreelanceQuery={() => {
            setPreselectedServices(["Software Freelancing"]);
            setPresetVersion((v) => v + 1);
          }}
        />
        <ServicesSection
          onScopeService={(service) => scrollToQuery([service])}
        />
        <ProcessSection />
        <WorkSection
          onSelectSimilar={(services) => scrollToQuery(services)}
        />
        <FreelancingSection
          onRequestCustomQuote={(engagementName) =>
            scrollToQuery(["Software Freelancing"], engagementName)
          }
        />
        <FaqSection />
        <QueryBuilderSection
          key={presetVersion}
          preselectedServices={preselectedServices}
          preselectedFreelanceMode={preselectedFreelanceMode}
        />
      </main>
      <Footer />
    </>
  );
}
