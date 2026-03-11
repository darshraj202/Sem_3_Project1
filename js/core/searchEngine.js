/**
 * SearchEngine - Binary Search Implementation
 * Provides O(log n) search for cities and attractions
 * 
 * @module searchEngine
 */

/**
 * Performs binary search on a sorted array
 * @param {Array} arr - Sorted array to search
 * @param {string} target - Target value to find
 * @param {Function} keyExtractor - Function to extract comparison key from array elements
 * @returns {number} Index of found element, or -1 if not found
 * @private
 */
function binarySearch(arr, target, keyExtractor = (x) => x) {
    let left = 0;
    let right = arr.length - 1;
    const targetLower = target.toLowerCase();

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        const midValue = keyExtractor(arr[mid]).toLowerCase();

        if (midValue === targetLower) {
            return mid;
        } else if (midValue < targetLower) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return -1;
}

/**
 * Performs binary search to find the insertion point for partial matches
 * @param {Array} arr - Sorted array to search
 * @param {string} prefix - Prefix to match
 * @param {Function} keyExtractor - Function to extract comparison key
 * @returns {number} Index where prefix matches start
 * @private
 */
function binarySearchPrefix(arr, prefix, keyExtractor = (x) => x) {
    let left = 0;
    let right = arr.length;
    const prefixLower = prefix.toLowerCase();

    while (left < right) {
        const mid = Math.floor((left + right) / 2);
        const midValue = keyExtractor(arr[mid]).toLowerCase();

        if (midValue < prefixLower) {
            left = mid + 1;
        } else {
            right = mid;
        }
    }

    return left;
}

/**
 * SearchEngine class for efficient searching
 */
export class SearchEngine {
    constructor() {
        this.cities = [];
        this.attractions = [];
    }

    /**
     * Initializes the search engine with data
     * @param {Array} cities - Array of city objects (must be pre-sorted by name)
     */
    initialize(cities) {
        this.cities = cities;

        // Extract and flatten all attractions
        this.attractions = [];
        for (const city of cities) {
            if (city.attractions) {
                for (const attraction of city.attractions) {
                    this.attractions.push({
                        ...attraction,
                        cityName: city.name,
                        cityId: city.id,
                    });
                }
            }
        }

        // Sort attractions by name for binary search
        this.attractions.sort((a, b) => a.name.localeCompare(b.name));
    }

    /**
     * Searches for a city by exact name using binary search
     * @param {string} cityName - The city name to search for
     * @returns {Object|null} The city object or null if not found
     */
    searchCityExact(cityName) {
        const index = binarySearch(this.cities, cityName, (city) => city.name);
        return index !== -1 ? this.cities[index] : null;
    }

    /**
     * Searches for cities by name prefix
     * @param {string} prefix - The prefix to search for
     * @param {number} limit - Maximum number of results (default: 10)
     * @returns {Array} Array of matching city objects
     */
    searchCitiesByPrefix(prefix, limit = 10) {
        if (!prefix) return [];

        const startIndex = binarySearchPrefix(this.cities, prefix, (city) => city.name);
        const results = [];
        const prefixLower = prefix.toLowerCase();

        for (let i = startIndex; i < this.cities.length && results.length < limit; i++) {
            if (this.cities[i].name.toLowerCase().startsWith(prefixLower)) {
                results.push(this.cities[i]);
            } else {
                break;
            }
        }

        return results;
    }

    /**
     * Searches for cities with fuzzy matching
     * @param {string} query - The search query
     * @param {number} limit - Maximum number of results (default: 10)
     * @returns {Array} Array of matching city objects with relevance scores
     */
    searchCities(query, limit = 10) {
        if (!query) return [];

        const queryLower = query.toLowerCase();
        const results = [];

        // First, try exact match
        const exactMatch = this.searchCityExact(query);
        if (exactMatch) {
            results.push({ city: exactMatch, score: 100 });
        }

        // Then, try prefix matches
        const prefixMatches = this.searchCitiesByPrefix(query, limit);
        for (const city of prefixMatches) {
            if (!results.some(r => r.city.id === city.id)) {
                results.push({ city, score: 90 });
            }
        }

        // Finally, fuzzy search through all cities
        for (const city of this.cities) {
            if (results.length >= limit) break;

            const nameLower = city.name.toLowerCase();
            const stateLower = city.state?.toLowerCase() || '';

            // Skip if already in results
            if (results.some(r => r.city.id === city.id)) continue;

            // Check if query is contained in name or state
            if (nameLower.includes(queryLower)) {
                results.push({ city, score: 70 });
            } else if (stateLower.includes(queryLower)) {
                results.push({ city, score: 50 });
            }
        }

        // Sort by score and return
        return results
            .sort((a, b) => b.score - a.score)
            .slice(0, limit)
            .map(r => r.city);
    }

