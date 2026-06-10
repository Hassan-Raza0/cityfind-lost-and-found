import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FiSearch, FiMenu, FiX, FiPlus } from 'react-icons/fi';
import './Navbar.css';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/items?search=${encodeURIComponent(query.trim())}`);
      setQuery('');
      setMenuOpen(false);
    }
  };

  const close = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-brand" onClick={close}>
          <span className="brand-icon">🔍</span>
          <span className="brand-text">CityFind</span>
        </Link>

        <form className="nav-search" onSubmit={handleSearch}>
          <FiSearch size={16} />
          <input
            type="text"
            placeholder="Search items..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search items"
          />
        </form>

        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <NavLink to="/items?type=lost"  onClick={close}>Lost Items</NavLink>
          <NavLink to="/items?type=found" onClick={close}>Found Items</NavLink>
          <NavLink to="/track"            onClick={close}>Track</NavLink>
          <NavLink to="/dashboard"        onClick={close}>Dashboard</NavLink>
          <span className="nav-report">
            <Link to="/report" className="btn btn-primary btn-sm" onClick={close}>
              <FiPlus size={14} /> Report Item
            </Link>
          </span>
        </div>

        <button className="menu-toggle" onClick={() => setMenuOpen(o => !o)} aria-label="Toggle menu">
          {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
