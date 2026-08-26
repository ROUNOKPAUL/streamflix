import React, { useState, useEffect } from 'react';
import HeroBanner from '../components/HeroBanner';
import ContentRow from '../components/ContentRow';
import Loader from '../components/Loader';
import {
  fetchPopularShows,
  fetchTopRatedTVShows,
  fetchTrendingMovies,
  fetchShowsByGenre
} from '../services/api';
import './Home.css';

function Home() {
  const [popularShows, setPopularShows] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [dramaShows, setDramaShows] = useState([]);
  const [scifiShows, setScifiShows] = useState([]);
  const [comedyShows, setComedyShows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllData = async () => {
      setLoading(true);
      try {
        const [
          popularData,
          topRatedData,
          trendingData,
          dramaData,
          scifiData,
          comedyData
        ] = await Promise.all([
          fetchPopularShows(),
          fetchTopRatedTVShows(),
          fetchTrendingMovies(),
          fetchShowsByGenre('Drama'),
          fetchShowsByGenre('Science-Fiction'),
          fetchShowsByGenre('Comedy')
        ]);

        setPopularShows(popularData);
        setTopRated(topRatedData);
        setTrendingMovies(trendingData);
        setDramaShows(dramaData);
        setScifiShows(scifiData);
        setComedyShows(comedyData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="home-page">
      {popularShows.length > 0 && (
        <HeroBanner 
          featuredContent={{
            ...popularShows[0],
            type: 'tv',
            backdrop: popularShows[0].image?.original || `https://picsum.photos/seed/hero${popularShows[0].id}/1280/720`
          }} 
        />
      )}
      
      <div className="content-sections">
        <ContentRow title="Popular Shows" items={popularShows} type="tv" />
        <ContentRow title="Top Rated" items={topRated} type="tv" large />
        <ContentRow title="Trending Movies" items={trendingMovies} type="movie" />
        <ContentRow title="Drama Shows" items={dramaShows} type="tv" />
        <ContentRow title="Sci-Fi Shows" items={scifiShows} type="tv" />
        <ContentRow title="Comedy Shows" items={comedyShows} type="tv" />
      </div>
    </div>
  );
}

export default Home;