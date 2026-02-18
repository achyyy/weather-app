import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import { useWeather } from '../../context/WeatherContext';

const tabs = [
    { id: 'current', label: 'Current', icon: '🌤️' },
    { id: 'historical', label: 'Historical', icon: '📅' },
    { id: 'marine', label: 'Marine', icon: '🌊' },
];

const Navbar = () => {
    const { theme, toggleTheme } = useTheme();
    const { activeTab, setActiveTab } = useWeather();

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <span className="navbar-brand-icon">🌐</span>
                <span className="navbar-brand-text">WeatherGlass</span>
            </div>

            <div className="navbar-tabs">
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
                        onClick={() => setActiveTab(tab.id)}
                        id={`tab-${tab.id}`}
                    >
                        <span className="nav-tab-icon">{tab.icon}</span>
                        {tab.label}
                    </button>
                ))}
            </div>

            <div className="navbar-actions">
                <button
                    className="theme-toggle"
                    onClick={toggleTheme}
                    title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                    id="theme-toggle-btn"
                    aria-label="Toggle theme"
                >
                    {theme === 'dark' ? '☀️' : '🌙'}
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
