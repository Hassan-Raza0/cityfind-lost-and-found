import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchItemById, removeItem, markResolved, clearCurrentItem } from '../store/itemsSlice';
import { createClaim } from '../services/api';
import { format } from 'date-fns';
import toast from 'react-hot-toast';
import { FiMapPin, FiCalendar, FiPhone, FiMail, FiEdit2, FiTrash2, FiCheckCircle, FiUser, FiEye, FiClock } from 'react-icons/fi';
import './ItemDetailPage.css';

const EMOJI = { Electronics:'📱','Wallet & Cards':'👛',Keys:'🔑',Clothing:'👔',Jewelry:'💍',Bags:'👜',Documents:'📄',Pets:'🐾',Toys:'🧸',Other:'📦' };

const ItemDetailPage = () => {
  const { id }     = useParams();
  const dispatch   = useDispatch();
  const navigate   = useNavigate();
  const { currentItem: item, loading, error } = useSelector(s => s.items);

  const [showClaim,   setShowClaim]   = useState(false);
  const [claimForm,   setClaimForm]   = useState({ claimantName:'', claimantEmail:'', claimantPhone:'', proofDescription:'' });
  const [claimLoading,setClaimLoading]= useState(false);

  useEffect(() => {
    dispatch(fetchItemById(id));
    return () => dispatch(clearCurrentItem());
  }, [id, dispatch]);

  const handleDelete = async () => {
    if (!window.confirm('Delete this report permanently?')) return;
    await dispatch(removeItem(id));
    toast.success('Report deleted successfully');
    navigate('/items');
  };

  const handleResolve = async () => {
    if (!window.confirm('Mark this item as resolved / reunited?')) return;
    await dispatch(markResolved(id));
    toast.success('🎉 Marked as resolved!');
  };

  const handleClaimChange = e => setClaimForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleClaimSubmit = async (e) => {
    e.preventDefault();
    const { claimantName, claimantEmail, claimantPhone, proofDescription } = claimForm;
    if (!claimantName || !claimantEmail || !claimantPhone || !proofDescription) {
      toast.error('Please fill all claim fields'); return;
    }
    setClaimLoading(true);
    try {
      await createClaim({ ...claimForm, item: id });
      toast.success('Claim submitted! The reporter will review and contact you.');
      setShowClaim(false);
      setClaimForm({ claimantName:'', claimantEmail:'', claimantPhone:'', proofDescription:'' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit claim');
    } finally { setClaimLoading(false); }
  };

  if (loading && !item) return <div className="loading-state"><div className="spinner"></div><p>Loading report...</p></div>;
  if (error) return (
    <div className="empty-state">
      <div className="empty-icon">⚠️</div><h3>{error}</h3>
      <Link to="/items" className="btn btn-primary" style={{ marginTop:16 }}>← Back to Listings</Link>
    </div>
  );
  if (!item) return null;

  return (
    <div className="detail-page">
      <div className="container detail-layout">
        {/* ── Main ── */}
        <div>
          {/* Header */}
          <div className={`detail-header-panel ${item.type}`}>
            <div className="detail-header-inner">
              <span className="detail-big-emoji">{EMOJI[item.category] || '📦'}</span>
              <div style={{ flex:1 }}>
                <div className="detail-tags">
                  <span className={`tag tag-${item.type}`}>{item.type === 'lost' ? '🔴 Lost' : '🟢 Found'}</span>
                  <span className={`tag tag-${item.status}`}>{item.status}</span>
                  <span className="tag" style={{ background:'#E0E7FF', color:'#3730A3' }}>{item.category}</span>
                </div>
                <h1 className="detail-title">{item.title}</h1>
                <div className="detail-refid">Reference ID: <strong>{item.referenceId}</strong></div>
              </div>
            </div>
          </div>

          {/* Image */}
          {item.imageUrl && (
            <div className="detail-image-panel">
              <img src={item.imageUrl} alt={item.title} className="detail-image" onError={e => { e.target.parentElement.style.display = 'none'; }} />
            </div>
          )}

          {/* Description */}
          <div className="detail-section">
            <h3 className="detail-section-title">📝 Description</h3>
            <p className="detail-desc">{item.description}</p>
          </div>

          {/* Location */}
          <div className="detail-section">
            <h3 className="detail-section-title">📍 Location &amp; Date</h3>
            <div className="loc-grid">
              <div className="loc-item"><FiMapPin size={14} /><span><strong>Area</strong>{item.location?.area}</span></div>
              <div className="loc-item"><FiMapPin size={14} /><span><strong>City</strong>{item.location?.city}</span></div>
              {item.location?.landmark && <div className="loc-item"><FiMapPin size={14} /><span><strong>Landmark</strong>{item.location.landmark}</span></div>}
              <div className="loc-item"><FiCalendar size={14} /><span><strong>Date {item.type === 'lost' ? 'Lost' : 'Found'}</strong>{format(new Date(item.date), 'MMMM d, yyyy')}</span></div>
            </div>
          </div>

          {/* Reward */}
          {item.reward && (
            <div className="reward-strip">🏆 Reward Offered: <strong>{item.reward}</strong></div>
          )}

          {/* Claim */}
          {item.type === 'found' && item.status === 'active' && (
            <div className="claim-section">
              <h3 className="detail-section-title">🤝 Claim This Item</h3>
              <p style={{ fontSize:14, color:'var(--text-muted)', marginBottom:14 }}>
                Think this is yours? Submit a claim with proof. The finder will review and contact you.
              </p>
              {!showClaim ? (
                <button className="btn btn-success" onClick={() => setShowClaim(true)}>
                  <FiCheckCircle size={15} /> Submit Ownership Claim
                </button>
              ) : (
                <form className="claim-form-box" onSubmit={handleClaimSubmit}>
                  <h4>Ownership Claim Form</h4>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Your Name *</label>
                      <input name="claimantName" value={claimForm.claimantName} onChange={handleClaimChange} className="form-control" placeholder="Full name" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Email *</label>
                      <input type="email" name="claimantEmail" value={claimForm.claimantEmail} onChange={handleClaimChange} className="form-control" placeholder="your@email.com" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone *</label>
                    <input name="claimantPhone" value={claimForm.claimantPhone} onChange={handleClaimChange} className="form-control" placeholder="+92 300 ..." />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Proof of Ownership *</label>
                    <textarea name="proofDescription" value={claimForm.proofDescription} onChange={handleClaimChange} className="form-control" rows={3}
                      placeholder="Describe something unique only the real owner would know (serial number, contents, special markings, etc.)" />
                  </div>
                  <div style={{ display:'flex', gap:10 }}>
                    <button type="submit" className="btn btn-success" disabled={claimLoading}>{claimLoading ? 'Submitting...' : 'Submit Claim'}</button>
                    <button type="button" className="btn btn-ghost" onClick={() => setShowClaim(false)}>Cancel</button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>

        {/* ── Sidebar ── */}
        <aside className="detail-sidebar">
          {/* Contact */}
          <div className="sidebar-card">
            <h3 className="sidebar-card-title"><FiUser size={15} /> Contact Info</h3>
            <div className="contact-list">
              <div className="contact-row"><FiUser size={14} /><span>{item.contactName}</span></div>
              <div className="contact-row"><FiMail size={14} /><a href={`mailto:${item.contactEmail}`}>{item.contactEmail}</a></div>
              <div className="contact-row"><FiPhone size={14} /><a href={`tel:${item.contactPhone}`}>{item.contactPhone}</a></div>
            </div>
          </div>

          {/* Actions */}
          <div className="sidebar-card">
            <h3 className="sidebar-card-title">⚙️ Actions</h3>
            <div className="action-stack">
              {item.status === 'active' && (
                <button className="btn btn-success" style={{ width:'100%' }} onClick={handleResolve}>
                  <FiCheckCircle size={15} /> Mark as Resolved
                </button>
              )}
              <Link to={`/edit/${item._id}`} className="btn btn-outline" style={{ width:'100%' }}>
                <FiEdit2 size={15} /> Edit Report
              </Link>
              <button className="btn btn-danger" style={{ width:'100%' }} onClick={handleDelete}>
                <FiTrash2 size={15} /> Delete Report
              </button>
            </div>
          </div>

          {/* Meta */}
          <div className="sidebar-card" style={{ background:'var(--bg)' }}>
            <div className="meta-rows">
              <div className="meta-row"><span><FiEye size={13} style={{ verticalAlign:'middle', marginRight:5 }} />Views</span><strong>{item.views}</strong></div>
              <div className="meta-row"><span><FiClock size={13} style={{ verticalAlign:'middle', marginRight:5 }} />Posted</span><strong>{format(new Date(item.createdAt), 'MMM d, yyyy')}</strong></div>
              <div className="meta-row"><span>Ref ID</span><strong style={{ fontFamily:'monospace', fontSize:11 }}>{item.referenceId}</strong></div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default ItemDetailPage;
