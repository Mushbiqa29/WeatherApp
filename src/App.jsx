// App.js (Main Component)
import React, { useState, useEffect } from 'react';
import WeatherCard from './WeatherCard';
import SearchBar from './SearchBar';
import VideoBackground from './VideoBackground';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';
import './App.css';

const App = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastSearches, setLastSearches] = useState([]);

  const API_KEY = '58520dbe9752a19d53ef113a4d76ebca';

  const fetchWeatherData = async (cityName) => {
    if (!cityName.trim()) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
      );
      
      if (!response.ok) {
        throw new Error('City not found. Please try again.');
      }
      
      const data = await response.json();
      setWeatherData(data);
      
      // Add to last searches if not already present
      setLastSearches(prev => {
        const updated = [cityName, ...prev.filter(item => item !== cityName)];
        return updated.slice(0, 5); // Keep only last 5 searches
      });
      
    } catch (err) {
      setError(err.message);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  // Get user's location weather on first load
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`)
            .then(response => response.json())
            .then(data => {
              setWeatherData(data);
              if (data.name) {
                setLastSearches(prev => [data.name, ...prev.slice(0, 4)]);
              }
            })
            .catch(() => {
              // Silently fail - user can still search manually
            });
        },
        () => {
          // Silently fail if user denies location access
        }
      );
    }
  }, []);

  return (
    <div className="app">
      <VideoBackground />
      <div className="app-overlay"></div>
      
      <div className="app-content">
        <header className="app-header">
          <h1>Global Weather Intelligence</h1>
          <p>Accurate forecasts for any location worldwide</p>
        </header>
        
        <SearchBar onSearch={fetchWeatherData} lastSearches={lastSearches} />
        
        {loading && <LoadingSpinner />}
        
        {error && <ErrorMessage message={error} onRetry={() => fetchWeatherData(lastSearches[0] || 'London')} />}
        
        {weatherData && !loading && <WeatherCard data={weatherData} />}
        
        <footer className="app-footer">
          <p>Data provided by OpenWeatherMap • {new Date().getFullYear()} Weather Prediction System</p>
        </footer>
      </div>
    </div>
  );
};

export default App;