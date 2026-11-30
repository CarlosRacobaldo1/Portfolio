import { Database } from "lucide-react";
import type { ProjectVisualType } from "../../types/portfolio";
export function ProjectVisual({ type }: { type: ProjectVisualType }) {
  return (
    <div className={`project-visual ${type}`} aria-hidden="true">
      {type === "movies" ? (
        <div className="movie-ui">
          <div className="mini-nav">CINEMA</div>
          <div className="posters">
            <span />
            <span />
            <span />
          </div>
          <div className="mini-line" />
        </div>
      ) : type === "space" ? (
        <>
          <div className="starfield" />
          <span className="space-title">
            SPACE
            <br />
            <b>DEFENDER</b>
          </span>
          <span className="spaceship">▲</span>
        </>
      ) : type === "database" ? (
        <div className="db-art">
          <span>Spring Boot</span>
          <div className="db-connector" />
          <Database size={70} strokeWidth={1} />
          <span>MongoDB</span>
        </div>
      ) : (
        <div className="platform-art">
          <span className="pixel-cloud" />
          <span className="pixel-player" />
          <span className="platform-block block-one" />
          <span className="platform-block block-two" />
          <span className="platform-block block-three" />
        </div>
      )}
    </div>
  );
}
