import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

function Navbar({ scrolled }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <div className="navbar-left">
          <Link to="/" className="logo">
            <span className="logo-icon">▶</span>
            StreamFlix
          </Link>
          
          <button 
            className="mobile-menu-button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            ☰
          </button>
          
          <ul className={`nav-links ${mobileMenuOpen ? 'mobile-open' : ''}`}>
            <li><Link to="/" onClick={() => setMobileMenuOpen(false)}>Home</Link></li>
            <li><Link to="/movies" onClick={() => setMobileMenuOpen(false)}>Movies</Link></li>
            <li><Link to="/tv-shows" onClick={() => setMobileMenuOpen(false)}>TV Shows</Link></li>
            <li><Link to="/my-list" onClick={() => setMobileMenuOpen(false)}>My List</Link></li>
          </ul>
        </div>

        <div className="navbar-right">
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="search-button">
              🔍
            </button>
          </form>
          
          <div className="profile-menu">
            <img 
              src="https://ui-avatars.com/api/?name=India&background=e50914&color=fff" 
              alt="India profile" 
              className="profile-avatar"
            />
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;