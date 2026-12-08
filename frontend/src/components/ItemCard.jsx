import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import styles from "./ItemCard.module.css";

function getSeasonMeta(sezon = "") {
  const key = sezon.toLowerCase();
  if (key.includes("var") || key.includes("summ")) {
    return { cls: styles.seasonSummer, icon: "☀", label: sezon };
  }
  if (key.includes("iarn") || key.includes("wint")) {
    return { cls: styles.seasonWinter, icon: "❄", label: sezon };
  }
  return { cls: styles.seasonAll, icon: "✦", label: sezon || "All Seasons" };
}

export default function ItemCard({ task, item, onToggle, onDelete }) {
  const entry = task ?? item;
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ mx: 50, my: 50 });

  if (!entry) return null;

  const title = entry.titlu ?? entry.denumire ?? "Articol";
  const isDone = Boolean(entry.gata ?? entry.stare);
  const season = getSeasonMeta(entry.sezon);
  const categorie = entry.categorie;

  function handleMouseMove(e) {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setCoords({
      mx: Math.round(((e.clientX - rect.left) / rect.width) * 100),
      my: Math.round(((e.clientY - rect.top) / rect.height) * 100),
    });
  }

  return (
    <li
      ref={cardRef}
      data-testid="item"
      data-id={entry.id}
      onMouseMove={handleMouseMove}
      style={{ "--mx": `${coords.mx}%`, "--my": `${coords.my}%` }}
      className={`${styles.hangTag} ${season.cls} ${isDone ? styles.done : ""}`}
    >
      <div className={styles.cord} aria-hidden="true" />
      <div className={styles.eyelet} aria-hidden="true" />
      <div className={styles.glow} aria-hidden="true" />

      <div className={styles.tagHeader}>
        <span className={styles.serial}>NO. {String(entry.id).padStart(2, "0")}</span>
        <span className={styles.seasonPill}>
          <span>{season.icon}</span>
          <span>{season.label}</span>
        </span>
      </div>

      <div className={styles.tagBody}>
        <Link to={`/haine/${entry.id}`} className={styles.titleLink}>
          <h3 className={styles.title} data-testid="item-title">
            {title}
          </h3>
        </Link>

        <div className={styles.metaRow}>
          {categorie && <span className={styles.categoryChip}>{categorie}</span>}
          <span className={`${styles.careStatus} ${isDone ? styles.careClean : styles.carePending}`}>
            {isDone ? "✨ Pregătit de purtat" : "⏳ Necesită spălare"}
          </span>
        </div>
      </div>

      <div className={styles.perforation} aria-hidden="true" />

      <div className={styles.tagFooter}>
        <label className={styles.toggleControl}>
          <input
            type="checkbox"
            checked={isDone}
            onChange={() => onToggle(entry.id)}
            data-testid="item-toggle"
            className={styles.hiddenCheck}
          />
          <span className={styles.checkBox}>{isDone ? "✓" : ""}</span>
          <span className={styles.checkLabel}>{isDone ? "Spălat" : "Marchează spălat"}</span>
        </label>

        <div className={styles.footerActions}>
          <Link to={`/haine/${entry.id}`} className={styles.inspectLink}>
            Fișă →
          </Link>
          <button
            type="button"
            onClick={() => onDelete(entry.id)}
            aria-label={`Șterge ${title}`}
            data-testid="item-delete"
            className={styles.removeBtn}
          >
            ✕ Șterge
          </button>
        </div>
      </div>
    </li>
  );
}