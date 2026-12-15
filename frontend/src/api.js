const BASE = import.meta.env.VITE_API_URL || "http://localhost:8080";

async function request(path, options = {}) {
  const res = await fetch(`${BASE}/api${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (res.status === 204) return null;

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const err = new Error(data?.message || "Request failed");
    err.fieldErrors = data?.errors || {};
    throw err;
  }
  return data;
}

export const getMeta = () => request("/meta");

export const getPatients = (filters) => {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value) params.append(key, value);
  });
  return request(`/patients?${params}`);
};

export const createPatient = (body) =>
  request("/patients", { method: "POST", body: JSON.stringify(body) });

export const updatePatient = (id, body) =>
  request(`/patients/${id}`, { method: "PUT", body: JSON.stringify(body) });

export const deletePatient = (id) =>
  request(`/patients/${id}`, { method: "DELETE" });

export const dischargePatient = (id) =>
  request(`/patients/${id}/discharge`, { method: "PATCH" });