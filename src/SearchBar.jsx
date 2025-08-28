// SearchBar.js
import React, { useState } from 'react';
import {FaSearch} from 'react-icons/fa'
const SearchBar = ({ onSearch, lastSearches }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
    setQuery('');
  };

  return (
    <div className="search-container">
      <form onSubmit={handleSubmit} className="search-form">
        <div className="search-input-group">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter city name..."
            className="search-input"
          />
          <button type="submit" className="search-button">
            <FaSearch/>
          </button>
        </div>
      </form>
      
      {lastSearches.length > 0 && (
        <div className="recent-searches">
          <span>Recent: </span>
          {lastSearches.map((city, index) => (
            <button
              key={index}
              onClick={() => onSearch(city)}
              className="recent-search-btn"
            >
              {city}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;