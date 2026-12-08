import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import styles from "./Layout.module.css";

export default function Layout({ children, tema, onToggleTema, totalCount, activeCount }) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(progress);
      setScrolled(scrollTop > 12);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={styles.shell}>
      <div
        className={styles.scrollBar}
        style={{ transform: `scaleX(${scrollProgress / 100})` }}
        aria-hidden="true"
      />

      <header className={`${styles.navbar} ${scrolled ? styles.navbarScrolled : ""}`}>
        <div className={styles.navInner}>
          <NavLink to="/" className={styles.brand}>
            <span className={styles.hangerIcon} aria-hidden="true">
              🧥
            </span>
            <span className={styles.brandText}>
              <strong>Wardrobe</strong>
              <span>Atelier</span>
            </span>
          </NavLink>

          <nav className={styles.navLinks} aria-label="Navigație principală">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.navLinkActive : ""}`
              }
            >
              <span>Garderobă</span>
              <span className={styles.pillBadge}>{totalCount ?? 0}</span>
            </NavLink>

            <NavLink
              to="/despre"
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.navLinkActive : ""}`
              }
            >
              <span>Despre</span>
            </NavLink>
          </nav>

          <div className={styles.navActions}>
            {typeof activeCount === "number" && (
              <span className={styles.statusChip} title="Articole active / de spălat">
                <span className={styles.pulseDot} />
                {activeCount} active
              </span>
            )}

            <button
              type="button"
              className={styles.themeBtn}
              onClick={onToggleTema}
              aria-label="Schimbă tema"
            >
              <span className={styles.themeIcon}>
                {tema === "dark" ? "☀️" : "🌙"}
              </span>
              <span>{tema === "dark" ? "Light" : "Dark"}</span>
            </button>
          </div>
        </div>
      </header>

      <main className={styles.main}>{children}</main>

      <footer className={styles.footer}>
        <p>Wardrobe Manager · Organizare inteligentă pe sezoane și categorii</p>
      </footer>
    </div>
  );
}