import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { getItemByRef } from '../services/api';
import { format } from 'date-fns';
import { FiSearch, FiMapPin, FiCalendar } from 'react-icons/fi';
import './TrackPage.css';

const TrackPage = () => {
  const [refId,   setRefId]   = useState('');
  const [item,    setItem]    = useState(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!refId.trim()) { setError('Please enter a reference ID'); return; }
    setLoading(true); setError(''); setItem(null);
    try {
      const res = await getItemByRef(refId.trim());
      setItem(res.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'No item found with this reference ID. Check for typos and try again.');
    } finally { setLoading(false); }
  };

  return (
    <div className="track-page">
      <div className="page-header">
        <div className="container">
          <h1>🎯 Track Your Report</h1>
          <p>Enter your reference ID to check the current status of your report</p>
        </div>
      </div>

      <div className="container track-body">
        <div className="track-container">
          <div className="track-card">
            <h2>Enter Reference ID</h2>
            <p>
              Your reference ID was shown when you submitted the report.
              It looks like <code>LOST-2025-ABC12</code> or <code>FOUND-2025-XYZ99</code>.
            </p>
            <form onSubmit={handleSearch}>
              <div className="track-input-row">
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g., LOST-2025-ABC12"
                  value={refId}
                  onChange={e => setRefId(e.target.value.toUpperCase())}
                  aria-label="Reference ID"
                />
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  <FiSearch size={15} /> {loading ? 'Searching...' : 'Track'}
                </button>
              </div>
            </form>
            {error && <div className="track-error">⚠️ {error}</div>}
          </div>

          {item && (
            <div className="result-card">
              <div className="result-status-row">
                <span className={`status-dot ${item.status}`}></span>
                <span className="result-status-label">
                  Status: <strong>{item.status.charAt(0).toUpperCase() + item.status.slice(1)}</strong>
                </span>
                <span className={`tag tag-${item.type}`}>{item.type === 'lost' ? '🔴 Lost' : '🟢 Found'}</span>
              </div>
              <div className="result-body">
                <div className="result-main">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="result-meta-list">
                    <div className="result-meta-item"><FiMapPin size={13} />{item.location?.area}, {item.location?.city}</div>
                    <div className="result-meta-item"><FiCalendar size={13} />{format(new Date(item.date), 'MMMM d, yyyy')}</div>
                  </div>
                </div>
                <div className="result-aside">
                  <div className="result-aside-row"><label>Reference ID</label><strong style={{ fontFamily:'monospace', fontSize:12 }}>{item.referenceId}</strong></div>
                  <div className="result-aside-row"><label>Category</label><strong>{item.category}</strong></div>
                  <div className="result-aside-row"><label>Reported On</label><strong>{format(new Date(item.createdAt), 'MMM d, yyyy')}</strong></div>
                  <Link to={`/items/${item._id}`} className="btn btn-primary btn-sm" style={{ width:'100%', justifyContent:'center', marginTop:8 }}>
                    View Full Report →
                  </Link>
                </div>
              </div>
            </div>
          )}

          <div className="track-help">
            <strong>Can't find your reference ID?</strong> Try searching for your item by description or location in our{' '}
            <Link to="/items">item listings</Link>. You can filter by city, category, and type to narrow it down.
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrackPage;
