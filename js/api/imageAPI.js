// Image API with Unsplash integration and smart caching

const UNSPLASH_ACCESS_KEY = 'iQWjV6QPlBfwLOVHBl9J0NtTfqc4D5YD2gpDhXRcKH8'; // Replace with actual key
const CACHE_KEY = 'smartcity_image_cache';
const CACHE_EXPIRY = 7 * 24 * 60 * 60 * 1000; // 7 days

// Fallback placeholder images
const PLACEHOLDER_IMAGES = {
    city: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800',
    monument: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800',
    nature: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
    religious: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800',
    fort: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800',
    default: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800'
};

export class ImageAPI {
    constructor() {
        this.cache = this._loadCache();
    }

    // Load image cache from localStorage
    _loadCache() {
        try {
            const data = localStorage.getItem(CACHE_KEY);
            if (!data) return {};

            const cache = JSON.parse(data);
            const now = Date.now();

            // Remove expired entries
            for (const key in cache) {
                if (now - cache[key].timestamp > CACHE_EXPIRY) {
                    delete cache[key];
                }
            }

            return cache;
        } catch (error) {
            console.error('Error loading image cache:', error);
            return {};
        }
    }

    // Save image cache to localStorage
    _saveCache() {
        try {
            localStorage.setItem(CACHE_KEY, JSON.stringify(this.cache));
        } catch (error) {
            console.error('Error saving image cache:', error);
        }
    }

    // Get cached image URL
    getCachedImage(query) {
        const cached = this.cache[query];
        if (cached && Date.now() - cached.timestamp < CACHE_EXPIRY) {
            return cached.url;
        }
        return null;
    }

    // Cache image URL
    cacheImage(query, url) {
        this.cache[query] = {
            url,
            timestamp: Date.now()
        };
        this._saveCache();
    }

    // Fetch image from Unsplash API
    async fetchFromUnsplash(query) {
        try {
            const response = await fetch(
                `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=1&client_id=${UNSPLASH_ACCESS_KEY}`
            );

            if (!response.ok) throw new Error('Unsplash API error');

            const data = await response.json();

            if (data.results && data.results.length > 0) {
                return data.results[0].urls.regular;
            }

            return null;
        } catch (error) {
            console.error('Error fetching from Unsplash:', error);
            return null;
        }
    }

    // Get placeholder image based on category
    getPlaceholder(category = 'default') {
        const categoryLower = category.toLowerCase();
        return PLACEHOLDER_IMAGES[categoryLower] || PLACEHOLDER_IMAGES.default;
    }

    // Main method to fetch image
    async fetchImage(query, category = 'default') {
        // Check cache first
        const cached = this.getCachedImage(query);
        if (cached) return cached;

        // Try to fetch from Unsplash
        const url = await this.fetchFromUnsplash(query);

        if (url) {
            this.cacheImage(query, url);
            return url;
        }

        // Return placeholder if fetch fails
        const placeholder = this.getPlaceholder(category);
        this.cacheImage(query, placeholder);
        return placeholder;
    }

    // Fetch city image
    async fetchCityImage(cityName) {
        return this.fetchImage(`${cityName} India city`, 'city');
    }

    // Fetch attraction image
    async fetchAttractionImage(attractionName, category = 'default') {
        return this.fetchImage(`${attractionName} India`, category);
    }

    // Preload images for multiple items
    async preloadImages(items, type = 'city') {
        const promises = items.map(item => {
            if (type === 'city') {
                return this.fetchCityImage(item.name);
            } else {
                return this.fetchAttractionImage(item.name, item.category);
            }
        });

        return Promise.all(promises);
    }

    // Clear cache
    clearCache() {
        this.cache = {};
        localStorage.removeItem(CACHE_KEY);
    }

    // Get cache statistics
    getCacheStats() {
        const entries = Object.keys(this.cache).length;
        const size = new Blob([JSON.stringify(this.cache)]).size;

        return {
            entries,
            sizeKB: Math.round(size / 1024)
        };
    }
}

// Create and export singleton instance
export const imageAPI = new ImageAPI();
