import React, { useState, useEffect } from 'react';
import ContentRow from '../components/ContentRow';
import Loader from '../components/Loader';
import { fetchTVShows, fetchPopularShows, fetchShowsByGenre } from '../services/api';
import './TVShows.css';

function TVShows() {
  const [allShows, setAllShows] = useState([]);
  const [popularShows, setPopularShows] = useState([]);
  const [dramaShows, setDramaShows] = useState([]);
  const [scifiShows, setScifiShows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllShows = async () => {
      setLoading(true);
      try {
        const [shows, popular, drama, scifi] = await Promise.all([
          fetchTVShows(0),
          fetchPopularShows(),
          fetchShowsByGenre('Drama'),
          fetchShowsByGenre('Science-Fiction')
        ]);
        
        setAllShows(shows);
        setPopularShows(popular);
        setDramaShows(drama);
        setScifiShows(scifi);
      } catch (error) {
        console.error('Error fetching TV shows:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllShows();
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="tvshows-page">
      <div className="page-header">
        <h1>TV Shows</h1>
        <p>Discover your next binge-worthy series</p>
      </div>
      
      <ContentRow title="All Shows" items={allShows} type="tv" />
      <ContentRow title="Popular Shows" items={popularShows} type="tv" large />
      <ContentRow title="Drama" items={dramaShows} type="tv" />
      <ContentRow title="Science Fiction" items={scifiShows} type="tv" />
    </div>
  );
}

export default TVShows;