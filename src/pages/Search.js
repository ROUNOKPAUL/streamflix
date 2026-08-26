import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import MovieCard from '../components/MovieCard';
import Loader from '../components/Loader';
import { searchTVShows } from '../services/api';
import './Search.css';

function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSearchResults = async () => {
      if (!query) {
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        const data = await searchTVShows(query);
        setResults(data);
      } catch (error) {
        console.error('Error searching:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSearchResults();
  }, [query]);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="search-page">
      <div className="page-header">
        <h1>Search Results</h1>
        <p>Showing results for: "{query}"</p>
      </div>
      
      {results.length > 0 ? (
        <div className="search-grid">
          {results.map(item => (
            <MovieCard key={item.id} item={item} type="tv" />
          ))}
        </div>
      ) : (
        <div className="no-results">
          <h2>No results found</h2>
          <p>Try searching for something else</p>
        </div>
      )}
    </div>
  );
}

export default Search;