import React from 'react';
import { useNavigate } from 'react-router-dom';
import './HeroBanner.css';

function HeroBanner({ featuredContent }) {
  const navigate = useNavigate();

  if (!featuredContent) return null;

  const handlePlay = () => {
    const type = featuredContent.type || 'tv';
    navigate(`/details/${type}/${featuredContent.id}`);
  };

  const handleMoreInfo = () => {
    const type = featuredContent.type || 'tv';
    navigate(`/details/${type}/${featuredContent.id}`);
  };

  const cleanSummary = (summary) => {
    if (!summary) return 'No description available';
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = summary;
    return tempDiv.textContent || tempDiv.innerText || '';
  };

  return (
    <div className="hero-banner">
      <div className="hero-backdrop">
        <img 
          src={featuredContent.backdrop || featuredContent.image?.original || `https://picsum.photos/seed/hero${featuredContent.id}/1280/720`} 
          alt={featuredContent.name || featuredContent.title}
          onError={(e) => {
            e.target.src = `https://picsum.photos/seed/hero${featuredContent.id}/1280/720`;
          }}
        />
        <div className="hero-gradient"></div>
      </div>
      
      <div className="hero-content">
        <h1 className="hero-title">{featuredContent.name || featuredContent.title}</h1>
        
        <div className="hero-meta">
          {featuredContent.rating?.average && (
            <span className="hero-rating">★ {featuredContent.rating.average.toFixed(1)}</span>
          )}
          {featuredContent.premiered && (
            <span>{featuredContent.premiered.split('-')[0]}</span>
          )}
          {featuredContent.genres?.slice(0, 3).map(genre => (
            <span key={genre}>{genre}</span>
          ))}
        </div>
        
        <p className="hero-description">
          {cleanSummary(featuredContent.summary)}
        </p>
        
        <div className="hero-buttons">
          <button className="btn-play" onClick={handlePlay}>
            ▶ Play
          </button>
          <button className="btn-info" onClick={handleMoreInfo}>
            ℹ More Info
          </button>
        </div>
      </div>
    </div>
  );
}

export default HeroBanner;