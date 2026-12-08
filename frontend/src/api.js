export const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";
const RESOURCE = "/haine";

async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!res.ok) {
    // API-ul propriu răspunde cu { error: "..." }
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Eroare server: ${res.status}`);
  }

  return res.status === 204 ? null : res.json();
}

export function fetchHaine() {
  return request(RESOURCE);
}

export function fetchHaina(id) {
  return request(`${RESOURCE}/${id}`);
}

export function createHaina(haina) {
  return request(RESOURCE, {
    method: "POST",
    body: JSON.stringify(haina),
  });
}

export function updateHaina(id, changes) {
  return request(`${RESOURCE}/${id}`, {
    method: "PATCH",
    body: JSON.stringify(changes),
  });
}

export function deleteHaina(id) {
  return request(`${RESOURCE}/${id}`, {
    method: "DELETE",
  });
}

// Alias-uri pentru compatibilitate dacă vreun fișier mai folosește nume generice
export const fetchTasks = fetchHaine;
export const fetchTask = fetchHaina;
export const createTask = createHaina;
export const updateTask = updateHaina;
export const deleteTask = deleteHaina;

export const fetchItems = fetchHaine;
export const fetchItem = fetchHaina;
export const createItem = createHaina;
export const updateItem = updateHaina;
export const deleteItem = deleteHaina;