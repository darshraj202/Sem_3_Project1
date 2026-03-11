// Cities listing page controller

import { dataManager } from '../core/dataManager.js';
import { authManager } from '../core/authManager.js';
import { cities } from '../data.js';
import { imageAPI } from '../api/imageAPI.js';

let currentFilters = {
    search: '',
    region: '',
    budget: 10000,
    categories: []
};

let currentPage = 1;
const itemsPerPage = 12;
let filteredCities = [];

document.addEventListener('DOMContentLoaded', () => {
    dataManager.initialize(cities);
    updateAuthUI();
    loadURLParams();
    setupFilters();
    applyFilters();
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
        if (navAdmin && authManager.isAdmin()) navAdmin.style.display = 'block';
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

function loadURLParams() {
    const params = new URLSearchParams(window.location.search);
    currentFilters.search = params.get('search') || '';
    currentFilters.region = params.get('region') || '';
    const category = params.get('category');
    if (category) currentFilters.categories = [category];

    const searchInput = document.getElementById('search-input');
    if (searchInput && currentFilters.search) {
        searchInput.value = currentFilters.search;
    }
}

function setupFilters() {
    const searchInput = document.getElementById('search-input');
    const regionFilter = document.getElementById('region-filter');
    const budgetRange = document.getElementById('budget-range');
    const budgetValue = document.getElementById('budget-value');
    const categoryFilters = document.querySelectorAll('.category-filter');
    const resetBtn = document.getElementById('reset-filters');
    const sortSelect = document.getElementById('sort-select');

    if (searchInput) {
        searchInput.addEventListener('input', () => {
            currentFilters.search = searchInput.value.trim();
            currentPage = 1;
            applyFilters();
        });
    }

    if (regionFilter) {
        regionFilter.addEventListener('change', () => {
            currentFilters.region = regionFilter.value;
            currentPage = 1;
            applyFilters();
        });
    }

    if (budgetRange) {
        budgetRange.addEventListener('input', () => {
            currentFilters.budget = parseInt(budgetRange.value);
            if (budgetValue) budgetValue.textContent = `₹${currentFilters.budget}`;
            currentPage = 1;
            applyFilters();
        });
    }

    categoryFilters.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            currentFilters.categories = Array.from(categoryFilters)
                .filter(cb => cb.checked)
                .map(cb => cb.value);
            currentPage = 1;
            applyFilters();
        });
    });

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            currentFilters = { search: '', region: '', budget: 10000, categories: [] };
            if (searchInput) searchInput.value = '';
            if (regionFilter) regionFilter.value = '';
            if (budgetRange) budgetRange.value = 10000;
            if (budgetValue) budgetValue.textContent = '₹10000';
            categoryFilters.forEach(cb => cb.checked = false);
            currentPage = 1;
            applyFilters();
        });
    }

    if (sortSelect) {
        sortSelect.addEventListener('change', () => {
            applyFilters();
        });
    }
}

async function applyFilters() {
    let cities = dataManager.getAllCities();

    if (currentFilters.search) {
        cities = cities.filter(city =>
            city.name.toLowerCase().includes(currentFilters.search.toLowerCase()) ||
            city.state.toLowerCase().includes(currentFilters.search.toLowerCase())
        );
    }

    if (currentFilters.region) {
        cities = cities.filter(city => city.region === currentFilters.region);
    }

    cities = cities.filter(city => (city.avg_budget_per_day || 0) <= currentFilters.budget);

    if (currentFilters.categories.length > 0) {
        cities = cities.filter(city =>
            currentFilters.categories.some(cat => city.category === cat)
        );
    }

    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        const sortBy = sortSelect.value;
        if (sortBy === 'name') {
            cities.sort((a, b) => a.name.localeCompare(b.name));
        } else if (sortBy === 'budget-low') {
            cities.sort((a, b) => (a.avg_budget_per_day || 0) - (b.avg_budget_per_day || 0));
        } else if (sortBy === 'budget-high') {
            cities.sort((a, b) => (b.avg_budget_per_day || 0) - (a.avg_budget_per_day || 0));
        }
    }

    filteredCities = cities;
    await renderCities();
    renderPagination();
}

async function renderCities() {
    const container = document.getElementById('cities-grid');
    const resultsCount = document.getElementById('results-count');

    if (resultsCount) resultsCount.textContent = filteredCities.length;

    if (!container) return;

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageCities = filteredCities.slice(start, end);

    if (pageCities.length === 0) {
        container.innerHTML = `
      <div class="col-12 text-center py-5">
        <i class="fas fa-search fa-3x text-muted mb-3"></i>
        <h4>No cities found</h4>
        <p class="text-muted">Try adjusting your filters</p>
      </div>
    `;
        return;
    }

    // Fetch images for all cities
    const citiesWithImages = await Promise.all(pageCities.map(async city => {
        const imageUrl = await imageAPI.fetchCityImage(city.name);
        return { ...city, imageUrl };
    }));

    const html = citiesWithImages.map(city => `
    <div class="col-md-4 col-lg-3 mb-4">
      <div class="card city-card h-100">
        <img src="${city.imageUrl}" class="card-img-top" alt="${city.name}" style="height: 180px; object-fit: cover;">
        <div class="card-body">
          <h5 class="card-title">${city.name}</h5>
          <p class="text-muted small"><i class="fas fa-map-marker-alt"></i> ${city.state}</p>
          <p class="card-text small">${(city.description || '').substring(0, 80)}...</p>
          <div class="mb-2">
            <span class="badge bg-primary">${city.badge || city.category}</span>
          </div>
          <p class="mb-2"><strong>Budget:</strong> ₹${city.avg_budget_per_day || 'N/A'}/day</p>
          <p class="mb-3 small"><strong>Best Season:</strong> ${city.best_season || 'Year-round'}</p>
          <a href="city-detail.html?id=${city.id}" class="btn btn-sm btn-primary w-100">
            View Details <i class="fas fa-arrow-right"></i>
          </a>
        </div>
      </div>
    </div>
  `).join('');

    container.innerHTML = html;
}

function renderPagination() {
    const container = document.getElementById('pagination-container');
    if (!container) return;

    const totalPages = Math.ceil(filteredCities.length / itemsPerPage);

    if (totalPages <= 1) {
        container.innerHTML = '';
        return;
    }

    let html = '<ul class="pagination justify-content-center">';

    html += `
    <li class="page-item ${currentPage === 1 ? 'disabled' : ''}">
      <a class="page-link" href="#" data-page="${currentPage - 1}">Previous</a>
    </li>
  `;

    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 2 && i <= currentPage + 2)) {
            html += `
        <li class="page-item ${i === currentPage ? 'active' : ''}">
          <a class="page-link" href="#" data-page="${i}">${i}</a>
        </li>
      `;
        } else if (i === currentPage - 3 || i === currentPage + 3) {
            html += '<li class="page-item disabled"><span class="page-link">...</span></li>';
        }
    }

    html += `
    <li class="page-item ${currentPage === totalPages ? 'disabled' : ''}">
      <a class="page-link" href="#" data-page="${currentPage + 1}">Next</a>
    </li>
  `;

    html += '</ul>';
    container.innerHTML = html;

    container.querySelectorAll('.page-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = parseInt(link.dataset.page);
            if (page && page !== currentPage && page >= 1 && page <= totalPages) {
                currentPage = page;
                renderCities();
                renderPagination();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    });
}

