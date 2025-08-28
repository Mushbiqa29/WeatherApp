// WeatherCard.js
import React from 'react';

const WeatherCard = ({ data }) => {
  const {
    name,
    sys,
    main,
    weather,
    wind,
    visibility,
    clouds,
    dt
  } = data;

  const getWeatherIcon = (iconCode) => {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getBackgroundClass = () => {
    const mainWeather = weather[0].main.toLowerCase();
    if (mainWeather.includes('cloud')) return 'weather-card-cloudy';
    if (mainWeather.includes('rain')) return 'weather-card-rainy';
    if (mainWeather.includes('clear')) return 'weather-card-sunny';
    if (mainWeather.includes('snow')) return 'weather-card-snowy';
    return 'weather-card-default';
  };

  return (
    <div className={`weather-card ${getBackgroundClass()}`}>
      <div className="weather-card-header">
        <h2>{name}, {sys.country}</h2>
        <p className="weather-date">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
      </div>
      
      <div className="weather-main">
        <div className="temperature-section">
          <div className="current-temp">
            <span className="temp-value">{Math.round(main.temp)}</span>
            <span className="temp-unit">°C</span>
          </div>
          <div className="weather-condition">
            <img src={getWeatherIcon(weather[0].icon)} alt={weather[0].description} />
            <p>{weather[0].description}</p>
          </div>
        </div>
        
        <div className="weather-details">
          <div className="detail-row">
            <div className="detail-item">
              <span className="detail-label">Feels Like</span>
              <span className="detail-value">{Math.round(main.feels_like)}°C</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Humidity</span>
              <span className="detail-value">{main.humidity}%</span>
            </div>
          </div>
          
          <div className="detail-row">
            <div className="detail-item">
              <span className="detail-label">Wind Speed</span>
              <span className="detail-value">{wind.speed} m/s</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Pressure</span>
              <span className="detail-value">{main.pressure} hPa</span>
            </div>
          </div>
          
          <div className="detail-row">
            <div className="detail-item">
              <span className="detail-label">Visibility</span>
              <span className="detail-value">{(visibility / 1000).toFixed(1)} km</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Cloudiness</span>
              <span className="detail-value">{clouds.all}%</span>
            </div>
          </div>
          
          <div className="detail-row">
            <div className="detail-item">
              <span className="detail-label">Min Temp</span>
              <span className="detail-value">{Math.round(main.temp_min)}°C</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Max Temp</span>
              <span className="detail-value">{Math.round(main.temp_max)}°C</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;