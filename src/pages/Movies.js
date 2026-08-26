import React, { useState, useEffect } from 'react';
import ContentRow from '../components/ContentRow';
import Loader from '../components/Loader';
import { fetchMovies } from '../services/api';
import './Movies.css';

function Movies() {
  const [animationMovies, setAnimationMovies] = useState([]);
  const [classicMovies, setClassicMovies] = useState([]);
  const [comedyMovies, setComedyMovies] = useState([]);
  const [dramaMovies, setDramaMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllMovies = async () => {
      setLoading(true);
      try {
        const [animation, classic, comedy, drama] = await Promise.all([
          fetchMovies('animation'),
          fetchMovies('classic'),
          fetchMovies('comedy'),
          fetchMovies('drama')
        ]);
        
        setAnimationMovies(animation);
        setClassicMovies(classic);
        setComedyMovies(comedy);
        setDramaMovies(drama);
      } catch (error) {
        console.error('Error fetching movies:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllMovies();
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="movies-page">
      <div className="page-header">
        <h1>Movies</h1>
        <p>Browse our collection of movies</p>
      </div>
      
      <ContentRow title="Animation" items={animationMovies} type="movie" />
      <ContentRow title="Classic Movies" items={classicMovies} type="movie" />
      <ContentRow title="Comedy" items={comedyMovies} type="movie" />
      <ContentRow title="Drama" items={dramaMovies} type="movie" />
    </div>
  );
}

export default Movies;