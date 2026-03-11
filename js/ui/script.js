// Global script for navigation and auth state

import { authManager } from '../core/authManager.js';

document.addEventListener('DOMContentLoaded', () => {
  updateAuthUI();
});

function updateAuthUI() {
  const isAuth = authManager.isAuthenticated();
  const navProfile = document.getElementById('nav-profile');
  const navLogin = document.getElementById('nav-login');
  const navLogout = document.getElementById('nav-logout');
  const navAdmin = document.getElementById('nav-admin');

  if (isAuth) {
    if (navProfile) navProfile.style.display = 'block';
    if (navLogin) navLogin.style.display = 'none';
    if (navLogout) navLogout.style.display = 'block';

    // Show admin link only for admin users
    if (navAdmin && authManager.isAdmin()) {
      navAdmin.style.display = 'block';
    }
  } else {
    if (navProfile) navProfile.style.display = 'none';
    if (navLogin) navLogin.style.display = 'block';
    if (navLogout) navLogout.style.display = 'none';
    if (navAdmin) navAdmin.style.display = 'none';
  }

  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      authManager.logout();
      window.location.href = '../index.html';
    });
  }
}

