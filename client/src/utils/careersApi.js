const API_BASE = import.meta.env.VITE_API_BASE_URL || "";
const TOKEN_KEY = "tycia_hr_token";

export function getHrToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setHrToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearHrToken() {
  localStorage.removeItem(TOKEN_KEY);
}

async function request(path, options = {}) {
  const token = getHrToken();
  const headers = { ...(options.headers || {}) };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  if (!(options.body instanceof FormData) && !headers["Content-Type"]) {
    headers["Content-Type"] = "application/json";
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new Error(data.message || "Request failed");
    error.status = res.status;
    throw error;
  }
  return data;
}

export function resolveImageUrl(url) {
  if (!url) return "";
  if (url.startsWith("http://") || url.startsWith("https://") || url.startsWith("data:")) {
    return url;
  }
  return `${API_BASE}${url}`;
}

export function loginHr(email, password) {
  return request("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export function getCurrentHr() {
  return request("/api/auth/me");
}

export function getJobOptions() {
  return request("/api/jobs/options");
}

export function getPublicJobs(params = {}) {
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v) qs.set(k, v);
  });
  const suffix = qs.toString() ? `?${qs.toString()}` : "";
  return request(`/api/jobs${suffix}`);
}

export function getHrJobs(status) {
  const suffix = status ? `?status=${encodeURIComponent(status)}` : "";
  return request(`/api/jobs/hr/all${suffix}`);
}

export function createJob(payload) {
  return request("/api/jobs", {
    method: "POST",
    body: payload instanceof FormData ? payload : JSON.stringify(payload),
  });
}

export function updateJob(id, payload) {
  return request(`/api/jobs/${id}`, {
    method: "PUT",
    body: payload instanceof FormData ? payload : JSON.stringify(payload),
  });
}

export function archiveJob(id) {
  return request(`/api/jobs/${id}/archive`, { method: "PATCH" });
}

export function restoreJob(id, durationDays = 30) {
  return request(`/api/jobs/${id}/restore`, {
    method: "PATCH",
    body: JSON.stringify({ durationDays }),
  });
}

export function deleteJob(id) {
  return request(`/api/jobs/${id}`, { method: "DELETE" });
}
