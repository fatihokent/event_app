const API_BASE = (import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api").replace(/\/$/, "");
const TOKEN_KEY = "eventapp_admin_token";

function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

function authHeaders(extra = {}) {
  const token = getToken();
  return {
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...extra,
  };
}

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    let message = "Une erreur API est survenue.";
    try {
      const data = await response.json();
      message = data?.message || message;
    } catch {
      // Ignore JSON parse error and keep default message.
    }
    throw new Error(message);
  }

  return response.json();
}

export const api = {
  login: (payload) =>
    request("/auth/login", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  logout: () =>
    request("/auth/logout", {
      method: "POST",
      headers: authHeaders(),
    }),
  me: () =>
    request("/auth/me", {
      headers: authHeaders(),
    }),
  setToken: (token) => localStorage.setItem(TOKEN_KEY, token),
  clearToken: () => localStorage.removeItem(TOKEN_KEY),
  getToken,
  getServices: () => request("/services"),
  getEvents: () => request("/events"),
  getGallery: () => request("/gallery"),
  createQuote: (payload) =>
    request("/quotes", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  adminCreateEvent: (payload) =>
    request("/events", {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify(payload),
    }),
  adminUpdateEvent: (id, payload) =>
    request(`/events/${id}`, {
      method: "PUT",
      headers: authHeaders(),
      body: JSON.stringify(payload),
    }),
  adminDeleteEvent: (id) =>
    request(`/events/${id}`, {
      method: "DELETE",
      headers: authHeaders(),
    }),
  adminCreateService: (payload) =>
    request("/services", {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify(payload),
    }),
  adminUpdateService: (id, payload) =>
    request(`/services/${id}`, {
      method: "PUT",
      headers: authHeaders(),
      body: JSON.stringify(payload),
    }),
  adminDeleteService: (id) =>
    request(`/services/${id}`, {
      method: "DELETE",
      headers: authHeaders(),
    }),
  adminGetQuotes: () =>
    request("/quotes", {
      headers: authHeaders(),
    }),
  adminUpdateQuoteStatus: (id, status) =>
    request(`/quotes/${id}/status`, {
      method: "PUT",
      headers: authHeaders(),
      body: JSON.stringify({ status }),
    }),
  adminDeleteQuote: (id) =>
    request(`/quotes/${id}`, {
      method: "DELETE",
      headers: authHeaders(),
    }),
};

