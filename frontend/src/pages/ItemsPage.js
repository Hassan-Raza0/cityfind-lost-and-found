import React, { useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams, Link } from 'react-router-dom';
import { fetchItems, setFilters } from '../store/itemsSlice';
import ItemCard from '../components/ui/ItemCard';
import { FiFilter, FiPlus, FiX } from 'react-icons/fi';
import './ItemsPage.css';

const CATEGORIES = ['Electronics','Wallet & Cards','Keys','Clothing','Jewelry','Bags','Documents','Pets','Toys','Other'];

const ItemsPage = () => {
  const dispatch = useDispatch();
  const { items, loading, error, total, totalPages, currentPage, filters } = useSelector(s => s.items);
  const [searchParams, setSearchParams] = useSearchParams();

  // Sync URL → redux on mount
  useEffect(() => {
    const p = {};
    ['type','category','city','search'].forEach(k => { if (searchParams.get(k)) p[k] = searchParams.get(k); });
    if (Object.keys(p).length) dispatch(setFilters(p));
  }, []); // eslint-disable-line

  const load = useCallback((page = 1) => {
    const p = { ...filters, page };
    Object.keys(p).forEach(k => { if (!p[k]) delete p[k]; });
    dispatch(fetchItems(p));
  }, [dispatch, filters]);

  useEffect(() => { load(1); }, [filters]); // eslint-disable-line

  const setFilter = (key, value) => {
    dispatch(setFilters({ [key]: value }));
    setSearchParams(prev => { if (value) prev.set(key,value); else prev.delete(key); return prev; });
  };

  const clearAll = () => {
    dispatch(setFilters({ type:'', category:'', city:'', search:'' }));
    setSearchParams({});
  };

  const typeLabel = filters.type === 'lost' ? 'Lost Items' : filters.type === 'found' ? 'Found Items' : 'All Reports';

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1>{typeLabel}</h1>
          <p>{total} report{total !== 1 ? 's' : ''} found</p>
        </div>
      </div>

      <div className="container items-page-body">
        {/* Sidebar */}
        <aside className="filters-sidebar">
          <div className="filters-head"><FiFilter size={15} /> Filters</div>

          <div className="filter-block">
            <span className="filter-block-label">Type</span>
            {[['','All Reports'],['lost','🔴 Lost'],['found','🟢 Found']].map(([v,l]) => (
              <button key={v} className={`filter-btn ${filters.type === v ? 'active' : ''}`} onClick={() => setFilter('type',v)}>{l}</button>
            ))}
          </div>

          <div className="filter-block">
            <span className="filter-block-label">Category</span>
            <button className={`filter-btn ${!filters.category ? 'active' : ''}`} onClick={() => setFilter('category','')}>All Categories</button>
            {CATEGORIES.map(c => (
              <button key={c} className={`filter-btn ${filters.category === c ? 'active' : ''}`} onClick={() => setFilter('category',c)}>{c}</button>
            ))}
          </div>

          <div className="filter-block">
            <span className="filter-block-label">City</span>
            <input type="text" className="form-control" placeholder="e.g., Karachi"
              value={filters.city || ''} onChange={e => setFilter('city', e.target.value)} />
          </div>

          <button className="btn btn-ghost btn-sm filter-clear" onClick={clearAll}>Clear All Filters</button>
        </aside>

        {/* Results */}
        <div className="results-area">
          {filters.search && (
            <div className="search-banner">
              Results for: <strong>"{filters.search}"</strong>
              <button className="btn btn-ghost btn-sm" style={{ marginLeft:'auto', padding:'3px 8px' }} onClick={() => setFilter('search','')}>
                <FiX size={13} /> Clear
              </button>
            </div>
          )}

          {loading ? (
            <div className="loading-state"><div className="spinner"></div><p>Loading items...</p></div>
          ) : error ? (
            <div className="empty-state"><div className="empty-icon">⚠️</div><h3>Something went wrong</h3><p>{error}</p></div>
          ) : items.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🔍</div>
              <h3>No items found</h3>
              <p>Try adjusting your filters, or be the first to report one!</p>
              <Link to="/report" className="btn btn-primary"><FiPlus size={14} /> Report an Item</Link>
            </div>
          ) : (
            <>
              <div className="items-grid">
                {items.map(item => <ItemCard key={item._id} item={item} />)}
              </div>
              {totalPages > 1 && (
                <div className="pagination">
                  <button className="btn btn-outline btn-sm" disabled={currentPage === 1} onClick={() => load(currentPage - 1)}>← Previous</button>
                  <span className="page-info">Page {currentPage} of {totalPages}</span>
                  <button className="btn btn-outline btn-sm" disabled={currentPage === totalPages} onClick={() => load(currentPage + 1)}>Next →</button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ItemsPage;
