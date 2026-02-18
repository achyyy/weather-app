import React from 'react';

export const LoadingSpinner = ({ text = 'Loading...' }) => (
    <div className="loading-container">
        <div className="spinner" />
        <p className="loading-text">{text}</p>
    </div>
);

export const ErrorMessage = ({ title = 'Something went wrong', message }) => (
    <div className="error-container">
        <div className="error-icon">⚠️</div>
        <p className="error-title">{title}</p>
        {message && <p className="error-message">{message}</p>}
    </div>
);

export const EmptyState = ({ icon = '🌤️', title, subtitle }) => (
    <div className="empty-container">
        <div className="empty-icon">{icon}</div>
        <p className="empty-title">{title}</p>
        {subtitle && <p className="empty-subtitle">{subtitle}</p>}
    </div>
);
