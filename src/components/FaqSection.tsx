"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqItems } from "@/data/faqData";
import styles from "./FaqSection.module.css";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section sectionSlate">
      <div className="container">
        <div className="sectionHeaderCenter">
          <div className="eyebrow">05 · Common Questions</div>
          <h2 className="sectionTitle">
            Clarity on process,{" "}
            <span className="sectionTitleStrong">ownership &amp; SEO.</span>
          </h2>
          <p className="sectionLead">
            Everything you need to know before starting a digital build or
            freelance engineering engagement with TechSMG.
          </p>
        </div>

        <div className={styles.list}>
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`${styles.item} ${isOpen ? styles.itemOpen : ""}`}
              >
                <button
                  type="button"
                  id={`faq-toggle-${idx}`}
                  className={styles.trigger}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${idx}`}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    size={18}
                    className={`${styles.chevron} ${
                      isOpen ? styles.chevronOpen : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div id={`faq-panel-${idx}`} className={styles.panel}>
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
