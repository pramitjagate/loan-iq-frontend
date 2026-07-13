const BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';
const token = () => localStorage.getItem('loaniq_token');
async function req(path, opts = {}) {
  const t = token();
  const res = await fetch(BASE + path, {
    ...opts,
    headers: { 'Content-Type': 'application/json', ...(t ? { Authorization: 'Bearer ' + t } : {}), ...opts.headers },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}
export const authAPI = {
  login: (email, password) => req('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  me: () => req('/auth/me'),
};
export const applicationsAPI = {
  submit: form => req('/applications', { method: 'POST', body: JSON.stringify(form) }),
  mine: () => req('/applications/mine'),
  all: (filters = {}) => { const p = new URLSearchParams(filters).toString(); return req('/applications' + (p ? '?' + p : '')); },
  updateStatus: (id, status, notes) => req('/applications/' + id + '/status', { method: 'PATCH', body: JSON.stringify({ status, notes }) }),
};
export const analyticsAPI = { summary: () => req('/analytics') };
