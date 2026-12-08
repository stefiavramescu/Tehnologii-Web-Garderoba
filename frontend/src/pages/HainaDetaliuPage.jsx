import { Link, useNavigate, useParams } from "react-router-dom";
import styles from "./HainaDetaliuPage.module.css";

export default function HainaDetaliuPage({ articole = [], onToggle, onDelete }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const haina = articole.find((item) => String(item.id) === String(id));

  if (!haina) {
    return (
      <div className={styles.wrapper}>
        <Link to="/" className={styles.backLink}>
          ← Înapoi la listă
        </Link>
        <div className={styles.dossier}>
          <span className={styles.codeBadge}>FIȘĂ INDISPONIBILĂ</span>
          <h1 className={styles.title}>Piesa nu a fost găsită</h1>
          <p className={styles.specLabel}>
            Articolul cu ID-ul #{id} nu există în garderoba curentă.
          </p>
        </div>
      </div>
    );
  }

  const titlu = haina.titlu ?? haina.denumire ?? "Articol fără titlu";
  const isDone = Boolean(haina.gata ?? haina.stare);

  async function handleDeleteClick() {
    if (onDelete) {
      await onDelete(haina.id);
    }
    navigate("/");
  }

  return (
    <div className={styles.wrapper}>
      <Link to="/" className={styles.backLink}>
        ← Înapoi la listă
      </Link>

      <article className={styles.dossier} data-testid="detail-card">
        <div className={styles.topMeta}>
          <span className={styles.codeBadge}>GARMENT DOSSIER · ATELIER</span>
          <span className={styles.idPill}>ID #{haina.id}</span>
        </div>

        <h1 className={styles.title} data-testid="detail-title">
          {titlu}
        </h1>

        <div className={styles.specsGrid}>
          <div className={styles.specItem}>
            <span className={styles.specLabel}>Categorie</span>
            <span className={styles.specValue}>{haina.categorie || "—"}</span>
          </div>

          <div className={styles.specItem}>
            <span className={styles.specLabel}>Sezon</span>
            <span className={styles.specValue}>{haina.sezon || "All Seasons"}</span>
          </div>

          <div className={styles.specItem}>
            <span className={styles.specLabel}>Stare</span>
            <span className={styles.specValue}>
              {isDone ? "✨ Spălat" : "⏳ De spălat"}
            </span>
          </div>

          <div className={styles.specItem}>
            <span className={styles.specLabel}>Cod piesă</span>
            <span className={styles.specValue}>#{haina.id}</span>
          </div>
        </div>

        <div className={styles.actionsRow}>
          {onToggle && (
            <button
              type="button"
              onClick={() => onToggle(haina.id)}
              className={styles.primaryAction}
            >
              {isDone ? "Marchează ca De spălat" : "Marchează ca Spălat"}
            </button>
          )}

          {onDelete && (
            <button
              type="button"
              onClick={handleDeleteClick}
              className={styles.dangerAction}
            >
              ✕ Șterge piesa
            </button>
          )}
        </div>
      </article>
    </div>
  );
}