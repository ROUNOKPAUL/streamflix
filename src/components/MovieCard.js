import React from 'react';
import { useNavigate } from 'react-router-dom';
import { getMoviePoster } from '../services/api';
import { useMyList } from '../context/MyListContext';
import './MovieCard.css';

function MovieCard({ item, large = false, type = 'auto' }) {
  const navigate = useNavigate();
  const { addToMyList, isInMyList } = useMyList();

  const contentType = type === 'auto' 
    ? (item.name ? 'tv' : 'movie')
    : type;

  const handleClick = () => {
    navigate(`/details/${contentType}/${item.id}`);
  };

  const handleAddToList = (e) => {
    e.stopPropagation();
    const listItem = {
      id: item.id,
      title: item.title || item.name,
      type: contentType,
      image: item.image?.medium || item.posterURL || getMoviePoster(item.id),
      backdrop: item.image?.original || item.backdropURL || `https://picsum.photos/seed/backdrop${item.id}/1280/720`,
      description: item.summary || item.description || 'No description available',
      rating: item.rating?.average || item.rating || 0,
      year: (item.premiered || item.year || '').split('-')[0],
      genres: item.genres || item.genre || []
    };
    addToMyList(listItem);
  };

  const inList = isInMyList(item.id, contentType);
  const rawRating = item.rating?.average ?? item.rating;
  const rating = Number(rawRating);
  const formattedRating = Number.isFinite(rating) ? rating.toFixed(1) : 'N/A';
  
  const imageSrc = item.image?.medium || 
                   item.posterURL || 
                   getMoviePoster(item.id);

  return (
    <div className={`movie-card ${large ? 'movie-card-large' : ''}`} onClick={handleClick}>
      <div className="movie-card-image">
        <img 
          src={imageSrc}
          alt={item.title || item.name}
          loading="lazy"
          onError={(e) => {
            e.target.src = `https://picsum.photos/seed/fallback${item.id}/250/350`;
          }}
        />
        <div className="movie-card-overlay">
          <button className="play-button" onClick={(e) => {
            e.stopPropagation();
            handleClick();
          }}>
            ▶
          </button>
          <button 
            className={`add-button ${inList ? 'added' : ''}`}
            onClick={handleAddToList}
          >
            {inList ? '✓' : '+'}
          </button>
        </div>
      </div>
      <div className="movie-card-info">
        <h3>{item.title || item.name}</h3>
        <div className="movie-card-meta">
          <span className="rating">★ {formattedRating}</span>
          <span className="year">
            {(item.premiered || item.year || '').split('-')[0] || 'N/A'}
          </span>
          {item.genres && item.genres.length > 0 && (
            <span className="genre-tag">{item.genres[0]}</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default MovieCard;