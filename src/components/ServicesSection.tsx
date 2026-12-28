import {
  ArrowRight,
  CheckCircle2,
  Globe,
  Layers,
  Smartphone,
  TrendingUp,
} from "lucide-react";
import { servicePillars, type ServiceQueryKey } from "@/data/servicesData";
import styles from "./ServicesSection.module.css";

interface ServicesSectionProps {
  onScopeService: (service: ServiceQueryKey) => void;
}

const iconMap = {
  smartphone: Smartphone,
  globe: Globe,
  trendingUp: TrendingUp,
  layers: Layers,
};

export function ServicesSection({ onScopeService }: ServicesSectionProps) {
  return (
    <section id="services" className="section sectionDark">
      <div className="container">
        <div className="sectionHeaderCenter">
          <div className="eyebrow">01 · What We Build</div>
          <h2 className="sectionTitle">
            End-to-end digital capabilities{" "}
            <span className="sectionTitleStrong">for modern businesses.</span>
          </h2>
          <p className="sectionLead">
            Whether you are launching a new digital product from scratch or
            upgrading an established business&apos;s online presence, every
            engagement connects engineering with measurable business growth.
          </p>
        </div>

        <div className={styles.grid}>
          {servicePillars.map((service) => {
            const Icon = iconMap[service.iconName];
            return (
              <article key={service.id} className={styles.card}>
                <div>
                  <div className={styles.cardHeader}>
                    <div className={styles.cardIdentity}>
                      <div className={styles.iconBox}>
                        <Icon size={26} />
                      </div>
                      <div>
                        <h3 className={styles.cardTitle}>{service.title}</h3>
                        <div className={styles.cardSubtitle}>
                          {service.subtitle}
                        </div>
                      </div>
                    </div>
                    <span className={styles.indexTag}>/{service.index}</span>
                  </div>

                  <hr className={styles.divider} />

                  <p className={styles.cardDesc}>{service.description}</p>

                  <ul className={styles.deliverables}>
                    {service.deliverables.map((item) => (
                      <li key={item} className={styles.deliverableItem}>
                        <CheckCircle2 size={16} className={styles.checkIcon} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={styles.cardFooter}>
                  <span className={styles.idealFor}>
                    <strong>Ideal for:</strong> {service.idealFor}
                  </span>
                  <button
                    type="button"
                    id={`scope-service-${service.id}`}
                    className={styles.scopeBtn}
                    onClick={() => onScopeService(service.queryKey)}
                  >
                    Scope this service
                    <ArrowRight size={15} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className={styles.sectionCtaRow}>
          <a href="#query" className="btnPrimary">
            Discuss Custom Scope
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
