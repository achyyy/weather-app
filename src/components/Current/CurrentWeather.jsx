import React, { useState, useEffect } from 'react';
import { getCurrentWeather } from '../../api/weatherService';
import { useWeather } from '../../context/WeatherContext';
import GlassCard from '../Common/GlassCard';
import { LoadingSpinner, ErrorMessage, EmptyState } from '../Common/States';
import { getWeatherIcon, getUVLabel } from '../Common/WeatherUtils';
import LocationSearch from '../Search/LocationSearch';

const StatCard = ({ icon, label, value, unit, extra }) => (
    <GlassCard className="stat-card glass-card-sm fade-in">
        <div className="stat-label"><span>{icon}</span>{label}</div>
        <div className="stat-value">
            {value}<span className="stat-unit"> {unit}</span>
        </div>
        {extra && <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginTop: 2 }}>{extra}</div>}
    </GlassCard>
);

const CurrentWeather = () => {
    const { location } = useWeather();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchWeather = async (loc) => {
        if (!loc) return;
        setLoading(true);
        setError(null);
        try {
            const result = await getCurrentWeather(loc);
            setData(result);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (location) fetchWeather(location);
    }, [location]);

    const uvInfo = data ? getUVLabel(data.current?.uv_index || 0) : null;

    return (
        <div className="fade-in">
            <div className="page-header">
                <h1 className="page-title">Current Weather</h1>
                <p className="page-subtitle">Real-time weather conditions for any location</p>
            </div>

            <LocationSearch onSearch={fetchWeather} />

            {loading && <LoadingSpinner text="Fetching current weather..." />}

            {error && !loading && (
                <GlassCard>
                    <ErrorMessage title="Failed to load weather" message={error} />
                </GlassCard>
            )}

            {!loading && !error && !data && (
                <GlassCard>
                    <EmptyState
                        icon="🌍"
                        title="Search for a location to see current weather"
                        subtitle="Try searching for a city name, coordinates, or landmark"
                    />
                </GlassCard>
            )}

            {!loading && !error && data && (
                <>
                    {/* Hero Card */}
                    <GlassCard className="current-weather-hero fade-in">
                        <div>
                            <div className="current-location">
                                📍 {data.location?.name}, {data.location?.region && `${data.location.region}, `}{data.location?.country}
                            </div>
                            <div className="current-temp">
                                {data.current?.temperature}<sup>°C</sup>
                            </div>
                            <div className="current-description">
                                {data.current?.weather_descriptions?.[0] || '—'}
                            </div>
                            <div className="current-feels">
                                Feels like {data.current?.feelslike}°C
                            </div>
                        </div>
                        <div className="current-weather-icon">
                            {getWeatherIcon(data.current?.weather_code)}
                        </div>
                    </GlassCard>

                    {/* Location info bar */}
                    <GlassCard className="location-info-bar glass-card-sm fade-in">
                        <div className="location-info-item">🕐 Local time: <strong>{data.location?.localtime?.split(' ')[1] || '—'}</strong></div>
                        <div className="location-info-item">📅 Date: <strong>{data.location?.localtime?.split(' ')[0] || '—'}</strong></div>
                        <div className="location-info-item">🌐 Timezone: <strong>{data.location?.timezone_id || '—'}</strong></div>
                        <div className="location-info-item">📡 Observation: <strong>{data.current?.observation_time || '—'} UTC</strong></div>
                    </GlassCard>

                    {/* Stats grid */}
                    <div className="stats-grid">
                        <StatCard icon="💧" label="Humidity" value={data.current?.humidity} unit="%" />
                        <StatCard icon="💨" label="Wind Speed" value={data.current?.wind_speed} unit="km/h" extra={`Direction: ${data.current?.wind_dir || '—'}`} />
                        <StatCard icon="🌡️" label="Pressure" value={data.current?.pressure} unit="mb" />
                        <StatCard icon="👁️" label="Visibility" value={data.current?.visibility} unit="km" />
                        <StatCard icon="☀️" label="UV Index" value={data.current?.uv_index} unit="" extra={uvInfo?.label} />
                        <StatCard icon="☁️" label="Cloud Cover" value={data.current?.cloudcover} unit="%" />
                        <StatCard icon="🌬️" label="Wind Gust" value={data.current?.wind_degree} unit="°" extra={`Gust: ${data.current?.wind_speed} km/h`} />
                        <StatCard icon="🌫️" label="Precip." value={data.current?.precip} unit="mm" />
                    </div>
                </>
            )}
        </div>
    );
};

export default CurrentWeather;
