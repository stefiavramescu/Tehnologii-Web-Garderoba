import { useMemo, useState } from "react";
import ItemForm from "../components/ItemForm.jsx";
import ItemList from "../components/ItemList.jsx";
import styles from "./HainePage.module.css";

const FILTRE = [
  { id: "ALL", label: "Toată colecția" },
  { id: "Winter", label: "❄ Winter" },
  { id: "Summer", label: "☀ Summer" },
  { id: "All Seasons", label: "✦ All Seasons" },
];

export default function HainePage({
  articole = [],
  loading = false,
  error = null,
  onAdd,
  onToggle,
  onDelete,
}) {
  const [filtruSezon, setFiltruSezon] = useState("ALL");
  const [tinutaSezon, setTinutaSezon] = useState("Winter");
  const [pieseTinuta, setPieseTinuta] = useState([]);

  const active = useMemo(
    () => articole.filter((t) => !(t.gata ?? t.stare)).length,
    [articole]
  );

  const filtrate = useMemo(() => {
    if (filtruSezon === "ALL") return articole;
    return articole.filter(
      (t) => (t.sezon ?? "").toLowerCase() === filtruSezon.toLowerCase()
    );
  }, [articole, filtruSezon]);

  function handleGenereazaTinuta() {
    const potrivite = articole.filter((item) => {
      const sez = (item.sezon ?? "").toLowerCase();
      return (
        sez === tinutaSezon.toLowerCase() || sez.includes("all") || sez.includes("toate")
      );
    });
    const sursa = potrivite.length > 0 ? potrivite : articole;
    const amestecat = [...sursa].sort(() => Math.random() - 0.5);
    setPieseTinuta(amestecat.slice(0, 3).map((x) => x.id));
  }

  const articoleCuMarcaTinuta = useMemo(
    () =>
      filtrate.map((item) => ({
        ...item,
        _inTinuta: pieseTinuta.includes(item.id),
      })),
    [filtrate, pieseTinuta]
  );

  const selectatePentruTinuta = useMemo(
    () => articole.filter((item) => pieseTinuta.includes(item.id)),
    [articole, pieseTinuta]
  );

  return (
    <div className={styles.wrapper}>
      <section className={styles.editorialBanner}>
        <div>
          <span className={styles.kicker}>COLECȚIE PERSONALĂ · CAPSULE WARDROBE</span>
          <h1 className={styles.heroTitle}>Your Closet Collection</h1>
          <p className={styles.heroSub}>
            Curatoriază piesele vestimentare pe sezoane, compune ținute rapide și urmărește starea de îngrijire.
          </p>
        </div>

        <div className={styles.statsCluster}>
          <div className={styles.statBox}>
            <span className={styles.statNumber}>{articole.length}</span>
            <span className={styles.statLabel}>Piese totale</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.statBox}>
            <span className={styles.statNumber}>{active}</span>
            <span className={styles.statLabel}>De spălat</span>
          </div>
        </div>
      </section>

      <section className={styles.outfitStudio} aria-label="Generator rapid de ținută">
        <div className={styles.outfitLeft}>
          <span className={styles.outfitBadge}>✦ OUTFIT STUDIO</span>
          <span className={styles.outfitText}>Compune o ținută pentru:</span>
          <select
            value={tinutaSezon}
            onChange={(e) => setTinutaSezon(e.target.value)}
            className={styles.outfitSelect}
            aria-label="Alege sezonul ținutei"
          >
            <option value="Winter">Winter</option>
            <option value="Summer">Summer</option>
            <option value="All Seasons">All Seasons</option>
          </select>
          <button
            type="button"
            onClick={handleGenereazaTinuta}
            className={styles.outfitBtn}
            disabled={articole.length === 0}
          >
            ✨ Generează ținută
          </button>
          {pieseTinuta.length > 0 && (
            <button
              type="button"
              onClick={() => setPieseTinuta([])}
              className={styles.outfitClear}
            >
              Resetează
            </button>
          )}
        </div>

        {selectatePentruTinuta.length > 0 && (
          <div className={styles.outfitPreview}>
            {selectatePentruTinuta.map((piesa) => (
              <span key={piesa.id} className={styles.outfitChip}>
                ✦ {piesa.titlu ?? piesa.denumire}
              </span>
            ))}
          </div>
        )}
      </section>

      <div className={styles.workspace}>
        <aside className={styles.sidebar}>
          <div className={styles.sidebarHead}>
            <span className={styles.kicker}>FIȘĂ NOUĂ</span>
            <h2>Adaugă piesă</h2>
          </div>
          <ItemForm onAdd={onAdd} />
        </aside>

        <section className={styles.railSection}>
          <div className={styles.railToolbar}>
            <h2>Șina colecției</h2>
            <div className={styles.filterPills} role="group" aria-label="Filtrează după sezon">
              {FILTRE.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFiltruSezon(f.id)}
                  className={`${styles.filterPill} ${
                    filtruSezon === f.id ? styles.filterPillActive : ""
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {loading && (
            <p className={styles.stateMsg} data-testid="loading">
              Se pregătește garderoba...
            </p>
          )}

          {error && (
            <p className={styles.errorBanner} data-testid="error">
              {error}
            </p>
          )}

          {!loading && (
            <ItemList
              articole={articoleCuMarcaTinuta}
              items={articoleCuMarcaTinuta}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          )}
        </section>
      </div>
    </div>
  );
}