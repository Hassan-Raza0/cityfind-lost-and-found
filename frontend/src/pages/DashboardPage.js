import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getStats } from '../services/api';
import { format } from 'date-fns';
import './DashboardPage.css';

const DashboardPage = () => {
  const [stats,   setStats]   = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getStats()
      .then(res => setStats(res.data.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading-state"><div className="spinner"></div><p>Loading dashboard...</p></div>;

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <div className="container">
          <h1>📊 Platform Dashboard</h1>
          <p>Real-time overview of CityFind activity across all cities</p>
        </div>
      </div>

      <div className="container dashboard-body">
        {stats ? (
          <>
            {/* KPIs */}
            <div className="kpi-grid">
              <div className="kpi-card k-lost">    <div className="kpi-icon">🔴</div><div className="kpi-value">{stats.totalLost}</div>    <div className="kpi-label">Lost Reports</div></div>
              <div className="kpi-card k-found">   <div className="kpi-icon">🟢</div><div className="kpi-value">{stats.totalFound}</div>   <div className="kpi-label">Found Reports</div></div>
              <div className="kpi-card k-resolved"><div className="kpi-icon">✅</div><div className="kpi-value">{stats.totalResolved}</div><div className="kpi-label">Items Reunited</div></div>
              <div className="kpi-card k-active">  <div className="kpi-icon">⏳</div><div className="kpi-value">{stats.totalActive}</div>  <div className="kpi-label">Active Cases</div></div>
              <div className="kpi-card k-rate">    <div className="kpi-icon">📈</div><div className="kpi-value" style={{ color:'var(--primary)' }}>{stats.successRate}%</div><div className="kpi-label">Success Rate</div></div>
            </div>

            {/* Charts + Activity */}
            <div className="dash-grid">
              <div className="dash-card">
                <h3 className="dash-card-title">🏷️ Top Item Categories</h3>
                {stats.categoryBreakdown?.length ? (
                  <div className="bar-list">
                    {stats.categoryBreakdown.map((cat, i) => {
                      const max = stats.categoryBreakdown[0].count;
                      const pct = Math.round((cat.count / max) * 100);
                      return (
                        <div key={cat._id} className="bar-row">
                          <span className="bar-name">{cat._id}</span>
                          <div className="bar-track">
                            <div className="bar-fill" style={{ width:`${pct}%`, opacity: 1 - i * 0.12 }}></div>
                          </div>
                          <span className="bar-count">{cat.count}</span>
                        </div>
                      );
                    })}
                  </div>
                ) : <p className="no-data">No category data yet</p>}
              </div>

              <div className="dash-card">
                <h3 className="dash-card-title">🕐 Recent Activity</h3>
                {stats.recentItems?.length ? (
                  <div className="activity-list">
                    {stats.recentItems.map(item => (
                      <Link key={item._id} to={`/items/${item._id}`} className="activity-item">
                        <span className={`activity-dot ${item.type}`}></span>
                        <div className="activity-info">
                          <span className="activity-title">{item.title}</span>
                          <span className="activity-meta">{item.location?.city} · {format(new Date(item.createdAt), 'MMM d')}</span>
                        </div>
                        <span className={`tag tag-${item.type}`} style={{ fontSize:11 }}>{item.type}</span>
                      </Link>
                    ))}
                  </div>
                ) : <p className="no-data">No recent activity</p>}
              </div>
            </div>

            {/* Quick Actions */}
            <div>
              <h3 className="quick-actions-title">⚡ Quick Actions</h3>
              <div className="quick-grid">
                <Link to="/report" className="quick-tile">
                  <span className="quick-tile-icon">📋</span>
                  <strong>Report Lost Item</strong>
                  <small>Submit a new lost item report</small>
                </Link>
                <Link to="/report" className="quick-tile">
                  <span className="quick-tile-icon">🟢</span>
                  <strong>Report Found Item</strong>
                  <small>Help someone recover their item</small>
                </Link>
                <Link to="/items" className="quick-tile">
                  <span className="quick-tile-icon">🔍</span>
                  <strong>Browse All Items</strong>
                  <small>Search all active reports</small>
                </Link>
                <Link to="/track" className="quick-tile">
                  <span className="quick-tile-icon">🎯</span>
                  <strong>Track Your Report</strong>
                  <small>Check status by reference ID</small>
                </Link>
              </div>
            </div>
          </>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">📊</div>
            <h3>No data available yet</h3>
            <p>Start by submitting a report to see dashboard statistics.</p>
            <Link to="/report" className="btn btn-primary" style={{ marginTop:16 }}>Submit First Report</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
