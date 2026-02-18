import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useWeather } from '../../context/WeatherContext';
import { getLocationAutocomplete } from '../../api/weatherService';

const LocationSearch = ({ onSearch }) => {
    const { location, setLocation } = useWeather();
    const [inputValue, setInputValue] = useState(location);
    const [suggestions, setSuggestions] = useState([]);
    const [showDropdown, setShowDropdown] = useState(false);
    const [isLoadingSuggestions, setIsLoadingSuggestions] = useState(false);
    const debounceRef = useRef(null);
    const wrapperRef = useRef(null);

    // Close dropdown on outside click
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
                setShowDropdown(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const fetchSuggestions = useCallback(async (query) => {
        if (query.length < 2) {
            setSuggestions([]);
            setShowDropdown(false);
            return;
        }
        setIsLoadingSuggestions(true);
        try {
            const data = await getLocationAutocomplete(query);
            if (data.results && data.results.length > 0) {
                setSuggestions(data.results.slice(0, 6));
                setShowDropdown(true);
            } else {
                setSuggestions([]);
                setShowDropdown(false);
            }
        } catch {
            setSuggestions([]);
            setShowDropdown(false);
        } finally {
            setIsLoadingSuggestions(false);
        }
    }, []);

    const handleInputChange = (e) => {
        const val = e.target.value;
        setInputValue(val);
        clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => fetchSuggestions(val), 350);
    };

    const handleSelectSuggestion = (suggestion) => {
        const name = `${suggestion.name}, ${suggestion.country}`;
        setInputValue(name);
        setLocation(name);
        setShowDropdown(false);
        setSuggestions([]);
        if (onSearch) onSearch(name);
    };

    const handleSearch = () => {
        if (!inputValue.trim()) return;
        setLocation(inputValue.trim());
        setShowDropdown(false);
        if (onSearch) onSearch(inputValue.trim());
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') handleSearch();
        if (e.key === 'Escape') setShowDropdown(false);
    };

    return (
        <div className="search-section">
            <div className="search-wrapper" ref={wrapperRef}>
                <div className="search-input-container">
                    <span className="search-icon">📍</span>
                    <input
                        id="location-search-input"
                        type="text"
                        className="search-input"
                        placeholder="Search city, coordinates, or landmark..."
                        value={inputValue}
                        onChange={handleInputChange}
                        onKeyDown={handleKeyDown}
                        autoComplete="off"
                    />
                    <button
                        className="search-btn"
                        onClick={handleSearch}
                        disabled={!inputValue.trim()}
                        id="search-submit-btn"
                    >
                        Search
                    </button>
                </div>

                {showDropdown && suggestions.length > 0 && (
                    <div className="autocomplete-dropdown">
                        {suggestions.map((s, i) => (
                            <div
                                key={i}
                                className="autocomplete-item"
                                onClick={() => handleSelectSuggestion(s)}
                                id={`autocomplete-item-${i}`}
                            >
                                <span className="autocomplete-item-icon">📍</span>
                                <span className="autocomplete-item-name">{s.name}</span>
                                <span className="autocomplete-item-sub">{s.region && `${s.region}, `}{s.country}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default LocationSearch;
