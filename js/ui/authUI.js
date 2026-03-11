// Authentication UI controller

import { authManager } from '../core/authManager.js';

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');

    if (loginForm) {
        setupLoginForm();
    }

    if (signupForm) {
        setupSignupForm();
    }
});

function setupLoginForm() {
    const form = document.getElementById('login-form');
    const errorDiv = document.getElementById('login-error');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const username = document.getElementById('login-username').value.trim();
        const password = document.getElementById('login-password').value;

        const result = authManager.login(username, password);

        if (result.success) {
            window.location.href = '../../index.html';
        } else {
            errorDiv.textContent = result.message;
            errorDiv.classList.remove('d-none');
        }
    });
}

function setupSignupForm() {
    const form = document.getElementById('signup-form');
    const errorDiv = document.getElementById('signup-error');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('signup-name').value.trim();
        const username = document.getElementById('signup-username').value.trim();
        const email = document.getElementById('signup-email').value.trim();
        const password = document.getElementById('signup-password').value;
        const confirmPassword = document.getElementById('signup-confirm-password').value;

        if (password !== confirmPassword) {
            errorDiv.textContent = 'Passwords do not match';
            errorDiv.classList.remove('d-none');
            return;
        }

        const result = authManager.register({ name, username, email, password });

        if (result.success) {
            alert('Registration successful! Please login.');
            window.location.href = 'login.html';
        } else {
            errorDiv.textContent = result.message;
            errorDiv.classList.remove('d-none');
        }
    });
}
