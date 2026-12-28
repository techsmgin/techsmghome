import { ArrowRight, Code2, ShieldCheck } from "lucide-react";
import { assetPath } from "@/data/siteConfig";
import styles from "./HeroSection.module.css";

interface HeroSectionProps {
  onStartFreelanceQuery: () => void;
}

export function HeroSection({ onStartFreelanceQuery }: HeroSectionProps) {
  return (
    <section id="top" className={styles.hero}>
      <div className={styles.shaderBackdrop} aria-hidden="true" />
      <div className={styles.shaderGlow} aria-hidden="true" />

      <div className={`container ${styles.inner} ${styles.grid}`}>
        <div>
          <div className={styles.kicker}>
            <ShieldCheck size={15} className={styles.kickerIcon} />
            <span>techsmg.in · Digital Products &amp; Engineering Studio</span>
          </div>

          <h1 className={styles.headline}>
            Digital products &amp;{" "}
            <span className={styles.headlineAccent}>online growth</span> built
            end-to-end.
          </h1>

          <p className={styles.subheadline}>
            We design, engineer, and scale mobile apps, high-converting
            websites, and technical SEO systems for businesses—alongside direct
            senior software freelancing when you need dedicated engineering
            horsepower.
          </p>

          <div className={styles.ctaRow}>
            <a href="#query" id="hero-start-query" className="btnPrimary">
              Start Your Project Query
              <ArrowRight size={17} />
            </a>

            <a
              href="#freelancing"
              id="hero-freelancing-cta"
              className={styles.heroSecondaryBtn}
              onClick={onStartFreelanceQuery}
            >
              <Code2 size={17} />
              Software Freelancing
            </a>
          </div>

          <div className={styles.trustStrip}>
            <div className={styles.trustItem}>
              <span className={styles.trustTitle}>App &amp; Web Engineering</span>
              <span className={styles.trustSub}>
                Mobile apps, SaaS &amp; storefronts
              </span>
            </div>
            <div className={styles.trustItem}>
              <span className={styles.trustTitle}>SEO-First Architecture</span>
              <span className={styles.trustSub}>
                95+ Core Web Vitals &amp; schema
              </span>
            </div>
            <div className={styles.trustItem}>
              <span className={styles.trustTitle}>100% IP Ownership</span>
              <span className={styles.trustSub}>
                Direct GitHub &amp; cloud control
              </span>
            </div>
          </div>
        </div>

        <div className={styles.mediaFrame}>
          <img
            src={assetPath("/images/hero-studio-showcase.jpg")}
            alt="TechSMG digital product showcase displaying web analytics and mobile application interfaces"
            className={styles.heroImage}
            width={1200}
            height={900}
          />
          <div className={styles.mediaCaption}>
            <span>Apps · Websites · Technical SEO · Growth</span>
            <span className={styles.captionMono}>E2E DELIVERY</span>
          </div>
        </div>
      </div>
    </section>
  );
}
