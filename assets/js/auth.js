// ============================================================
// auth.js — shared auth utilities for HealthCamp frontend
// Include this in every page: <script src="assets/js/auth.js"></script>
// ============================================================

const API = 'https://health-camp-backend-llbq.onrender.com';

// ── Token helpers ──────────────────────────────────────────
function getToken() {
  return localStorage.getItem('token');
}

function getUser() {
  const u = localStorage.getItem('user');
  return u ? JSON.parse(u) : null;
}

function saveAuth(token, user) {
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
}

function clearAuth() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}

function isLoggedIn() {
  return !!getToken();
}

// ── Redirect helpers ───────────────────────────────────────
function requireLogin() {
  if (!isLoggedIn()) {
    window.location.href = 'login.html';
    return false;
  }
  return true;
}

function redirectIfLoggedIn() {
  if (isLoggedIn()) {
    window.location.href = 'dashboard.html';
  }
}

// ── Auth fetch (adds Bearer token automatically) ───────────
async function authFetch(url, options = {}) {
  const token = getToken();
  options.headers = options.headers || {};
  if (token) {
    options.headers['Authorization'] = `Bearer ${token}`;
  }
  options.headers['Content-Type'] = options.headers['Content-Type'] || 'application/json';
  return fetch(`${API}${url}`, options);
}

// ── Logout ─────────────────────────────────────────────────
function logout() {
  clearAuth();
  window.location.href = 'index.html';
}