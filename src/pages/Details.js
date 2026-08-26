import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchTVShowDetails, fetchTVShowSeasons, getYouTubeTrailer } from '../services/api';
import { useMyList } from '../context/MyListContext';
import Loader from '../components/Loader';
import './Details.css';

function Details() {
  const { type, id } = useParams();
  const navigate = useNavigate();
  const { addToMyList, isInMyList } = useMyList();
  const [content, setContent] = useState(null);
  const [seasons, setSeasons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      try {
        if (type === 'tv') {
          const [showData, seasonsData] = await Promise.all([
            fetchTVShowDetails(id),
            fetchTVShowSeasons(id)
          ]);
          setContent(showData);
          setSeasons(seasonsData);
        } else {
          setContent({
            id: id,
            title: `Movie ${id}`,
            name: `Movie ${id}`,
            summary: 'Movie details coming soon...',
            image: {
              original: `https://picsum.photos/seed/movie${id}/1280/720`
            }
          });
        }
      } catch (error) {
        console.error('Error fetching details:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [type, id]);

  if (loading) {
    return <Loader />;
  }

  if (!content) {
    return (
      <div className="not-found">
        <h1>Content not found</h1>
        <button onClick={() => navigate('/')}>Back to Home</button>
      </div>
    );
  }

  const inList = isInMyList(content.id, type);

  const handleAddToList = () => {
    const listItem = {
      id: content.id,
      title: content.name || content.title,
      type: type,
      image: content.image?.medium || `https://picsum.photos/seed/${content.id}/250/350`,
      backdrop: content.image?.original || `https://picsum.photos/seed/backdrop${content.id}/1280/720`,
      description: content.summary || 'No description available',
      rating: content.rating?.average || 0,
      year: (content.premiered || '').split('-')[0] || 'N/A',
      genres: content.genres || []
    };
    addToMyList(listItem);
  };

  const handleWatchTrailer = async () => {
    const trailerUrl = await getYouTubeTrailer(content.name || content.title);
    if (trailerUrl) {
      window.open(trailerUrl, '_blank');
    }
  };

  const cleanSummary = (summary) => {
    if (!summary) return 'No description available';
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = summary;
    return tempDiv.textContent || tempDiv.innerText || '';
  };

  return (
    <div className="details-page">
      <div className="details-backdrop">
        <img 
          src={content.image?.original || `https://picsum.photos/seed/backdrop${content.id}/1280/720`} 
          alt={content.name || content.title}
          onError={(e) => {
            e.target.src = `https://picsum.photos/seed/backdrop${content.id}/1280/720`;
          }}
        />
        <div className="details-gradient"></div>
      </div>
      
      <div className="details-content">
        <button className="back-button" onClick={() => navigate(-1)}>
          ← Back
        </button>
        
        <div className="details-info">
          <h1 className="details-title">{content.name || content.title}</h1>
          
          {content.rating && (
            <div className="details-meta">
              <span className="details-rating">★ {content.rating.average?.toFixed(1) || 'N/A'}</span>
              {content.premiered && <span>{content.premiered.split('-')[0]}</span>}
              {content.runtime && <span>{content.runtime} min</span>}
              {content.status && <span>{content.status}</span>}
              {content.genres?.map(genre => (
                <span key={genre} className="genre-tag">{genre}</span>
              ))}
            </div>
          )}
          
          <div className="details-actions">
            <button className="btn-play" onClick={handleWatchTrailer}>
              ▶ Watch Trailer
            </button>
            <button 
              className={`btn-list ${inList ? 'added' : ''}`}
              onClick={handleAddToList}
            >
              {inList ? '✓ In My List' : '+ My List'}
            </button>
          </div>
          
          <p className="details-description">
            {cleanSummary(content.summary)}
          </p>
          
          {seasons.length > 0 && (
            <div className="details-cast">
              <h3>Seasons</h3>
              <div className="cast-list">
                {seasons.map(season => (
                  <span key={season.id} className="actor">
                    Season {season.number} ({season.episodeOrder || '?'} episodes)
                  </span>
                ))}
              </div>
            </div>
          )}
          
          {content.network && (
            <div className="network-info">
              <h3>Network</h3>
              <p>{content.network.name} | {content.network.country?.name}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Details;