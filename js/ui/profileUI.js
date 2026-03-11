// Profile page UI controller

import { dataManager } from '../core/dataManager.js';
import { authManager } from '../core/authManager.js';
import { itineraryEngine } from '../core/itineraryEngine.js';
import { cities } from '../data.js';

document.addEventListener('DOMContentLoaded', () => {
    if (!authManager.isAuthenticated()) {
        window.location.href = 'auth/login.html';
        return;
    }

    dataManager.initialize(cities);
    loadUserProfile();
    loadFavorites();
    loadItineraries();
    setupEditProfile();
    setupLogout();
});

function setupLogout() {
    const navAdmin = document.getElementById('nav-admin');
  if (navAdmin && authManager.isAdmin()) navAdmin.style.display = 'block';
  const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            authManager.logout();
            window.location.href = '../index.html';
        });
    }
}

function loadUserProfile() {
    const user = authManager.getCurrentUser();

    document.getElementById('user-name').textContent = user.name;
    document.getElementById('user-email').textContent = user.email;

    const users = JSON.parse(localStorage.getItem('smartcity_users') || '[]');
    const fullUser = users.find(u => u.id === user.id);
    if (fullUser) {
        const memberSince = new Date(fullUser.createdAt).getFullYear();
        document.getElementById('member-since').textContent = memberSince;
    }

    const favorites = JSON.parse(localStorage.getItem('scg_favorites') || '[]')
        .filter(f => f.userId === user.id);
    const itineraries = itineraryEngine.getUserItineraries(user.id);

    document.getElementById('cities-visited').textContent = favorites.length;
    document.getElementById('favorites-count').textContent = favorites.length;
    document.getElementById('itineraries-count').textContent = itineraries.length;
}

function loadFavorites() {
    const user = authManager.getCurrentUser();
    const container = document.getElementById('favorites-grid');

    const favorites = JSON.parse(localStorage.getItem('scg_favorites') || '[]')
        .filter(f => f.userId === user.id);

    if (favorites.length === 0) {
        container.innerHTML = `
      <div class="col-12 text-center text-muted py-5">
        <i class="fas fa-heart fa-3x mb-3"></i>
        <p>No favorites yet. Start exploring cities!</p>
        <a href="cities.html" class="btn btn-primary">Browse Cities</a>
      </div>
    `;
        return;
    }

    const html = favorites.map(fav => {
        const city = dataManager.getCity(fav.cityId);
        if (!city) return '';

        return `
      <div class="col-md-4 mb-3">
        <div class="card">
          <div class="card-body">
            <h5 class="card-title">${city.name}</h5>
            <p class="text-muted">${city.state}</p>
            <a href="city-detail.html?id=${city.id}" class="btn btn-sm btn-primary">View Details</a>
            <button class="btn btn-sm btn-danger remove-favorite" data-city-id="${city.id}">
              <i class="fas fa-trash"></i>
            </button>
          </div>
        </div>
      </div>
    `;
    }).join('');

    container.innerHTML = html;

    container.querySelectorAll('.remove-favorite').forEach(btn => {
        btn.addEventListener('click', () => {
            const cityId = btn.dataset.cityId;
            const updated = favorites.filter(f => f.cityId !== cityId);
            localStorage.setItem('scg_favorites', JSON.stringify(updated));
            loadFavorites();
            loadUserProfile();
        });
    });
}

function loadItineraries() {
    const user = authManager.getCurrentUser();
    const container = document.getElementById('itineraries-list');

    const itineraries = itineraryEngine.getUserItineraries(user.id);

    if (itineraries.length === 0) {
        container.innerHTML = `
      <div class="text-center text-muted py-5">
        <i class="fas fa-route fa-3x mb-3"></i>
        <p>No itineraries yet. Create your first trip!</p>
        <a href="itinerary.html" class="btn btn-primary">Plan Itinerary</a>
      </div>
    `;
        return;
    }

    const html = itineraries.map(itin => `
    <div class="card mb-3">
      <div class="card-body">
        <h5>${itin.name}</h5>
        <p class="text-muted mb-2">${itin.cityName} - ${itin.days} days</p>
        <p class="small mb-2">Created: ${new Date(itin.createdAt).toLocaleDateString()}</p>
        <button class="btn btn-sm btn-danger delete-itinerary" data-id="${itin.id}">
          <i class="fas fa-trash"></i> Delete
        </button>
      </div>
    </div>
  `).join('');

    container.innerHTML = html;

    container.querySelectorAll('.delete-itinerary').forEach(btn => {
        btn.addEventListener('click', () => {
            if (confirm('Delete this itinerary?')) {
                itineraryEngine.deleteItinerary(btn.dataset.id);
                loadItineraries();
                loadUserProfile();
            }
        });
    });
}

function setupEditProfile() {
    const form = document.getElementById('edit-profile-form');
    if (!form) return;

    const user = authManager.getCurrentUser();
    document.getElementById('edit-name').value = user.name;
    document.getElementById('edit-email').value = user.email;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('edit-name').value.trim();
        const email = document.getElementById('edit-email').value.trim();

        const result = authManager.updateProfile({ name, email });

        if (result.success) {
            alert('Profile updated successfully!');
            location.reload();
        } else {
            alert(result.message);
        }
    });
}

