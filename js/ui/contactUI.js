// Contact page UI controller

import { authManager } from '../core/authManager.js';

document.addEventListener('DOMContentLoaded', () => {
    setupContactForm();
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

function setupContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('contact-name').value.trim();
        const email = document.getElementById('contact-email').value.trim();
        const subject = document.getElementById('contact-subject').value.trim();
        const message = document.getElementById('contact-message').value.trim();

        const contacts = JSON.parse(localStorage.getItem('scg_contacts') || '[]');
        contacts.push({
            id: Date.now().toString(),
            name,
            email,
            subject,
            message,
            date: new Date().toISOString()
        });

        localStorage.setItem('scg_contacts', JSON.stringify(contacts));

        const toast = new bootstrap.Toast(document.getElementById('contact-toast'));
        toast.show();

        form.reset();
    });
}

