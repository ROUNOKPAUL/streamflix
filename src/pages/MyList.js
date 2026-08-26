import React from 'react';
import MovieCard from '../components/MovieCard';
import { useMyList } from '../context/MyListContext';
import './MyList.css';

function MyList() {
  const { myList } = useMyList();

  return (
    <div className="mylist-page">
      <div className="page-header">
        <h1>My List</h1>
        <p>Your saved movies and TV shows</p>
      </div>
      
      {myList.length > 0 ? (
        <div className="mylist-grid">
          {myList.map(item => (
            <MovieCard 
              key={`${item.type}-${item.id}`}
              item={{
                id: item.id,
                name: item.title,
                title: item.title,
                image: { 
                  medium: item.image,
                  original: item.backdrop 
                },
                rating: { average: item.rating },
                genres: item.genres,
                premiered: item.year
              }} 
              type={item.type}
            />
          ))}
        </div>
      ) : (
        <div className="empty-list">
          <div className="empty-list-icon">🎬</div>
          <h2>Your list is empty</h2>
          <p>Start adding movies and TV shows to your list</p>
        </div>
      )}
    </div>
  );
}

export default MyList;