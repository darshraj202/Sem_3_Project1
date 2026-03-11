// Admin dashboard UI controller

import { dataManager } from '../core/dataManager.js';
import { authManager } from '../core/authManager.js';
import { cities } from '../data.js';

document.addEventListener('DOMContentLoaded', () => {
    if (!authManager.isAuthenticated() || !authManager.isAdmin()) {
        alert('Access denied. Admin only.');
        window.location.href = '../../index.html';
        return;
    }

    dataManager.initialize(cities);
    loadStats();
    loadCitiesTable();
    setupAddCityForm();
    setupLogout();
});

function setupLogout() {
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            authManager.logout();
            window.location.href = '../../index.html';
        });
    }
}

function loadStats() {
    const stats = dataManager.getStatistics();
    const users = JSON.parse(localStorage.getItem('smartcity_users') || '[]');
    const reviews = JSON.parse(localStorage.getItem('scg_reviews') || '[]');

    document.getElementById('total-cities').textContent = stats.totalCities;
    document.getElementById('total-attractions').textContent = stats.totalAttractions;
    document.getElementById('total-users').textContent = users.length;
    document.getElementById('total-reviews').textContent = reviews.length;
}

function loadCitiesTable() {
    const tbody = document.getElementById('cities-table');
    if (!tbody) return;

    const allCities = dataManager.getAllCities();

    const html = allCities.map(city => `
    <tr>
      <td>${city.id}</td>
      <td>${city.name}</td>
      <td>${city.state}</td>
      <td>₹${city.avg_budget_per_day || 'N/A'}</td>
      <td>${city.attractions?.length || 0}</td>
      <td>
        <button class="btn btn-sm btn-danger delete-city" data-id="${city.id}">
          <i class="fas fa-trash"></i>
        </button>
      </td>
    </tr>
  `).join('');

    tbody.innerHTML = html;

    tbody.querySelectorAll('.delete-city').forEach(btn => {
        btn.addEventListener('click', () => {
            if (confirm('Delete this city?')) {
                alert('Delete functionality would be implemented here');
            }
        });
    });
}

function setupAddCityForm() {
    const form = document.getElementById('add-city-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('city-name').value.trim();
        const state = document.getElementById('city-state').value.trim();
        const description = document.getElementById('city-description').value.trim();
        const budget = parseInt(document.getElementById('city-budget').value);

        alert(`City "${name}" would be added to the database`);
        form.reset();
    });
}
