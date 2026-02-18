import React, { useState } from 'react';
import { getMarineWeather } from '../../api/weatherService';
import { useWeather } from '../../context/WeatherContext';
import GlassCard from '../Common/GlassCard';
import { LoadingSpinner, ErrorMessage, EmptyState } from '../Common/States';
import LocationSearch from '../Search/LocationSearch';

const MarineStatCard = ({ icon, label, value, unit }) => (
    <GlassCard className="marine-stat-card glass-card-sm fade-in">
        <div className="marine-icon">{icon}</div>
        <div className="marine-label">{label}</div>
        <div className="marine-value">
            {value ?? '—'}<span className="marine-unit"> {unit}</span>
        </div>
    </GlassCard>
);

const MarineWeather = () => {
    const { location } = useWeather();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchMarine = async (loc) => {
        const queryLoc = loc || location;
        if (!queryLoc) return;
        setLoading(true);
        setError(null);
        try {
            const result = await getMarineWeather(queryLoc);
            setData(result);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    // Marine data is nested under the date key in data.weather
    const marineDay = data?.weather?.[0];
    const hourlyMarine = marineDay?.hourly?.[0] || {};
    const tides = marineDay?.tides?.[0]?.tide_data || [];

    return (
        <div className="fade-in">
            <div className="page-header">
                <h1 className="page-title">Marine Weather</h1>
                <p className="page-subtitle">Ocean and coastal weather conditions including wave and tide data</p>
            </div>

            <LocationSearch onSearch={fetchMarine} />

            {loading && <LoadingSpinner text="Fetching marine weather..." />}

            {error && !loading && (
                <GlassCard>
                    <ErrorMessage
                        title="Failed to load marine data"
                        message={error + ' — Note: Marine data may not be available for inland locations.'}
                    />
                </GlassCard>
            )}

            {!loading && !error && !data && (
                <GlassCard>
                    <EmptyState
                        icon="🌊"
                        title="Search for a coastal location"
                        subtitle="Marine weather includes wave height, period, direction, and tide information"
                    />
                </GlassCard>
            )}

            {!loading && !error && data && (
                <>
                    {/* Location info */}
                    <GlassCard className="location-info-bar glass-card-sm fade-in">
                        <div className="location-info-item">📍 <strong>{data.nearest_area?.[0]?.areaName?.[0]?.value || location}</strong></div>
                        <div className="location-info-item">🌐 <strong>{data.nearest_area?.[0]?.country?.[0]?.value || '—'}</strong></div>
                        <div className="location-info-item">📅 Date: <strong>{marineDay?.date || '—'}</strong></div>
                    </GlassCard>

                    {/* Marine stats grid */}
                    <div className="marine-grid">
                        <MarineStatCard icon="🌊" label="Wave Height" value={hourlyMarine.sigHeight_m} unit="m" />
                        <MarineStatCard icon="⏱️" label="Wave Period" value={hourlyMarine.swellPeriod_secs} unit="s" />
                        <MarineStatCard icon="🧭" label="Wave Direction" value={hourlyMarine.swellDir} unit="°" />
                        <MarineStatCard icon="💨" label="Wind Speed" value={hourlyMarine.windspeedKmph} unit="km/h" />
                        <MarineStatCard icon="🌬️" label="Wind Direction" value={hourlyMarine.winddir16Point} unit="" />
                        <MarineStatCard icon="🌡️" label="Water Temp" value={hourlyMarine.waterTemp_C} unit="°C" />
                        <MarineStatCard icon="📊" label="Swell Height" value={hourlyMarine.swellHeight_m} unit="m" />
                        <MarineStatCard icon="🌀" label="Swell Dir" value={hourlyMarine.swellDir16Point} unit="" />
                    </div>

                    {/* Hourly marine breakdown */}
                    {marineDay?.hourly?.length > 0 && (
                        <GlassCard className="fade-in" style={{ padding: 0, overflow: 'hidden', marginBottom: 'var(--space-lg)' }}>
                            <div style={{ padding: '20px 24px 12px' }}>
                                <div className="section-title">⏱️ Hourly Marine Conditions</div>
                            </div>
                            <div className="hourly-table-wrapper">
                                <table className="hourly-table">
                                    <thead>
                                        <tr>
                                            <th>Time</th>
                                            <th>Wave Height</th>
                                            <th>Wave Period</th>
                                            <th>Swell Height</th>
                                            <th>Wind Speed</th>
                                            <th>Wind Dir</th>
                                            <th>Water Temp</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {marineDay.hourly.map((h, i) => (
                                            <tr key={i}>
                                                <td>{h.time === '0' ? '12:00 AM' : `${String(parseInt(h.time) / 100).padStart(2, '0')}:00`}</td>
                                                <td><strong>{h.sigHeight_m} m</strong></td>
                                                <td>{h.swellPeriod_secs} s</td>
                                                <td>{h.swellHeight_m} m</td>
                                                <td>{h.windspeedKmph} km/h</td>
                                                <td>{h.winddir16Point}</td>
                                                <td>{h.waterTemp_C}°C</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </GlassCard>
                    )}

                    {/* Tide information */}
                    {tides.length > 0 && (
                        <div className="tide-section fade-in">
                            <div className="section-title">🌊 Tide Information</div>
                            <div className="tide-grid">
                                {tides.map((tide, i) => (
                                    <GlassCard key={i} className="tide-card glass-card-sm">
                                        <div className="tide-type">{tide.tide_type === 'HIGH' ? '⬆️ High Tide' : '⬇️ Low Tide'}</div>
                                        <div className="tide-time">{tide.tideTime}</div>
                                        <div className="tide-height">{tide.tideHeight_mt} m</div>
                                    </GlassCard>
                                ))}
                            </div>
                        </div>
                    )}

                    {tides.length === 0 && !loading && (
                        <GlassCard className="glass-card-sm">
                            <div className="empty-container" style={{ padding: 'var(--space-lg)' }}>
                                <div className="empty-icon" style={{ fontSize: '1.5rem' }}>🌊</div>
                                <p className="empty-subtitle">Tide data not available for this location</p>
                            </div>
                        </GlassCard>
                    )}
                </>
            )}
        </div>
    );
};

export default MarineWeather;
