const configuredApiBase = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, "");
const API_BASE = configuredApiBase || (import.meta.env.DEV ? "http://localhost:5000/api" : "");

export function getToken() {
  return localStorage.getItem("licenseloop_token");
}

export async function apiRequest(path, options = {}) {
  if (!API_BASE) {
    throw new Error("Backend URL is not configured. Set VITE_API_URL to your deployed backend URL, including /api.");
  }

  const token = getToken();
  const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
  if (token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers,
    });
  } catch {
    throw new Error("Unable to reach the server. Please make sure the backend is running.");
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Request failed (${response.status}). Please try again.`);
  }
  return data;
}
