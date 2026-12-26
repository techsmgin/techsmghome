import { ArrowRight, Check, ExternalLink, Shield } from "lucide-react";
import {
  engagementModels,
  engineeringPrinciples,
  freelanceStack,
} from "@/data/freelanceData";
import { siteConfig } from "@/data/siteConfig";
import styles from "./FreelancingSection.module.css";

interface FreelancingSectionProps {
  onRequestCustomQuote: (engagementName: string) => void;
}

export function FreelancingSection({
  onRequestCustomQuote,
}: FreelancingSectionProps) {
  return (
    <section id="freelancing" className="section">
      <div className="container">
        <div className="eyebrow">04 · Software Freelancing</div>
        <h2 className="sectionTitle">
          Direct senior software engineering,{" "}
          <span className="serifAccent">zero agency overhead.</span>
        </h2>
        <p className="sectionLead" style={{ marginBottom: "2.75rem" }}>
          Need a dedicated engineer to ship an MVP, rescue a slow codebase, or
          augment your product team? Partner directly with TechSMG Engineering on
          custom-quoted milestones or retainers.
        </p>

        <div className={styles.layout}>
          <div>
            <div className={styles.profileCard}>
              <div className={styles.availability}>
                <span className={styles.statusDot} aria-hidden="true" />
                <span>{siteConfig.freelancer.availability}</span>
              </div>

              <div>
                <h3 className={styles.roleTitle}>
                  {siteConfig.freelancer.role}
                </h3>
                <p className={styles.roleBio}>
                  {siteConfig.freelancer.experienceSummary}
                </p>
              </div>

              <div className={styles.engineersList}>
                {siteConfig.leadEngineers.map((eng) => (
                  <div key={eng.name} className={styles.engineerItem}>
                    <div className={styles.engineerAvatar} aria-hidden="true">
                      {eng.initials}
                    </div>
                    <div>
                      <span className={styles.engineerName}>{eng.name}</span>
                      <span className={styles.engineerFocus}>
                        {eng.title} · {eng.focus}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.principlesList}>
                {engineeringPrinciples.map((p) => (
                  <div key={p.title} className={styles.principleItem}>
                    <Shield size={17} className={styles.principleIcon} />
                    <div>
                      <span className={styles.principleTitle}>{p.title}</span>
                      <span className={styles.principleDetail}>{p.detail}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.proofLinks}>
                <a
                  href={siteConfig.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btnSecondary"
                >
                  GitHub Profile
                  <ExternalLink size={15} />
                </a>
                <a
                  href={siteConfig.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btnSecondary"
                >
                  LinkedIn
                  <ExternalLink size={15} />
                </a>
              </div>
            </div>

            <div className={styles.stackSection}>
              <h4 className={styles.stackTitle}>Core Engineering Stack</h4>
              <div className={styles.stackGrid}>
                {freelanceStack.map((group) => (
                  <div key={group.category} className={styles.stackGroup}>
                    <h5 className={styles.stackGroupName}>{group.category}</h5>
                    <div className={styles.stackTags}>
                      {group.items.map((item) => (
                        <span key={item} className={styles.stackTag}>
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.modelsGrid}>
            {engagementModels.map((model) => (
              <article key={model.id} className={styles.modelCard}>
                <div>
                  <span className={styles.modelTag}>{model.tag}</span>
                  <h3 className={styles.modelName}>{model.name}</h3>
                  <p className={styles.modelSummary}>{model.summary}</p>
                  <ul className={styles.modelHighlights}>
                    {model.highlights.map((h) => (
                      <li key={h} className={styles.modelHighlightItem}>
                        <Check size={15} className={styles.principleIcon} />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={styles.modelFooter}>
                  <span className={styles.bestFor}>
                    <strong>Best for:</strong> {model.bestFor}
                  </span>
                  <button
                    type="button"
                    id={`quote-btn-${model.id}`}
                    className={`btnPrimary ${styles.quoteBtn}`}
                    onClick={() => onRequestCustomQuote(model.name)}
                  >
                    Request Custom Quote
                    <ArrowRight size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
