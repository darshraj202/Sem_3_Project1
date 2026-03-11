// TSP optimization and route planning with Haversine formula

import { LinkedList } from '../ds/LinkedList.js';

const EARTH_RADIUS_KM = 6371;

// Calculate distance between two coordinates using Haversine formula
export function calculateDistance(lat1, lon1, lat2, lon2) {
    const toRad = (deg) => (deg * Math.PI) / 180;

    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);

    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(toRad(lat1)) *
        Math.cos(toRad(lat2)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = EARTH_RADIUS_KM * c;

    return distance;
}

// Optimize route using Greedy Nearest Neighbor algorithm
export function optimizeRoute(attractions, startPoint = null) {
    if (!attractions || attractions.length === 0) {
        return { route: [], totalDistance: 0 };
    }

    if (attractions.length === 1) {
        return { route: attractions, totalDistance: 0 };
    }

    const unvisited = [...attractions];
    const route = [];
    let totalDistance = 0;

    let current = startPoint || unvisited[0];

    if (!startPoint) {
        unvisited.shift();
        route.push(current);
    }

    while (unvisited.length > 0) {
        let nearestIndex = 0;
        let nearestDistance = Infinity;

        for (let i = 0; i < unvisited.length; i++) {
            const distance = calculateDistance(
                current.lat,
                current.lng,
                unvisited[i].lat,
                unvisited[i].lng
            );

            if (distance < nearestDistance) {
                nearestDistance = distance;
                nearestIndex = i;
            }
        }

        const nearest = unvisited[nearestIndex];
        route.push(nearest);
        totalDistance += nearestDistance;

        unvisited.splice(nearestIndex, 1);
        current = nearest;
    }

    return { route, totalDistance };
}

export class ItineraryEngine {
    constructor() {
        this.itineraries = new Map();
        this._loadItineraries();
    }

    _loadItineraries() {
        try {
            const data = localStorage.getItem('smartcity_itineraries');
            if (data) {
                const itinerariesArray = JSON.parse(data);
                for (const itinerary of itinerariesArray) {
                    this.itineraries.set(itinerary.id, itinerary);
                }
            }
        } catch (error) {
            console.error('Error loading itineraries:', error);
        }
    }

    _saveItineraries() {
        try {
            const itinerariesArray = Array.from(this.itineraries.values());
            localStorage.setItem('smartcity_itineraries', JSON.stringify(itinerariesArray));
        } catch (error) {
            console.error('Error saving itineraries:', error);
        }
    }

    createItinerary({ name, cityId, cityName, attractions, days, userId }) {
        const itinerary = {
            id: Date.now().toString(),
            name,
            cityId,
            cityName,
            userId,
            days,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            dayPlans: this._generateDayPlans(attractions, days),
        };

        this.itineraries.set(itinerary.id, itinerary);
        this._saveItineraries();

        return itinerary;
    }

    _generateDayPlans(attractions, days) {
        if (!attractions || attractions.length === 0) {
            return [];
        }

        const dayPlans = [];
        const attractionsPerDay = Math.ceil(attractions.length / days);

        for (let day = 0; day < days; day++) {
            const startIndex = day * attractionsPerDay;
            const endIndex = Math.min(startIndex + attractionsPerDay, attractions.length);
            const dayAttractions = attractions.slice(startIndex, endIndex);

            if (dayAttractions.length === 0) continue;

            const { route, totalDistance } = optimizeRoute(dayAttractions);

            dayPlans.push({
                day: day + 1,
                attractions: route,
                totalDistance: Math.round(totalDistance * 100) / 100,
                estimatedDuration: this._estimateDuration(route.length),
            });
        }

        return dayPlans;
    }

    _estimateDuration(attractionCount) {
        const hoursPerAttraction = 2;
        const travelTimePerAttraction = 0.5;
        const totalHours = attractionCount * (hoursPerAttraction + travelTimePerAttraction);

        return `${Math.round(totalHours)} hours`;
    }

    getItinerary(id) {
        return this.itineraries.get(id) || null;
    }

    getUserItineraries(userId) {
        return Array.from(this.itineraries.values())
            .filter(itinerary => itinerary.userId === userId)
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    getAllItineraries() {
        return Array.from(this.itineraries.values())
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    updateItinerary(id, updates) {
        const itinerary = this.itineraries.get(id);
        if (!itinerary) return null;

        const updated = {
            ...itinerary,
            ...updates,
            updatedAt: new Date().toISOString(),
        };

        if (updates.attractions || updates.days) {
            updated.dayPlans = this._generateDayPlans(
                updates.attractions || itinerary.attractions,
                updates.days || itinerary.days
            );
        }

        this.itineraries.set(id, updated);
        this._saveItineraries();

        return updated;
    }

    deleteItinerary(id) {
        const deleted = this.itineraries.delete(id);
        if (deleted) {
            this._saveItineraries();
        }
        return deleted;
    }

    optimizeItinerary(id) {
        const itinerary = this.itineraries.get(id);
        if (!itinerary) return null;

        const optimizedDayPlans = itinerary.dayPlans.map(dayPlan => {
            const { route, totalDistance } = optimizeRoute(dayPlan.attractions);
            return {
                ...dayPlan,
                attractions: route,
                totalDistance: Math.round(totalDistance * 100) / 100,
            };
        });

        const updated = {
            ...itinerary,
            dayPlans: optimizedDayPlans,
            updatedAt: new Date().toISOString(),
        };

        this.itineraries.set(id, updated);
        this._saveItineraries();

        return updated;
    }

    getItineraryStats(id) {
        const itinerary = this.itineraries.get(id);
        if (!itinerary) return null;

        const totalAttractions = itinerary.dayPlans.reduce(
            (sum, day) => sum + day.attractions.length,
            0
        );

        const totalDistance = itinerary.dayPlans.reduce(
            (sum, day) => sum + day.totalDistance,
            0
        );

        const categories = new Set();
        for (const dayPlan of itinerary.dayPlans) {
            for (const attraction of dayPlan.attractions) {
                if (attraction.category) {
                    categories.add(attraction.category);
                }
            }
        }

        return {
            totalDays: itinerary.days,
            totalAttractions,
            totalDistance: Math.round(totalDistance * 100) / 100,
            categories: Array.from(categories),
            avgAttractionsPerDay: Math.round((totalAttractions / itinerary.days) * 10) / 10,
        };
    }

    exportItinerary(id) {
        const itinerary = this.itineraries.get(id);
        if (!itinerary) return null;

        return JSON.stringify(itinerary, null, 2);
    }

    importItinerary(jsonString) {
        try {
            const itinerary = JSON.parse(jsonString);

            itinerary.id = Date.now().toString();
            itinerary.createdAt = new Date().toISOString();
            itinerary.updatedAt = new Date().toISOString();

            this.itineraries.set(itinerary.id, itinerary);
            this._saveItineraries();

            return itinerary;
        } catch (error) {
            console.error('Error importing itinerary:', error);
            return null;
        }
    }
}

export const itineraryEngine = new ItineraryEngine();
