// Maps Weatherstack weather codes to emoji icons
// https://weatherstack.com/site_resources/weatherstack-weather-condition-codes.zip

const weatherIcons = {
    // Sunny / Clear
    113: '☀️',
    // Partly Cloudy
    116: '⛅',
    // Cloudy
    119: '🌥️',
    // Overcast
    122: '☁️',
    // Mist
    143: '🌫️',
    // Patchy rain possible
    176: '🌦️',
    // Patchy snow possible
    179: '🌨️',
    // Patchy sleet possible
    182: '🌧️',
    // Patchy freezing drizzle possible
    185: '🌧️',
    // Thundery outbreaks possible
    200: '⛈️',
    // Blowing snow
    227: '❄️',
    // Blizzard
    230: '🌨️',
    // Fog
    248: '🌫️',
    // Freezing fog
    260: '🌫️',
    // Patchy light drizzle
    263: '🌦️',
    // Light drizzle
    266: '🌧️',
    // Freezing drizzle
    281: '🌧️',
    // Heavy freezing drizzle
    284: '🌧️',
    // Patchy light rain
    293: '🌦️',
    // Light rain
    296: '🌧️',
    // Moderate rain at times
    299: '🌧️',
    // Moderate rain
    302: '🌧️',
    // Heavy rain at times
    305: '🌧️',
    // Heavy rain
    308: '🌧️',
    // Light freezing rain
    311: '🌧️',
    // Moderate or heavy freezing rain
    314: '🌧️',
    // Light sleet
    317: '🌧️',
    // Moderate or heavy sleet
    320: '🌧️',
    // Patchy light snow
    323: '🌨️',
    // Light snow
    326: '❄️',
    // Patchy moderate snow
    329: '❄️',
    // Moderate snow
    332: '❄️',
    // Patchy heavy snow
    335: '❄️',
    // Heavy snow
    338: '❄️',
    // Ice pellets
    350: '🌨️',
    // Light rain shower
    353: '🌦️',
    // Moderate or heavy rain shower
    356: '🌧️',
    // Torrential rain shower
    359: '⛈️',
    // Light sleet showers
    362: '🌧️',
    // Moderate or heavy sleet showers
    365: '🌧️',
    // Light snow showers
    368: '🌨️',
    // Moderate or heavy snow showers
    371: '❄️',
    // Light showers of ice pellets
    374: '🌨️',
    // Moderate or heavy showers of ice pellets
    377: '🌨️',
    // Patchy light rain with thunder
    386: '⛈️',
    // Moderate or heavy rain with thunder
    389: '⛈️',
    // Patchy light snow with thunder
    392: '⛈️',
    // Moderate or heavy snow with thunder
    395: '⛈️',
};

export const getWeatherIcon = (code) => {
    return weatherIcons[code] || '🌤️';
};

export const getWindDirection = (degrees) => {
    const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    const index = Math.round(degrees / 22.5) % 16;
    return dirs[index];
};

export const formatTime = (timeStr) => {
    // timeStr can be "0" (midnight), "300" (3am), "1200" (noon), etc.
    const padded = String(timeStr).padStart(4, '0');
    const hours = parseInt(padded.slice(0, 2), 10);
    const minutes = padded.slice(2);
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const h = hours % 12 || 12;
    return `${h}:${minutes} ${ampm}`;
};

export const getUVLabel = (uv) => {
    if (uv <= 2) return { label: 'Low', color: 'var(--success)' };
    if (uv <= 5) return { label: 'Moderate', color: 'var(--warning)' };
    if (uv <= 7) return { label: 'High', color: '#f97316' };
    if (uv <= 10) return { label: 'Very High', color: 'var(--error)' };
    return { label: 'Extreme', color: '#9333ea' };
};
