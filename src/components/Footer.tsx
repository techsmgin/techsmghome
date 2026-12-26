import { siteConfig } from "@/data/siteConfig";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div>
            <h3 className={styles.brandTitle}>
              {siteConfig.brandName} · {siteConfig.domain}
            </h3>
            <p className={styles.brandDesc}>{siteConfig.tagline}</p>
            <div className={styles.location}>{siteConfig.location}</div>
          </div>

          <div>
            <h4 className={styles.colTitle}>Explore</h4>
            <ul className={styles.linkList}>
              <li>
                <a href="#services" className={styles.link}>
                  Digital Services
                </a>
              </li>
              <li>
                <a href="#process" className={styles.link}>
                  Delivery Process
                </a>
              </li>
              <li>
                <a href="#work" className={styles.link}>
                  Selected Work
                </a>
              </li>
              <li>
                <a href="#freelancing" className={styles.link}>
                  Software Freelancing
                </a>
              </li>
              <li>
                <a href="#query" className={styles.link}>
                  Start a Query
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className={styles.colTitle}>Direct Channels</h4>
            <ul className={styles.linkList}>
              <li>
                <a href={siteConfig.phoneHref} className={styles.link}>
                  Call {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  WhatsApp ({siteConfig.whatsappDisplay})
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className={styles.link}>
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  GitHub (@techsmgin)
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <span>
            © {new Date().getFullYear()} {siteConfig.legalName}. Built for{" "}
            {siteConfig.domain}.
          </span>
          <span>Static-First Next.js · Hosted on GitHub Pages</span>
        </div>
      </div>
    </footer>
  );
}
