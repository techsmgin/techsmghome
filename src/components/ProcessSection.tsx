import { processPhases } from "@/data/servicesData";
import styles from "./ProcessSection.module.css";

export function ProcessSection() {
  return (
    <section id="process" className="section">
      <div className="container">
        <div className="eyebrow">02 · End-to-End Delivery</div>
        <h2 className="sectionTitle">
          From initial audit to live product &amp; organic growth.
        </h2>
        <p className="sectionLead">
          A predictable, transparent workflow so business owners and product
          leads always know what is being built, why it matters, and when it
          ships.
        </p>

        <div className={styles.grid}>
          {processPhases.map((phase) => (
            <article key={phase.step} className={styles.stepCard}>
              <div>
                <div className={styles.stepNum}>PHASE {phase.step}</div>
                <h3 className={styles.stepTitle}>{phase.title}</h3>
                <p className={styles.stepSummary}>{phase.summary}</p>
              </div>
              <div className={styles.outputPill}>Output: {phase.output}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
