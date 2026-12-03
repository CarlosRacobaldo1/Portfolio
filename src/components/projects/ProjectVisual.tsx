import styles from "./ProjectVisual.module.css";
import { Database } from "lucide-react";
import type { ProjectVisualType } from "../../types/portfolio";
export function ProjectVisual({ type }: { type: ProjectVisualType }) {
  return (
    <div
      className={`relative h-65 overflow-hidden transition-[scale] duration-400 group-hover:scale-[1.025] max-[761px]:h-61.25 ${styles[type]}`}
      aria-hidden="true"
    >
      {type === "movies" ? (
        <div className={styles.movieUi}>
          <div className={styles.miniNav}>CINEMA</div>
          <div className={styles.posters}>
            <span />
            <span />
            <span />
          </div>
          <div className={styles.miniLine} />
        </div>
      ) : type === "space" ? (
        <>
          <div className={styles.starfield} />
          <span className={styles.spaceTitle}>
            SPACE
            <br />
            <b>DEFENDER</b>
          </span>
          <span className={styles.spaceship}>▲</span>
        </>
      ) : type === "database" ? (
        <div className={styles.dbArt}>
          <span>Spring Boot</span>
          <div className={styles.dbConnector} />
          <Database size={70} strokeWidth={1} />
          <span>MongoDB</span>
        </div>
      ) : (
        <div className={styles.platformArt}>
          <span className={styles.pixelCloud} />
          <span className={styles.pixelPlayer} />
          <span className={`${styles.platformBlock} ${styles.blockOne}`} />
          <span className={`${styles.platformBlock} ${styles.blockTwo}`} />
          <span className={`${styles.platformBlock} ${styles.blockThree}`} />
        </div>
      )}
    </div>
  );
}
