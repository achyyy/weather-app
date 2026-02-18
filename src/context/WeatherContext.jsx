import React, { createContext, useContext, useState } from 'react';

const WeatherContext = createContext();

export const WeatherProvider = ({ children }) => {
    const [location, setLocation] = useState('');
    const [activeTab, setActiveTab] = useState('current');

    return (
        <WeatherContext.Provider value={{ location, setLocation, activeTab, setActiveTab }}>
            {children}
        </WeatherContext.Provider>
    );
};

export const useWeather = () => useContext(WeatherContext);
