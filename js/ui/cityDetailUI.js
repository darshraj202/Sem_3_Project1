// City detail page controller

import { dataManager } from '../core/dataManager.js';
import { authManager } from '../core/authManager.js';
import { cities } from '../data.js';
import { imageAPI } from '../api/imageAPI.js';

let currentCity = null;

document.addEventListener('DOMContentLoaded', () => {
  dataManager.initialize(cities);
  updateAuthUI();
  loadCityDetails();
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

function loadCityDetails() {
  const params = new URLSearchParams(window.location.search);
  const cityId = params.get('id');

  if (!cityId) {
    window.location.href = 'cities.html';
    return;
  }

  currentCity = dataManager.getCity(cityId);

  if (!currentCity) {
    alert('City not found');
    window.location.href = 'cities.html';
    return;
  }

  renderCityHero();
  renderOverview();
  renderAttractions();
  renderReviews();
  renderGallery();
  setupFavoriteButton();
  setupReviewForm();
}

async function renderCityHero() {
  const heroContainer = document.getElementById('city-hero');
  if (!heroContainer) return;

  // Fetch city image from Unsplash
  const imageUrl = await imageAPI.fetchCityImage(currentCity.name);

  heroContainer.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.7)), url('${imageUrl}')`;
  heroContainer.style.backgroundSize = 'cover';
  heroContainer.style.backgroundPosition = 'center';

  heroContainer.innerHTML = `
    <div class="position-absolute bottom-0 start-0 w-100 p-4 text-white">
      <div class="container">
        <h1 class="display-4">${currentCity.name}</h1>
        <p class="lead">${currentCity.state}</p>
      </div>
    </div>
  `;
}

function renderOverview() {
  document.getElementById('city-description').textContent = currentCity.description || 'No description available';
  document.getElementById('best-season').textContent = currentCity.best_season || 'Year-round';
  document.getElementById('budget').textContent = `₹${currentCity.avg_budget_per_day || 'N/A'}`;
  document.getElementById('recommended-days').textContent = currentCity.recommended_days || '2-3 days';
  document.getElementById('state').textContent = currentCity.state;
}

function renderAttractions() {
  const container = document.getElementById('attractions-list');
  if (!container) return;

  const attractions = currentCity.attractions || [];

  if (attractions.length === 0) {
    container.innerHTML = '<div class="col-12 text-center text-muted py-5">No attractions listed</div>';
    return;
  }

  const html = attractions.map(attr => `
    <div class="col-md-6 mb-3">
      <div class="card">
        <div class="card-body">
          <h5 class="card-title">${attr.name}</h5>
          <p class="card-text small">${attr.description || ''}</p>
          <div class="d-flex justify-content-between align-items-center">
            <span class="badge bg-primary">${attr.category}</span>
            <span class="text-warning"><i class="fas fa-star"></i> ${attr.rating || 'N/A'}</span>
          </div>
          <p class="mt-2 mb-0 small">
            <strong>Entry Fee:</strong> ${attr.entry_fee ? `₹${attr.entry_fee}` : 'Free'}<br>
            <strong>Hours:</strong> ${attr.opening_hours || 'N/A'}
          </p>
        </div>
      </div>
    </div>
  `).join('');

  container.innerHTML = html;
}

function renderReviews() {
  const container = document.getElementById('reviews-list');
  if (!container) return;

  const reviews = JSON.parse(localStorage.getItem('scg_reviews') || '[]')
    .filter(r => r.cityId === currentCity.id);

  if (reviews.length === 0) {
    container.innerHTML = '<p class="text-muted">No reviews yet. Be the first to review!</p>';
    return;
  }

  const html = reviews.map(review => `
    <div class="card mb-3">
      <div class="card-body">
        <div class="d-flex justify-content-between">
          <h6>${review.userName || 'Anonymous'}</h6>
          <span class="text-warning">
            ${'<i class="fas fa-star"></i>'.repeat(review.rating)}
          </span>
        </div>
        <p class="mb-0">${review.comment}</p>
        <small class="text-muted">${new Date(review.date).toLocaleDateString()}</small>
      </div>
    </div>
  `).join('');

  container.innerHTML = html;
}

function renderGallery() {
  const container = document.getElementById('gallery-grid');
  if (!container) return;

  const attractions = currentCity.attractions || [];
  const images = attractions.slice(0, 6);

  if (images.length === 0) {
    container.innerHTML = '<div class="col-12 text-center text-muted py-5">No gallery images</div>';
    return;
  }

  const html = images.map(attr => `
    <div class="col-md-4">
      <div class="card">
        <div class="card-body">
          <h6>${attr.name}</h6>
          <p class="small text-muted">${attr.category}</p>
        </div>
      </div>
    </div>
  `).join('');

  container.innerHTML = html;
}

function setupFavoriteButton() {
  const favoriteBtn = document.getElementById('favorite-btn');
  if (!favoriteBtn) return;

  favoriteBtn.addEventListener('click', () => {
    if (!authManager.isAuthenticated()) {
      alert('Please login to add favorites');
      window.location.href = 'auth/login.html';
      return;
    }

    const user = authManager.getCurrentUser();
    const favorites = JSON.parse(localStorage.getItem('scg_favorites') || '[]');
    const exists = favorites.some(f => f.userId === user.id && f.cityId === currentCity.id);

    if (exists) {
      const updated = favorites.filter(f => !(f.userId === user.id && f.cityId === currentCity.id));
      localStorage.setItem('scg_favorites', JSON.stringify(updated));
      favoriteBtn.innerHTML = '<i class="fas fa-heart"></i>';
      alert('Removed from favorites');
    } else {
      favorites.push({ userId: user.id, cityId: currentCity.id, date: new Date().toISOString() });
      localStorage.setItem('scg_favorites', JSON.stringify(favorites));
      favoriteBtn.innerHTML = '<i class="fas fa-heart text-danger"></i>';
      alert('Added to favorites');
    }
  });
}

function setupReviewForm() {
  const form = document.getElementById('review-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!authManager.isAuthenticated()) {
      alert('Please login to submit a review');
      window.location.href = 'auth/login.html';
      return;
    }

    const user = authManager.getCurrentUser();
    const rating = parseInt(document.getElementById('review-rating').value);
    const comment = document.getElementById('review-comment').value.trim();

    const reviews = JSON.parse(localStorage.getItem('scg_reviews') || '[]');
    reviews.push({
      cityId: currentCity.id,
      userId: user.id,
      userName: user.name,
      rating,
      comment,
      date: new Date().toISOString()
    });

    localStorage.setItem('scg_reviews', JSON.stringify(reviews));

    alert('Review submitted successfully!');
    form.reset();
    renderReviews();
  });
}
