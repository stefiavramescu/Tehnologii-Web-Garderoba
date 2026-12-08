import { Router } from "express";
import { parseId, valideazaHaina } from "../validation.js";

const router = Router();

// Etapa 9: datele stau în memorie și se pierd la repornire (Etapa 10 le mută în MariaDB)
let haine = [
  { id: 1, titlu: "Camasa alba", gata: false, sezon: "Summer", categorie: "camasa" },
  { id: 2, titlu: "Geaca de iarna", gata: true, sezon: "Winter", categorie: "geaca" },
  { id: 3, titlu: "Pantaloni sport", gata: false, sezon: "All Seasons", categorie: "pantaloni" },
];
let nextId = 4;

// Validează :id și găsește elementul, sau răspunde cu 400 / 404
function gasesteIndex(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Id invalid" });
    return -1;
  }
  const index = haine.findIndex((h) => h.id === id);
  if (index === -1) {
    res.status(404).json({ error: "Haina nu există" });
  }
  return index;
}

// GET /haine
router.get("/", (req, res) => {
  res.json(haine);
});

// GET /haine/:id
router.get("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;
  res.json(haine[index]);
});

// POST /haine
router.post("/", (req, res) => {
  const { erori, date } = valideazaHaina(req.body ?? {});
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  const haina = { id: nextId++, ...date };
  haine.push(haina);
  res.status(201).json(haina);
});

// PATCH /haine/:id (modificare parțială)
router.patch("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;
  const { erori, date } = valideazaHaina(req.body ?? {}, { partial: true });
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  haine[index] = { ...haine[index], ...date };
  res.json(haine[index]);
});

// DELETE /haine/:id
router.delete("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;
  haine.splice(index, 1);
  res.status(204).end();
});

export default router;
