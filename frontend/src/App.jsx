import { useEffect, useMemo, useState } from "react";
import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import HainePage from "./pages/HainePage.jsx";
import HainaDetaliuPage from "./pages/HainaDetaliuPage.jsx";
import DesprePage from "./pages/DesprePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import { createHaina, deleteHaina, fetchHaine, updateHaina } from "./api.js";

export default function App() {
  const [articole, setArticole] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tema, setTema] = useState(() => {
    const saved = document.documentElement.dataset.theme;
    return saved === "dark" ? "dark" : "light";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = tema;
  }, [tema]);

  useEffect(() => {
    let ignore = false;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchHaine();
        if (!ignore) {
          setArticole(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || "Nu s-au putut încărca articolele.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }
    load();
    return () => {
      ignore = true;
    };
  }, []);

  async function handleAdd(nouArticol) {
    const creat = await createHaina(nouArticol);
    setArticole((prev) => [...prev, creat]);
  }

  async function handleToggle(id) {
    const item = articole.find((t) => t.id === id);
    if (!item) return;
    try {
      const curent = Boolean(item.gata ?? item.stare);
      const actualizat = await updateHaina(id, { gata: !curent });
      setArticole((prev) => prev.map((t) => (t.id === id ? actualizat : t)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteHaina(id);
      setArticole((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  function handleToggleTema() {
    setTema((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      return next;
    });
  }

  const activeCount = useMemo(
    () => articole.filter((t) => !(t.gata ?? t.stare)).length,
    [articole]
  );

  return (
    <Layout
      tema={tema}
      onToggleTema={handleToggleTema}
      totalCount={articole.length}
      activeCount={activeCount}
    >
      <Routes>
        <Route
          path="/"
          element={
            <HainePage
              articole={articole}
              loading={loading}
              error={error}
              onAdd={handleAdd}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          }
        />
        <Route
          path="/haine/:id"
          element={
            <HainaDetaliuPage
              articole={articole}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          }
        />
        <Route path="/despre" element={<DesprePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}