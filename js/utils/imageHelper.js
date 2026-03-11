// Add placeholder image helper to home.js
function getPlaceholderImage(cityName, width = 400, height = 300) {
  const colors = ['667eea', '764ba2', '4facfe', '00f2fe', 'f093fb', '4facfe'];
  const color = colors[cityName.length % colors.length];
  const initials = cityName.substring(0, 2).toUpperCase();
  return `https://via.placeholder.com/${width}x${height}/${color}/ffffff?text=${initials}`;
}

export { getPlaceholderImage };
