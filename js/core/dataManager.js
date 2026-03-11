// Data management with localStorage sync

import { HashMap } from '../ds/HashMap.js';
import { PriorityQueue } from '../ds/PriorityQueue.js';

// City data enrichment - adds missing filter fields
function enrichCityData(city) {
    // Region mapping by state
    const stateToRegion = {
        'Punjab': 'North', 'Haryana': 'North', 'Himachal Pradesh': 'North',
        'Jammu and Kashmir': 'North', 'Uttarakhand': 'North', 'Delhi': 'North',
        'Chandigarh': 'North', 'Uttar Pradesh': 'North',
        'Karnataka': 'South', 'Tamil Nadu': 'South', 'Kerala': 'South',
        'Andhra Pradesh': 'South', 'Telangana': 'South', 'Puducherry': 'South',
        'West Bengal': 'East', 'Assam': 'East', 'Odisha': 'East',
        'Maharashtra': 'West', 'Gujarat': 'West', 'Goa': 'West', 'Rajasthan': 'West',
        'Madhya Pradesh': 'Central', 'Chhattisgarh': 'Central'
    };

    // City-specific data
    const citySpecificData = {
        'Goa': { category: 'Beach', budget: 3500, season: 'November-February' },
        'Chennai': { category: 'Beach', budget: 2500, season: 'November-February' },
        'Visakhapatnam': { category: 'Beach', budget: 2000, season: 'October-March' },
        'Pondicherry': { category: 'Beach', budget: 2200, season: 'October-March' },
        'Kochi': { category: 'Beach', budget: 2300, season: 'September-March' },
        'Manali': { category: 'Hill Station', budget: 3500, season: 'April-June' },
        'Shimla': { category: 'Hill Station', budget: 3000, season: 'March-June' },
        'Darjeeling': { category: 'Hill Station', budget: 2800, season: 'March-May' },
        'Ooty': { category: 'Hill Station', budget: 2500, season: 'April-June' },
        'Srinagar': { category: 'Hill Station', budget: 3200, season: 'April-October' },
        'Varanasi': { category: 'Religious', budget: 1500, season: 'October-March' },
        'Haridwar': { category: 'Religious', budget: 1500, season: 'September-April' },
        'Rishikesh': { category: 'Adventure', budget: 2000, season: 'September-April' },
        'Amritsar': { category: 'Religious', budget: 1800, season: 'October-March' },
        'Pushkar': { category: 'Religious', budget: 1600, season: 'October-March' },
        'Ajmer': { category: 'Religious', budget: 1500, season: 'October-March' },
        'Madurai': { category: 'Religious', budget: 1700, season: 'October-March' },
        'Mumbai': { category: 'Heritage', budget: 3500, season: 'November-February' },
        'Delhi': { category: 'Heritage', budget: 3000, season: 'October-March' },
        'Bangalore': { category: 'Heritage', budget: 3000, season: 'Year-round' },
        'Hyderabad': { category: 'Heritage', budget: 2500, season: 'October-March' },
        'Kolkata': { category: 'Heritage', budget: 2500, season: 'October-March' },
        'Pune': { category: 'Heritage', budget: 2800, season: 'October-February' },
        'Agra': { category: 'Heritage', budget: 2000, season: 'October-March' },
        'Jaipur': { category: 'Heritage', budget: 2500, season: 'October-March' },
        'Udaipur': { category: 'Heritage', budget: 2800, season: 'September-March' },
        'Jodhpur': { category: 'Heritage', budget: 2500, season: 'October-March' },
        'Jaisalmer': { category: 'Heritage', budget: 2300, season: 'October-March' },
        'Mysore': { category: 'Heritage', budget: 2200, season: 'October-March' },
        'Lucknow': { category: 'Heritage', budget: 2000, season: 'October-March' },
        'Aurangabad': { category: 'Heritage', budget: 2200, season: 'October-March' },
        'Ahmedabad': { category: 'Heritage', budget: 2200, season: 'November-February' },
        'Bhopal': { category: 'Heritage', budget: 2000, season: 'October-March' },
        'Chandigarh': { category: 'Heritage', budget: 2500, season: 'October-March' },
        'Coimbatore': { category: 'Heritage', budget: 2000, season: 'October-March' },
        'Guwahati': { category: 'Heritage', budget: 2200, season: 'October-April' },
        'Indore': { category: 'Heritage', budget: 2000, season: 'October-March' }
    };

    const cityData = citySpecificData[city.name] || { category: 'Heritage', budget: 2000, season: 'October-March' };
    const region = stateToRegion[city.state] || 'Central';

    return {
        ...city,
        region: city.region || region,
        category: city.category || cityData.category,
        avg_budget_per_day: city.avg_budget_per_day || cityData.budget,
        best_season: city.best_season || cityData.season,
        badge: city.badge || cityData.category
    };
}

export class DataManager {
    constructor() {
        this.citiesMap = new HashMap();
        this.attractionsMap = new HashMap();
        this.favoritesMap = new HashMap();
        this.topRatedQueue = new PriorityQueue(false);
        this.initialized = false;
    }

