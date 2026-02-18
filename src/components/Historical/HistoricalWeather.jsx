import React, { useState } from 'react';
import { getHistoricalWeather } from '../../api/weatherService';
import { useWeather } from '../../context/WeatherContext';
import GlassCard from '../Common/GlassCard';
import { LoadingSpinner, ErrorMessage, EmptyState } from '../Common/States';
import { getWeatherIcon, formatTime } from '../Common/WeatherUtils';
import LocationSearch from '../Search/LocationSearch';

// Get yesterday's date as max for the date picker
const getYesterday = () => {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return d.toISOString().split('T')[0];
};

// Get a date 30 days ago as a reasonable default
const getDefaultDate = () => {
    const d = new Date();
    d.setDate(d.getDate() - 7);
    return d.toISOString().split('T')[0];
};

const HistoricalWeather = () => {
    const { location } = useWeather();
    const [selectedDate, setSelectedDate] = useState(getDefaultDate());
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [fetchedLocation, setFetchedLocation] = useState('');

    const fetchHistorical = async (loc, date) => {
        const queryLoc = loc || location;
        if (!queryLoc || !date) return;
        setLoading(true);
        setError(null);
        try {
            const result = await getHistoricalWeather(queryLoc, date);
            setData(result);
            setFetchedLocation(queryLoc);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleFetch = () => fetchHistorical(location, selectedDate);

    // Get the historical day data
    const historicalDay = data?.historical?.[selectedDate];
    const hourly = historicalDay?.hourly || [];

    return (
        <div className="fade-in">
            <div className="page-header">
                <h1 className="page-title">Historical Weather</h1>
                <p className="page-subtitle">Past weather conditions for any date and location</p>
            </div>

            <LocationSearch onSearch={(loc) => fetchHistorical(loc, selectedDate)} />

            <div className="historical-controls">
                <div className="date-picker-wrapper">
                    <span className="date-picker-label">📅 Date</span>
                    <input
                        id="historical-date-input"
                        type="date"
                        className="date-input"
                        value={selectedDate}
                        max={getYesterday()}
                        min="2008-07-01"
                        onChange={(e) => setSelectedDate(e.target.value)}
                    />
                </div>
                <button
                    className="fetch-btn"
                    onClick={handleFetch}
                    disabled={!location || !selectedDate || loading}
                    id="fetch-historical-btn"
                >
                    {loading ? 'Loading...' : 'Fetch Data'}
                </button>
            </div>

            {loading && <LoadingSpinner text="Fetching historical weather..." />}

            {error && !loading && (
                <GlassCard>
                    <ErrorMessage title="Failed to load historical data" message={error} />
                </GlassCard>
            )}

            {!loading && !error && !data && (
                <GlassCard>
                    <EmptyState
                        icon="📅"
                        title="Select a location and date"
                        subtitle="Historical data is available from July 2008 onwards"
                    />
                </GlassCard>
            )}

            {!loading && !error && data && historicalDay && (
                <>
                    {/* Location info */}
                    <GlassCard className="location-info-bar glass-card-sm fade-in">
                        <div className="location-info-item">📍 <strong>{data.location?.name}, {data.location?.country}</strong></div>
                        <div className="location-info-item">📅 Date: <strong>{selectedDate}</strong></div>
                        <div className="location-info-item">🌡️ Avg Temp: <strong>{historicalDay.avgtemp}°C</strong></div>
                        <div className="location-info-item">🌡️ Min/Max: <strong>{historicalDay.mintemp}°C / {historicalDay.maxtemp}°C</strong></div>
                    </GlassCard>

                    {/* Daily summary stats */}
                    <div className="historical-summary">
                        {[
                            { icon: '🌡️', label: 'Avg Temp', value: historicalDay.avgtemp, unit: '°C' },
                            { icon: '🌡️', label: 'Min Temp', value: historicalDay.mintemp, unit: '°C' },
                            { icon: '🌡️', label: 'Max Temp', value: historicalDay.maxtemp, unit: '°C' },
                            { icon: '💧', label: 'Total Precip', value: historicalDay.totalsnow || historicalDay.totalprecip || 0, unit: 'mm' },
                            { icon: '☀️', label: 'UV Index', value: historicalDay.uvIndex, unit: '' },
                            { icon: '🌅', label: 'Sunrise', value: historicalDay.astro?.sunrise || '—', unit: '' },
                            { icon: '🌇', label: 'Sunset', value: historicalDay.astro?.sunset || '—', unit: '' },
                            { icon: '🌙', label: 'Moonrise', value: historicalDay.astro?.moonrise || '—', unit: '' },
                        ].map((item, i) => (
                            <GlassCard key={i} className="stat-card glass-card-sm fade-in">
                                <div className="stat-label"><span>{item.icon}</span>{item.label}</div>
                                <div className="stat-value">{item.value}<span className="stat-unit"> {item.unit}</span></div>
                            </GlassCard>
                        ))}
                    </div>

                    {/* Hourly breakdown */}
                    {hourly.length > 0 && (
                        <GlassCard className="fade-in" style={{ padding: 0, overflow: 'hidden' }}>
                            <div style={{ padding: '20px 24px 12px' }}>
                                <div className="section-title">⏱️ Hourly Breakdown</div>
                            </div>
                            <div className="hourly-table-wrapper">
                                <table className="hourly-table">
                                    <thead>
                                        <tr>
                                            <th>Time</th>
                                            <th>Condition</th>
                                            <th>Temp (°C)</th>
                                            <th>Feels Like</th>
                                            <th>Humidity</th>
                                            <th>Wind (km/h)</th>
                                            <th>Precip (mm)</th>
                                            <th>Visibility</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {hourly.map((h, i) => (
                                            <tr key={i}>
                                                <td>{formatTime(h.time)}</td>
                                                <td>
                                                    {getWeatherIcon(h.weather_code)}{' '}
                                                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.8125rem' }}>
                                                        {h.weather_descriptions?.[0] || '—'}
                                                    </span>
                                                </td>
                                                <td><strong>{h.temperature}°</strong></td>
                                                <td>{h.feelslike}°</td>
                                                <td>{h.humidity}%</td>
                                                <td>{h.wind_speed} {h.wind_dir}</td>
                                                <td>{h.precip}</td>
                                                <td>{h.visibility} km</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </GlassCard>
                    )}
                </>
            )}

            {!loading && !error && data && !historicalDay && (
                <GlassCard>
                    <ErrorMessage
                        title="No data for this date"
                        message={`Historical data for ${selectedDate} is not available. Try a different date.`}
                    />
                </GlassCard>
            )}
        </div>
    );
};

export default HistoricalWeather;
