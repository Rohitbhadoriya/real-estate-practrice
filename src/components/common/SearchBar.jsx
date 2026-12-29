import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Button, Dropdown } from 'react-bootstrap';
import { FaSearch, FaTimes } from 'react-icons/fa';
import { debounce } from 'lodash';
import propertyService from '../../services/propertyService';

const SearchBar = () => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const navigate = useNavigate();
  const searchRef = useRef(null);

  const debouncedSearch = debounce(async (searchQuery) => {
    if (searchQuery.length < 2) {
      setSuggestions([]);
      return;
    }

    try {
      const response = await propertyService.searchSuggestions(searchQuery);
      setSuggestions(response.data);
    } catch (error) {
      console.error('Search error:', error);
    }
  }, 300);

  useEffect(() => {
    debouncedSearch(query);
    return () => debouncedSearch.cancel();
  }, [query]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/properties?search=${encodeURIComponent(query)}`);
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion.title);
    navigate(`/properties/${suggestion._id}`);
    setShowSuggestions(false);
  };

  const handleClear = () => {
    setQuery('');
    setSuggestions([]);
    setShowSuggestions(false);
  };

  return (
    <div className="position-relative" ref={searchRef}>
      <Form onSubmit={handleSearch}>
        <div className="input-group input-group-lg shadow-sm">
          <Form.Control
            type="search"
            placeholder="Search properties, locations, amenities..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setShowSuggestions(true)}
            className="border-end-0"
            aria-label="Search properties"
          />
          
          {query && (
            <Button
              variant="outline-secondary"
              onClick={handleClear}
              aria-label="Clear search"
            >
              <FaTimes />
            </Button>
          )}
          
          <Button
            type="submit"
            variant="primary"
            className="px-4"
            aria-label="Search"
          >
            <FaSearch />
          </Button>
        </div>
      </Form>

      {/* Search Suggestions */}
      {showSuggestions && suggestions.length > 0 && (
        <div className="position-absolute top-100 start-0 end-0 mt-1 bg-white rounded shadow-lg border z-3">
          <div className="py-2">
            {suggestions.map((suggestion) => (
              <div
                key={suggestion._id}
                className="px-3 py-2 hover-bg-light cursor-pointer"
                onClick={() => handleSuggestionClick(suggestion)}
                role="button"
                tabIndex={0}
              >
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <div className="fw-semibold">{suggestion.title}</div>
                    <small className="text-muted">{suggestion.location.address}</small>
                  </div>
                  <div className="text-primary fw-semibold">
                    ${suggestion.price.toLocaleString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;