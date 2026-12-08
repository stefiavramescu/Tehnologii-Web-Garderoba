// Valorile fixe și etichetele lor, într-un singur loc.
export const SEZOANE = [
  { value: "Winter", label: "Winter" },
  { value: "Summer", label: "Summer" },
  { value: "All Seasons", label: "All Seasons" },
];

export const CATEGORII = [
  { value: "camasa", label: "Cămașă" },
  { value: "pantaloni", label: "Pantaloni" },
  { value: "geaca", label: "Geacă" },
  { value: "tricou", label: "Tricou" },
  { value: "altele", label: "Altele" },
];

export const ETICHETE_CATEGORIE = Object.fromEntries(
  CATEGORII.map((c) => [c.value, c.label])
);
