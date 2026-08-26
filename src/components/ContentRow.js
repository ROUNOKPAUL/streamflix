import React from 'react';
import MovieCard from './MovieCard';
import './ContentRow.css';

function ContentRow({ title, items, type = 'auto', large = false }) {
  if (!items || items.length === 0) return null;

  return (
    <div className="content-row">
      <h2 className="content-row-title">{title}</h2>
      <div className="content-row-container">
        {items.map(item => (
          <MovieCard 
            key={item.id} 
            item={item} 
            type={type}
            large={large}
          />
        ))}
      </div>
    </div>
  );
}

export default ContentRow;