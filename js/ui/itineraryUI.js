// Itinerary planner UI controller

import { dataManager } from '../core/dataManager.js';
import { authManager } from '../core/authManager.js';
import { itineraryEngine, optimizeRoute } from '../core/itineraryEngine.js';
import { cities } from '../data.js';

let map = null;
let currentItinerary = null;

document.addEventListener('DOMContentLoaded', () => {
    dataManager.initialize(cities);
    updateAuthUI();
    loadCityOptions();
    initializeMap();
    setupForm();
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

function loadCityOptions() {
    const select = document.getElementById('city-select');
    if (!select) return;

    const allCities = dataManager.getAllCities();
    const html = allCities.map(city =>
        `<option value="${city.id}">${city.name}, ${city.state}</option>`
    ).join('');

    select.innerHTML = '<option value="">Choose a city...</option>' + html;
}

function initializeMap() {
    const mapContainer = document.getElementById('itinerary-map');
    if (!mapContainer) return;

    map = L.map('itinerary-map').setView([20.5937, 78.9629], 5);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
    }).addTo(map);
}

function setupForm() {
    const form = document.getElementById('itinerary-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        generateItinerary();
    });
}

function generateItinerary() {
    const cityId = document.getElementById('city-select').value;
    const duration = parseInt(document.getElementById('duration-input').value);
    const tripStyle = document.getElementById('trip-style').value;
    const name = document.getElementById('itinerary-name').value.trim();

    if (!cityId) {
        alert('Please select a city');
        return;
    }

    const city = dataManager.getCity(cityId);
    if (!city || !city.attractions || city.attractions.length === 0) {
        alert('No attractions available for this city');
        return;
    }

    const placesPerDay = tripStyle === 'relaxed' ? 2 : tripStyle === 'moderate' ? 3 : 4;
    const totalPlaces = Math.min(duration * placesPerDay, city.attractions.length);
    const selectedAttractions = city.attractions.slice(0, totalPlaces);

    if (authManager.isAuthenticated()) {
        const user = authManager.getCurrentUser();
        currentItinerary = itineraryEngine.createItinerary({
            name,
            cityId: city.id,
            cityName: city.name,
            attractions: selectedAttractions,
            days: duration,
            userId: user.id
        });
    } else {
        const dayPlans = [];
        const attractionsPerDay = Math.ceil(selectedAttractions.length / duration);

        for (let day = 0; day < duration; day++) {
            const start = day * attractionsPerDay;
            const end = Math.min(start + attractionsPerDay, selectedAttractions.length);
            const dayAttractions = selectedAttractions.slice(start, end);

            if (dayAttractions.length > 0) {
                const { route, totalDistance } = optimizeRoute(dayAttractions);
                dayPlans.push({
                    day: day + 1,
                    attractions: route,
                    totalDistance: Math.round(totalDistance * 100) / 100
                });
            }
        }

        currentItinerary = { dayPlans, name, cityName: city.name };
    }

    renderItinerary();
    renderMap();
    showStats();
}

function renderItinerary() {
    const container = document.getElementById('itinerary-timeline');
    if (!container || !currentItinerary) return;

    const html = currentItinerary.dayPlans.map(day => `
    <div class="card mb-3">
      <div class="card-header bg-primary text-white">
        <h5 class="mb-0">Day ${day.day}</h5>
      </div>
      <div class="card-body">
        <div class="timeline">
          ${day.attractions.map((attr, idx) => `
            <div class="d-flex mb-3">
              <div class="me-3">
                <div class="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center" 
                     style="width: 40px; height: 40px;">
                  ${idx + 1}
                </div>
              </div>
              <div>
                <h6>${attr.name}</h6>
                <p class="small text-muted mb-1">${attr.category}</p>
                <p class="small mb-0">${attr.description || ''}</p>
              </div>
            </div>
          `).join('')}
        </div>
        <p class="mt-3 mb-0"><strong>Total Distance:</strong> ${day.totalDistance} km</p>
      </div>
    </div>
  `).join('');

    container.innerHTML = html;

    document.getElementById('print-section').style.display = 'block';
    setupPrintButton();
    setupSaveButton();
}

function renderMap() {
    if (!map || !currentItinerary) return;

    const allAttractions = currentItinerary.dayPlans.flatMap(day => day.attractions);

    allAttractions.forEach((attr, idx) => {
        L.marker([attr.lat, attr.lng])
            .addTo(map)
            .bindPopup(`<b>${idx + 1}. ${attr.name}</b><br>${attr.category}`);
    });

    const bounds = L.latLngBounds(allAttractions.map(a => [a.lat, a.lng]));
    map.fitBounds(bounds, { padding: [50, 50] });

    currentItinerary.dayPlans.forEach(day => {
        const coords = day.attractions.map(a => [a.lat, a.lng]);
        L.polyline(coords, { color: '#667eea', weight: 3 }).addTo(map);
    });
}

function showStats() {
    const statsCard = document.getElementById('stats-card');
    if (!statsCard || !currentItinerary) return;

    const totalAttractions = currentItinerary.dayPlans.reduce((sum, day) => sum + day.attractions.length, 0);
    const totalDistance = currentItinerary.dayPlans.reduce((sum, day) => sum + day.totalDistance, 0);
    const estimatedDuration = totalAttractions * 2.5;

    document.getElementById('total-distance').textContent = totalDistance.toFixed(2);
    document.getElementById('total-attractions').textContent = totalAttractions;
    document.getElementById('estimated-duration').textContent = estimatedDuration.toFixed(1);

    statsCard.style.display = 'block';
}

function setupPrintButton() {
    const printBtn = document.getElementById('print-btn');
    if (!printBtn) return;

    printBtn.addEventListener('click', () => {
        window.print();
    });
}

function setupSaveButton() {
    const saveBtn = document.getElementById('save-btn');
    if (!saveBtn) return;

    saveBtn.addEventListener('click', () => {
        if (!authManager.isAuthenticated()) {
            alert('Please login to save itineraries');
            window.location.href = 'auth/login.html';
            return;
        }

        alert('Itinerary saved successfully!');
    });
}

