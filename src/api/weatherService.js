// Weatherstack API Service
// Base URL uses http:// because free plan doesn't support HTTPS
const BASE_URL = 'http://api.weatherstack.com';
const API_KEY = 'f7c220e8da170261a8b57b907ae4db8e';

const buildUrl = (endpoint, params) => {
  const url = new URL(`${BASE_URL}/${endpoint}`);
  url.searchParams.set('access_key', API_KEY);
  Object.entries(params).forEach(([key, val]) => {
    if (val !== undefined && val !== null && val !== '') {
      url.searchParams.set(key, val);
    }
  });
  return url.toString();
};

const handleResponse = async (response) => {
  const data = await response.json();
  if (data.error) {
    throw new Error(data.error.info || 'API error occurred');
  }
  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }
  return data;
};

export const getCurrentWeather = async (query) => {
  const url = buildUrl('current', { query, units: 'm' });
  const response = await fetch(url);
  return handleResponse(response);
};

export const getHistoricalWeather = async (query, date) => {
  // date format: YYYY-MM-DD
  const url = buildUrl('historical', {
    query,
    historical_date: date,
    hourly: 1,
    interval: 3,
    units: 'm',
  });
  const response = await fetch(url);
  return handleResponse(response);
};

export const getMarineWeather = async (query) => {
  const url = buildUrl('marine', { query, units: 'm', tide: 'yes' });
  const response = await fetch(url);
  return handleResponse(response);
};

export const getLocationAutocomplete = async (query) => {
  const url = buildUrl('autocomplete', { query });
  const response = await fetch(url);
  return handleResponse(response);
};
