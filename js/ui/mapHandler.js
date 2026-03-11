// Map Handler for Leaflet.js integration

export class MapHandler {
    constructor() {
        this.map = null;
        this.markers = [];
        this.routeLayer = null;
    }

    // Initialize map with center coordinates
    initMap(containerId, lat, lng, zoom = 13) {
        if (this.map) {
            this.map.remove();
        }

        this.map = L.map(containerId).setView([lat, lng], zoom);

        // Add OpenStreetMap tiles
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 19
        }).addTo(this.map);

        return this.map;
    }

    // Add marker to map
    addMarker(lat, lng, title, description = '', iconColor = 'blue') {
        if (!this.map) return null;

        const marker = L.marker([lat, lng], {
            title: title
        }).addTo(this.map);

        if (description) {
            marker.bindPopup(`<b>${title}</b><br>${description}`);
        }

        this.markers.push(marker);
        return marker;
    }

    // Add multiple markers
    addMarkers(locations) {
        locations.forEach(loc => {
            this.addMarker(
                loc.lat,
                loc.lng,
                loc.name,
                loc.description,
                loc.iconColor
            );
        });
    }

    // Clear all markers
    clearMarkers() {
        this.markers.forEach(marker => {
            this.map.removeLayer(marker);
        });
        this.markers = [];
    }

    // Draw route between points (polyline)
    drawRoute(points, color = '#3388ff', weight = 4) {
        if (!this.map) return null;

        // Remove existing route
        if (this.routeLayer) {
            this.map.removeLayer(this.routeLayer);
        }

        // Create polyline
        const latLngs = points.map(p => [p.lat, p.lng]);
        this.routeLayer = L.polyline(latLngs, {
            color: color,
            weight: weight,
            opacity: 0.7
        }).addTo(this.map);

        return this.routeLayer;
    }

    // Fit map bounds to show all markers
    fitBounds(padding = 50) {
        if (!this.map || this.markers.length === 0) return;

        const group = L.featureGroup(this.markers);
        this.map.fitBounds(group.getBounds().pad(padding / 100));
    }

    // Set map view to specific location
    setView(lat, lng, zoom = 13) {
        if (this.map) {
            this.map.setView([lat, lng], zoom);
        }
    }

    // Add circle overlay
    addCircle(lat, lng, radius, color = '#3388ff') {
        if (!this.map) return null;

        const circle = L.circle([lat, lng], {
            color: color,
            fillColor: color,
            fillOpacity: 0.2,
            radius: radius
        }).addTo(this.map);

        return circle;
    }

    // Destroy map instance
    destroy() {
        if (this.map) {
            this.map.remove();
            this.map = null;
            this.markers = [];
            this.routeLayer = null;
        }
    }

    // Get map instance
    getMap() {
        return this.map;
    }
}

// Create and export singleton instance
export const mapHandler = new MapHandler();