    /**
     * Searches for an attraction by exact name using binary search
     * @param {string} attractionName - The attraction name to search for
     * @returns {Object|null} The attraction object or null if not found
     */
    searchAttractionExact(attractionName) {
        const index = binarySearch(this.attractions, attractionName, (attr) => attr.name);
        return index !== -1 ? this.attractions[index] : null;
    }

    /**
     * Searches for attractions by name prefix
     * @param {string} prefix - The prefix to search for
     * @param {number} limit - Maximum number of results (default: 10)
     * @returns {Array} Array of matching attraction objects
     */
    searchAttractionsByPrefix(prefix, limit = 10) {
        if (!prefix) return [];

        const startIndex = binarySearchPrefix(this.attractions, prefix, (attr) => attr.name);
        const results = [];
        const prefixLower = prefix.toLowerCase();

        for (let i = startIndex; i < this.attractions.length && results.length < limit; i++) {
            if (this.attractions[i].name.toLowerCase().startsWith(prefixLower)) {
                results.push(this.attractions[i]);
            } else {
                break;
            }
        }

        return results;
    }

    /**
     * Searches for attractions with fuzzy matching
     * @param {string} query - The search query
     * @param {Object} filters - Optional filters
     * @param {string} filters.cityId - Filter by city ID
     * @param {string} filters.category - Filter by category
     * @param {number} filters.minRating - Minimum rating
     * @param {number} limit - Maximum number of results (default: 10)
     * @returns {Array} Array of matching attraction objects
     */
    searchAttractions(query, filters = {}, limit = 10) {
        let results = [];

        if (query) {
            const queryLower = query.toLowerCase();

            // Try exact match first
            const exactMatch = this.searchAttractionExact(query);
            if (exactMatch) {
                results.push({ attraction: exactMatch, score: 100 });
            }

            // Try prefix matches
            const prefixMatches = this.searchAttractionsByPrefix(query, limit);
            for (const attraction of prefixMatches) {
                if (!results.some(r => r.attraction.id === attraction.id)) {
                    results.push({ attraction, score: 90 });
                }
            }

            // Fuzzy search
            for (const attraction of this.attractions) {
                if (results.length >= limit * 2) break;

                if (results.some(r => r.attraction.id === attraction.id)) continue;

                const nameLower = attraction.name.toLowerCase();
                const categoryLower = attraction.category?.toLowerCase() || '';

                if (nameLower.includes(queryLower)) {
                    results.push({ attraction, score: 70 });
                } else if (categoryLower.includes(queryLower)) {
                    results.push({ attraction, score: 50 });
                }
            }

            results = results
                .sort((a, b) => b.score - a.score)
                .map(r => r.attraction);
        } else {
            results = [...this.attractions];
        }

        // Apply filters
        if (filters.cityId) {
            results = results.filter(a => a.cityId === filters.cityId);
        }

        if (filters.category) {
            results = results.filter(a => a.category === filters.category);
        }

        if (filters.minRating !== undefined) {
            results = results.filter(a => a.rating >= filters.minRating);
        }

        return results.slice(0, limit);
    }

    /**
     * Gets all unique categories from attractions
     * @returns {Array<string>} Array of unique categories
     */
    getCategories() {
        const categories = new Set();
        for (const attraction of this.attractions) {
            if (attraction.category) {
                categories.add(attraction.category);
            }
        }
        return Array.from(categories).sort();
    }

    /**
     * Gets all unique states from cities
     * @returns {Array<string>} Array of unique states
     */
    getStates() {
        const states = new Set();
        for (const city of this.cities) {
            if (city.state) {
                states.add(city.state);
            }
        }
        return Array.from(states).sort();
    }

    /**
     * Filters cities by state
     * @param {string} state - The state to filter by
     * @returns {Array} Array of cities in the state
     */
    getCitiesByState(state) {
        return this.cities.filter(city => city.state === state);
    }

    /**
     * Gets top-rated attractions across all cities
     * @param {number} limit - Maximum number of results (default: 10)
     * @returns {Array} Array of top-rated attractions
     */
    getTopRatedAttractions(limit = 10) {
        return [...this.attractions]
            .sort((a, b) => b.rating - a.rating)
            .slice(0, limit);
    }
}

// Create and export singleton instance
export const searchEngine = new SearchEngine();
