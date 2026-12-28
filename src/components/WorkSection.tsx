"use client";

import { useState } from "react";
import { ArrowRight, ExternalLink, Eye, X } from "lucide-react";
import {
  caseStudies,
  type CaseCategory,
  type CaseStudy,
} from "@/data/caseStudiesData";
import type { ServiceQueryKey } from "@/data/servicesData";
import { assetPath } from "@/data/siteConfig";
import styles from "./WorkSection.module.css";

interface WorkSectionProps {
  onSelectSimilar: (services: ServiceQueryKey[]) => void;
}

const categories: ("All" | CaseCategory)[] = [
  "All",
  "App Dev",
  "Web & SaaS",
  "SEO & Growth",
];

export function WorkSection({ onSelectSimilar }: WorkSectionProps) {
  const [activeCategory, setActiveCategory] = useState<"All" | CaseCategory>("All");
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);

  const visibleCases =
    activeCategory === "All"
      ? caseStudies
      : caseStudies.filter((c) => c.category === activeCategory);

  return (
    <section id="work" className="section">
      <div className="container">
        <div className="sectionHeaderCenter">
          <div className="eyebrow">03 · Clients &amp; Selected Work</div>
          <h2 className="sectionTitle">
            Live client platforms &amp; products{" "}
            <span className="sectionTitleStrong">built for real growth.</span>
          </h2>
          <p className="sectionLead">
            Explore live client deployments like{" "}
            <strong>physicspeptalk.com</strong> and{" "}
            <strong>puc.physicspeptalk.com</strong> alongside representative app
            and web builds.
          </p>
        </div>

        <div className={styles.filterWrap}>
          <div
            className={styles.filterRow}
            role="group"
            aria-label="Filter case studies by category"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                id={`work-filter-${cat.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
                onClick={() => setActiveCategory(cat)}
                className={`${styles.filterBtn} ${
                  activeCategory === cat ? styles.filterBtnActive : ""
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.grid}>
          {visibleCases.map((item) => (
            <article key={item.id} className={styles.card}>
              <div className={styles.thumbWrap}>
                <img
                  src={assetPath(item.image)}
                  alt={item.imageAlt}
                  className={styles.thumb}
                  width={1440}
                  height={900}
                />
                <div className={styles.thumbScrim}>
                  <span className={styles.catTag}>
                    {item.isFeaturedClient
                      ? `Live Client · ${item.category}`
                      : item.category}
                  </span>
                  <span className={styles.clientTag}>{item.clientType}</span>
                </div>
              </div>

              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardSummary}>{item.summary}</p>

                <div className={styles.metricsRow}>
                  {item.impactMetrics.map((m) => (
                    <div key={m.label}>
                      <span className={styles.metricVal}>{m.value}</span>
                      <span className={styles.metricLabel}>{m.label}</span>
                    </div>
                  ))}
                </div>

                <div className={styles.cardActions}>
                  <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                    <button
                      type="button"
                      id={`case-detail-${item.id}`}
                      className={styles.detailBtn}
                      onClick={() => setSelectedCase(item)}
                    >
                      <Eye size={15} />
                      Breakdown
                    </button>
                    {item.liveUrl && (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.detailBtn}
                      >
                        <ExternalLink size={14} />
                        Visit Site
                      </a>
                    )}
                  </div>
                  <button
                    type="button"
                    id={`case-similar-${item.id}`}
                    className={styles.similarBtn}
                    onClick={() => onSelectSimilar(item.queryPreset.services)}
                  >
                    Build Similar →
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedCase && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          onClick={() => setSelectedCase(null)}
        >
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <div>
                <span className={styles.catTag}>{selectedCase.category}</span>
                <h3
                  id="case-modal-title"
                  className={styles.cardTitle}
                  style={{ marginTop: "0.4rem" }}
                >
                  {selectedCase.title}
                </h3>
              </div>
              <button
                type="button"
                id="case-modal-close"
                className={styles.modalClose}
                aria-label="Close case study"
                onClick={() => setSelectedCase(null)}
              >
                <X size={18} />
              </button>
            </div>

            <div className={styles.modalBody}>
              <img
                src={assetPath(selectedCase.image)}
                alt={selectedCase.imageAlt}
                className={styles.modalImage}
              />

              <div className={styles.modalBlock}>
                <h4>The Challenge</h4>
                <p>{selectedCase.challenge}</p>
              </div>

              <div className={styles.modalBlock}>
                <h4>Architecture &amp; Solution</h4>
                <p>{selectedCase.solution}</p>
              </div>

              <div className={styles.metricsRow}>
                {selectedCase.impactMetrics.map((m) => (
                  <div key={m.label}>
                    <span className={styles.metricVal}>{m.value}</span>
                    <span className={styles.metricLabel}>{m.label}</span>
                  </div>
                ))}
              </div>

              <div className={styles.stackRow}>
                {selectedCase.stack.map((tech) => (
                  <span key={tech} className={styles.stackPill}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className={styles.modalFooter}>
              {selectedCase.liveUrl && (
                <a
                  href={selectedCase.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btnSecondary"
                >
                  <ExternalLink size={15} />
                  Visit Live Site
                </a>
              )}
              <button
                type="button"
                className="btnSecondary"
                onClick={() => setSelectedCase(null)}
              >
                Close
              </button>
              <button
                type="button"
                className="btnPrimary"
                onClick={() => {
                  const services = selectedCase.queryPreset.services;
                  setSelectedCase(null);
                  onSelectSimilar(services);
                }}
              >
                Request Similar Build
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
