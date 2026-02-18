import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { WeatherProvider, useWeather } from './context/WeatherContext';
import Navbar from './components/Layout/Navbar';
import CurrentWeather from './components/Current/CurrentWeather';
import HistoricalWeather from './components/Historical/HistoricalWeather';
import MarineWeather from './components/Marine/MarineWeather';

const AppContent = () => {
    const { activeTab } = useWeather();

    return (
        <>
            <Navbar />
            <main className="main-content">
                {activeTab === 'current' && <CurrentWeather />}
                {activeTab === 'historical' && <HistoricalWeather />}
                {activeTab === 'marine' && <MarineWeather />}
            </main>
        </>
    );
};

const App = () => {
    return (
        <ThemeProvider>
            <WeatherProvider>
                <AppContent />
            </WeatherProvider>
        </ThemeProvider>
    );
};

export default App;
