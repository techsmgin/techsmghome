import { Code2, Compass, PenTool, Rocket } from "lucide-react";
import { processPhases } from "@/data/servicesData";
import styles from "./ProcessSection.module.css";

const tileStyles = [
  styles.tileLavender,
  styles.tileMint,
  styles.tileSky,
  styles.tileSage,
];

const tileIcons = [Compass, PenTool, Code2, Rocket];

export function ProcessSection() {
  return (
    <section id="process" className="section sectionSubtle">
      <div className="container">
        <div className="sectionHeaderCenter">
          <div className="eyebrow">02 · End-to-End Delivery</div>
          <h2 className="sectionTitle">
            From initial audit to{" "}
            <span className="sectionTitleStrong">
              live product &amp; organic growth.
            </span>
          </h2>
          <p className="sectionLead">
            A predictable, transparent workflow so business owners and product
            leads always know what is being built, why it matters, and when it
            ships.
          </p>
        </div>

        <div className={styles.grid}>
          {processPhases.map((phase, idx) => {
            const Icon = tileIcons[idx % tileIcons.length];
            const tileClass = tileStyles[idx % tileStyles.length];
            return (
              <article key={phase.step} className={styles.stepCard}>
                <div className={`${styles.iconTile} ${tileClass}`}>
                  <Icon size={34} strokeWidth={1.6} />
                </div>
                <div>
                  <div className={styles.stepNum}>PHASE {phase.step}</div>
                  <h3 className={styles.stepTitle}>{phase.title}</h3>
                  <p className={styles.stepSummary}>{phase.summary}</p>
                  <div className={styles.outputPill}>Output: {phase.output}</div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
