import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { fetchItemById, editItem, clearCurrentItem } from '../store/itemsSlice';
import ItemForm from '../components/ui/ItemForm';
import toast from 'react-hot-toast';
import './FormPage.css';

const EditItemPage = () => {
  const { id }     = useParams();
  const dispatch   = useDispatch();
  const navigate   = useNavigate();
  const { currentItem, loading, error } = useSelector(s => s.items);

  useEffect(() => {
    dispatch(fetchItemById(id));
    return () => dispatch(clearCurrentItem());
  }, [id, dispatch]);

  const handleSubmit = async (formData) => {
    const result = await dispatch(editItem({ id, data: formData }));
    if (editItem.fulfilled.match(result)) {
      toast.success('Report updated successfully!');
      navigate(`/items/${id}`);
    } else {
      toast.error(result.payload?.message || 'Update failed. Please try again.');
    }
  };

  if (error) return (
    <div className="empty-state" style={{ marginTop:40 }}>
      <div className="empty-icon">⚠️</div>
      <h3>Could not load report</h3>
      <p>{error}</p>
      <Link to="/items" className="btn btn-primary" style={{ marginTop:16 }}>← Back to Listings</Link>
    </div>
  );

  return (
    <div className="form-page">
      <div className="page-header">
        <div className="container">
          <h1>✏️ Edit Report</h1>
          <p>{currentItem ? `Editing: ${currentItem.referenceId}` : 'Loading report...'}</p>
        </div>
      </div>
      <div className="container form-page-body">
        <div className="form-card">
          <h2 className="form-card-title">Update Item Report</h2>
          <p className="form-card-subtitle">Modify the details below and click "Update Report" to save your changes.</p>
          {loading && !currentItem ? (
            <div className="loading-state"><div className="spinner"></div><p>Loading report...</p></div>
          ) : currentItem ? (
            <ItemForm onSubmit={handleSubmit} initialData={currentItem} loading={loading} />
          ) : null}
        </div>
        <aside className="tips-panel">
          <h3>✏️ Editing Tips</h3>
          <ul className="tips-list">
            <li>Update contact info if it has changed</li>
            <li>Add more description details to help matching</li>
            <li>Update status to "resolved" once reunited</li>
            <li>Add a photo URL if you now have one</li>
          </ul>
          <div className="tip-highlight">
            <strong>⚠️ Your Ref ID stays the same</strong>
            Editing does not change your reference ID. Share it with anyone you've already told.
          </div>
        </aside>
      </div>
    </div>
  );
};

export default EditItemPage;