    initialize(cities) {
        this.citiesMap.clear();
        this.attractionsMap.clear();
        this.topRatedQueue.clear();

        for (const city of cities) {
            this.citiesMap.set(city.id, city);

            if (city.attractions) {
                for (const attraction of city.attractions) {
                    const attractionWithCity = {
                        ...attraction,
                        cityId: city.id,
                        cityName: city.name,
                    };
                    this.attractionsMap.set(attraction.id, attractionWithCity);

                    if (attraction.rating) {
                        this.topRatedQueue.insert({
                            ...attractionWithCity,
                            priority: attraction.rating,
                        });
                    }
                }
            }
        }

        this._loadFavorites();
        this.initialized = true;
    }

    _loadFavorites() {
        try {
            const data = localStorage.getItem('smartcity_favorites');
            if (data) {
                const favorites = JSON.parse(data);
                for (const [userId, items] of Object.entries(favorites)) {
                    this.favoritesMap.set(userId, items);
                }
            }
        } catch (error) {
            console.error('Error loading favorites:', error);
        }
    }

    _saveFavorites() {
        try {
            const favorites = {};
            for (const [userId, items] of this.favoritesMap.entries()) {
                favorites[userId] = items;
            }
            localStorage.setItem('smartcity_favorites', JSON.stringify(favorites));
        } catch (error) {
            console.error('Error saving favorites:', error);
        }
    }

    getCity(cityId) {
        return this.citiesMap.get(cityId) || null;
    }

    getAllCities() {
        return this.citiesMap.values();
    }

    getCitiesByState(state) {
        return this.citiesMap.values().filter(city => city.state === state);
    }

    getAttraction(attractionId) {
        return this.attractionsMap.get(attractionId) || null;
    }

    getCityAttractions(cityId) {
        return this.attractionsMap.values().filter(attr => attr.cityId === cityId);
    }

    getAttractionsByCategory(category, cityId = null) {
        let attractions = this.attractionsMap.values().filter(
            attr => attr.category === category
        );

        if (cityId) {
            attractions = attractions.filter(attr => attr.cityId === cityId);
        }

        return attractions;
    }

    getTopRatedAttractions(limit = 10) {
        return this.topRatedQueue.toSortedArray().slice(0, limit);
    }

    addCityToFavorites(userId, cityId) {
        let userFavorites = this.favoritesMap.get(userId);

        if (!userFavorites) {
            userFavorites = { cities: [], attractions: [] };
            this.favoritesMap.set(userId, userFavorites);
        }

        if (userFavorites.cities.includes(cityId)) {
            return false;
        }

        userFavorites.cities.push(cityId);
        this._saveFavorites();
        return true;
    }

    removeCityFromFavorites(userId, cityId) {
        const userFavorites = this.favoritesMap.get(userId);

        if (!userFavorites) return false;

        const index = userFavorites.cities.indexOf(cityId);
        if (index === -1) return false;

        userFavorites.cities.splice(index, 1);
        this._saveFavorites();
        return true;
    }

    addAttractionToFavorites(userId, attractionId) {
        let userFavorites = this.favoritesMap.get(userId);

        if (!userFavorites) {
            userFavorites = { cities: [], attractions: [] };
            this.favoritesMap.set(userId, userFavorites);
        }

        if (userFavorites.attractions.includes(attractionId)) {
            return false;
        }

        userFavorites.attractions.push(attractionId);
        this._saveFavorites();
        return true;
    }

    removeAttractionFromFavorites(userId, attractionId) {
        const userFavorites = this.favoritesMap.get(userId);

        if (!userFavorites) return false;

        const index = userFavorites.attractions.indexOf(attractionId);
        if (index === -1) return false;

        userFavorites.attractions.splice(index, 1);
        this._saveFavorites();
        return true;
    }

    getFavoriteCities(userId) {
        const userFavorites = this.favoritesMap.get(userId);

        if (!userFavorites) return [];

        return userFavorites.cities
            .map(cityId => this.getCity(cityId))
            .filter(city => city !== null);
    }

    getFavoriteAttractions(userId) {
        const userFavorites = this.favoritesMap.get(userId);

        if (!userFavorites) return [];

        return userFavorites.attractions
            .map(attractionId => this.getAttraction(attractionId))
            .filter(attraction => attraction !== null);
    }

    isCityFavorite(userId, cityId) {
        const userFavorites = this.favoritesMap.get(userId);
        return userFavorites ? userFavorites.cities.includes(cityId) : false;
    }

    isAttractionFavorite(userId, attractionId) {
        const userFavorites = this.favoritesMap.get(userId);
        return userFavorites ? userFavorites.attractions.includes(attractionId) : false;
    }

    getAllCategories() {
        const categories = new Set();
        for (const attraction of this.attractionsMap.values()) {
            if (attraction.category) {
                categories.add(attraction.category);
            }
        }
        return Array.from(categories).sort();
    }

    getAllStates() {
        const states = new Set();
        for (const city of this.citiesMap.values()) {
            if (city.state) {
                states.add(city.state);
            }
        }
        return Array.from(states).sort();
    }

    getStatistics() {
        return {
            totalCities: this.citiesMap.getSize(),
            totalAttractions: this.attractionsMap.getSize(),
            totalStates: this.getAllStates().length,
            totalCategories: this.getAllCategories().length,
        };
    }

    clear() {
        this.citiesMap.clear();
        this.attractionsMap.clear();
        this.favoritesMap.clear();
        this.topRatedQueue.clear();
        this.initialized = false;
    }
}

export const dataManager = new DataManager();
