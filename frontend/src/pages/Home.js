import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiSearch, FiAlertCircle, FiCheckCircle, FiArrowRight } from 'react-icons/fi';
import { getStats, getItems } from '../services/api';
import ItemCard from '../components/ui/ItemCard';
import './Home.css';

const Home = () => {
  const [stats, setStats]           = useState(null);
  const [recentItems, setRecentItems] = useState([]);
  const [query, setQuery]           = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([getStats(), getItems({ limit:6, sort:'-createdAt' })])
      .then(([sRes, iRes]) => {
        setStats(sRes.data.data);
        setRecentItems(iRes.data.data || []);
      })
      .catch(console.error);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) navigate(`/items?search=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div>
      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-badge">🏙️ Smart City Lost &amp; Found Portal</div>
            <h1>Lost something?<br /><span>Someone found it.</span></h1>
            <p className="hero-subtitle">
              Pakistan's most connected lost and found platform. Report lost items,
              find what's been turned in, and help reunite belongings with their owners.
            </p>
            <form className="hero-search-form" onSubmit={handleSearch}>
              <FiSearch size={18} />
              <input
                type="text"
                placeholder="Search for your lost item..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search items"
              />
              <button type="submit" className="btn btn-primary">Search</button>
            </form>
            <div className="hero-ctas">
              <Link to="/report" className="btn btn-primary btn-lg">
                <FiAlertCircle size={16} /> Report Lost Item
              </Link>
              <Link to="/items?type=found" className="btn btn-lg"
                style={{ background:'rgba(255,255,255,0.1)', color:'#fff', border:'1.5px solid rgba(255,255,255,0.2)' }}>
                <FiCheckCircle size={16} /> Browse Found Items
              </Link>
            </div>
          </div>

          <div className="hero-visual">
            <div className="float-card">
              <span className="fc-icon">🔴</span>
              <div className="fc-text">
                <strong>Lost: iPhone 15 Pro</strong>
                <small>Karachi, Saddar • 2 hrs ago</small>
              </div>
            </div>
            <div className="float-card">
              <span className="fc-icon">🟢</span>
              <div className="fc-text">
                <strong>Found: Car Keys</strong>
                <small>Lahore, DHA • Just now</small>
              </div>
            </div>
            <div className="float-card">
              <span className="fc-icon">✅</span>
              <div className="fc-text">
                <strong>Reunited!</strong>
                <small>Lost wallet recovered</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      {stats && (
        <section className="stats-bar">
          <div className="container">
            <div className="stats-bar-grid">
              <div className="stat-card"><div className="stat-icon">🔴</div><div className="stat-value">{stats.totalLost}</div><div className="stat-label">Lost Reports</div></div>
              <div className="stat-card"><div className="stat-icon">🟢</div><div className="stat-value">{stats.totalFound}</div><div className="stat-label">Found Reports</div></div>
              <div className="stat-card"><div className="stat-icon">✅</div><div className="stat-value">{stats.totalResolved}</div><div className="stat-label">Items Reunited</div></div>
              <div className="stat-card" style={{ background:'var(--primary-light)', borderColor:'#BFDBFE' }}>
                <div className="stat-icon">📈</div><div className="stat-value" style={{ color:'var(--primary)' }}>{stats.successRate}%</div><div className="stat-label">Success Rate</div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── How It Works ── */}
      <section className="how-section">
        <div className="container">
          <div className="section-head">
            <h2>How CityFind Works</h2>
            <p>Three simple steps to recover your belongings or help someone else</p>
          </div>
          <div className="steps-row">
            <div className="step-card">
              <div className="step-num">1</div>
              <div className="step-icon">📋</div>
              <h3>Report</h3>
              <p>Submit a detailed report of your lost or found item with location, description, and contact info.</p>
            </div>
            <div className="step-divider"><FiArrowRight size={22} /></div>
            <div className="step-card">
              <div className="step-num">2</div>
              <div className="step-icon">🔍</div>
              <h3>Search &amp; Match</h3>
              <p>Browse reports or search by keyword. Each report gets a unique reference ID for tracking.</p>
            </div>
            <div className="step-divider"><FiArrowRight size={22} /></div>
            <div className="step-card">
              <div className="step-num">3</div>
              <div className="step-icon">🤝</div>
              <h3>Reunite</h3>
              <p>Connect with the finder or owner. Verify ownership through our claim system and get your item back!</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Recent Items ── */}
      {recentItems.length > 0 && (
        <section className="recent-section">
          <div className="container">
            <div className="section-row">
              <div>
                <h2>Recent Reports</h2>
                <p style={{ color:'var(--text-muted)', marginTop:4, fontSize:14 }}>Latest lost and found submissions from your city</p>
              </div>
              <Link to="/items" className="btn btn-outline">View All <FiArrowRight size={14} /></Link>
            </div>
            <div className="items-grid-3">
              {recentItems.map(item => <ItemCard key={item._id} item={item} />)}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA ── */}
      <section className="cta-banner">
        <div className="container">
          <div className="cta-box">
            <div className="cta-box-icon">🏆</div>
            <h2>Found something? Help someone out!</h2>
            <p>If you've found an item, reporting it takes just 2 minutes and could mean the world to someone.</p>
            <div className="cta-box-btns">
              <Link to="/report" className="btn btn-lg" style={{ background:'#fff', color:'var(--primary)' }}>Report Found Item</Link>
              <Link to="/track"  className="btn btn-lg" style={{ background:'rgba(255,255,255,0.15)', color:'#fff', border:'1.5px solid rgba(255,255,255,0.3)' }}>Track My Report</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
