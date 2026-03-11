// Home page controller for multi-page structure

import { dataManager } from '../core/dataManager.js';
import { authManager } from '../core/authManager.js';
import { cities } from '../data.js';
import { imageAPI } from '../api/imageAPI.js';

document.addEventListener('DOMContentLoaded', async () => {
    dataManager.initialize(cities);
    updateAuthUI();
    loadFeaturedCities();
    animateStats();
    setupEventListeners();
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
        } else if (navAdmin) { // Hide if not admin but authenticated
            navAdmin.style.display = 'none';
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
            window.location.href = 'index.html';
        });
    }
}

async function loadFeaturedCities() {
    const container = document.getElementById('featured-cities');
    if (!container) return;

    const allCities = dataManager.getAllCities();
    const shuffled = [...allCities].sort(() => 0.5 - Math.random());
    const featured = shuffled.slice(0, 6);

    // Fetch images for all cities
    const citiesWithImages = await Promise.all(featured.map(async city => {
        const imageUrl = await imageAPI.fetchCityImage(city.name);
        return { ...city, imageUrl };
    }));

    const html = citiesWithImages.map(city => `
    <div class="col-md-4 mb-4">
      <div class="card city-card h-100">
        <img src="${city.imageUrl}" class="card-img-top" alt="${city.name}" style="height: 200px; object-fit: cover;">
        <div class="card-body">
          <h5 class="card-title">${city.name}</h5>
          <p class="text-muted">${city.state}</p>
          <p class="card-text small">${city.description.substring(0, 100)}...</p>
          <div class="d-flex justify-content-between align-items-center mt-3">
            <span class="badge bg-primary">${city.attractions?.length || 0} attractions</span>
            <a href="pages/city-detail.html?id=${city.id}" class="btn btn-sm btn-primary">
              Explore <i class="fas fa-arrow-right"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  `).join('');

    container.innerHTML = html;
}

function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');

    statNumbers.forEach(stat => {
        const target = parseFloat(stat.dataset.target);
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                stat.textContent = target % 1 === 0 ? target : target.toFixed(1);
                clearInterval(timer);
            } else {
                stat.textContent = current % 1 === 0 ? Math.floor(current) : current.toFixed(1);
            }
        }, 16);
    });
}

function setupEventListeners() {
    const heroSearchBtn = document.getElementById('hero-search-btn');
    const heroSearch = document.getElementById('hero-search');

    if (heroSearchBtn) {
        heroSearchBtn.addEventListener('click', () => {
            const query = heroSearch.value.trim();
            if (query) {
                window.location.href = `pages/cities.html?search=${encodeURIComponent(query)}`;
            }
        });
    }

    if (heroSearch) {
        heroSearch.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const query = heroSearch.value.trim();
                if (query) {
                    window.location.href = `pages/cities.html?search=${encodeURIComponent(query)}`;
                }
            }
        });
    }

    document.querySelectorAll('.tag-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.dataset.category;
            window.location.href = `pages/cities.html?category=${encodeURIComponent(category)}`;
        });
    });
}
